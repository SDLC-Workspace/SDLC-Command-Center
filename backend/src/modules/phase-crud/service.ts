import { Prisma, type PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { can, getResourcePermissions, type PhaseName } from '../identity-access/policy.js';
import { assertFoundOrNotFound, resolveAccessScope, type AccessScope } from '../identity-access/scoped.js';
import {
  getDemoDateInTx,
  isoDateToUtcMidnight,
  versionConflict,
  withWriteTx,
  workflowRuleViolation,
  writeActivityEvent,
  writeAuditLog,
  type RequestMeta,
  type WriteDb,
} from '../writes/tx.js';
import type {
  CreateCriterionBody,
  CreateMilestoneBody,
  CreateRequirementBody,
  CreateTaskBody,
  ReorderCriteriaBody,
  UpdateCriterionBody,
  UpdateMilestoneBody,
  UpdateRequirementBody,
  UpdateTaskBody,
} from './schemas.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function toIsoDate(d: Date | null | undefined): string | null {
  return d ? d.toISOString().slice(0, 10) : null;
}

function toIsoDateTime(d: Date | null | undefined): string | null {
  return d ? d.toISOString() : null;
}

function assertDateRange(start: string | null | undefined, end: string | null | undefined): void {
  if (start && end && end < start) {
    throw workflowRuleViolation('invalid_date_range', 'Due date cannot be before start date.');
  }
}

async function generateNextTaskCode(tx: WriteDb, projectId: string, projectCode: string): Promise<string> {
  const rows = await tx.task.findMany({
    where: { projectId },
    select: { code: true },
  });
  let max = 0;
  let prefix = '';
  for (const r of rows) {
    const m = /^([A-Z0-9]+)-T(\d+)$/.exec(r.code ?? '');
    if (m) {
      if (!prefix) prefix = m[1];
      max = Math.max(max, Number(m[2]));
    }
  }
  const finalPrefix = prefix || projectCode.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 6) || 'PRJ';
  return `${finalPrefix}-T${String(max + 1).padStart(3, '0')}`;
}

async function generateNextCriterionCode(
  tx: WriteDb,
  projectId: string,
  moduleCode: string | null,
  phaseNo: number
): Promise<string> {
  const stem = `EC-${(moduleCode ?? 'PRJ').replace(/[^A-Z0-9]/gi, '').toUpperCase()}-P${phaseNo}-`;
  const rows = await tx.exitCriterion.findMany({
    where: { projectId, code: { startsWith: stem } },
    select: { code: true },
  });
  let max = 0;
  const re = new RegExp(`^${stem}(\\d+)$`);
  for (const r of rows) {
    const m = re.exec(r.code ?? '');
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `${stem}${max + 1}`;
}

async function generateNextRequirementKey(tx: WriteDb, projectId: string): Promise<string> {
  const rows = await tx.artifact.findMany({
    where: { projectId, code: { startsWith: 'REQ-' } },
    select: { key: true, code: true },
  });
  let max = 0;
  for (const r of rows) {
    for (const candidate of [r.key, r.code]) {
      const m = /^REQ-(\d+)$/.exec(candidate ?? '');
      if (m) max = Math.max(max, Number(m[1]));
    }
  }
  return `REQ-${max + 1}`;
}

async function generateNextMilestoneCode(tx: WriteDb, projectId: string): Promise<string> {
  const rows = await tx.milestone.findMany({
    where: { projectId, code: { startsWith: 'M' } },
    select: { code: true },
  });
  let max = 0;
  for (const r of rows) {
    const m = /^M(\d+)$/.exec(r.code ?? '');
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `M${String(max + 1).padStart(2, '0')}`;
}

function shapeTaskRow(t: {
  id: string;
  code: string | null;
  title: string;
  description: string | null;
  status: string;
  priority: string | null;
  visibility: string;
  assigneeId: string | null;
  reviewerId: string | null;
  assignee: { displayName: string } | null;
  reviewer: { displayName: string } | null;
  startDate: Date | null;
  dueDate: Date | null;
  completedAt: Date | null;
  reviewOn: Date | null;
  blockedOn: Date | null;
  note: string | null;
  blocker: string | null;
  holdReason: string | null;
  estHours: Prisma.Decimal | null;
  actHours: Prisma.Decimal | null;
  archivedAt: Date | null;
  version: number;
  dependencies: Array<{
    dependsOnTask: { id: string; code: string | null; title: string; status: string };
  }>;
}) {
  return {
    id: t.id,
    code: t.code,
    title: t.title,
    description: t.description,
    status: t.status,
    priority: t.priority,
    visibility: t.visibility,
    assigneeId: t.assigneeId,
    reviewerId: t.reviewerId,
    assigneeName: t.assignee?.displayName ?? null,
    reviewerName: t.reviewer?.displayName ?? null,
    startDate: toIsoDate(t.startDate),
    dueDate: toIsoDate(t.dueDate),
    completedAt: toIsoDate(t.completedAt),
    reviewOn: toIsoDate(t.reviewOn),
    blockedOn: toIsoDate(t.blockedOn),
    note: t.note,
    blocker: t.blocker,
    holdReason: t.holdReason,
    estHours: t.estHours ? Number(t.estHours) : null,
    actHours: t.actHours ? Number(t.actHours) : null,
    isArchived: Boolean(t.archivedAt),
    version: t.version,
    dependencies: t.dependencies.map((d) => ({
      id: d.dependsOnTask.id,
      code: d.dependsOnTask.code,
      title: d.dependsOnTask.title,
      status: d.dependsOnTask.status,
    })),
  };
}

function shapeCriterionRow(c: {
  id: string;
  code: string | null;
  position: number;
  text: string;
  kind: string;
  required: boolean;
  isMet: boolean;
  metSource: string | null;
  metByPerson: { displayName: string } | null;
  metAt: Date | null;
  evidenceNote: string | null;
  version: number;
}) {
  return {
    id: c.id,
    code: c.code,
    position: c.position,
    text: c.text,
    kind: c.kind as 'manual' | 'approval' | 'derived',
    required: c.required,
    isMet: c.isMet,
    metSource: c.metSource as 'manual' | 'approval' | 'derived' | null,
    metByName: c.metByPerson?.displayName ?? null,
    metAt: toIsoDateTime(c.metAt),
    evidenceNote: c.evidenceNote,
    version: c.version,
  };
}

function shapeMilestoneRow(m: {
  id: string;
  projectId: string;
  phaseInstanceId: string | null;
  code: string | null;
  title: string;
  dueDate: Date;
  status: string;
  visibility: string;
  version: number;
}) {
  return {
    id: m.id,
    projectId: m.projectId,
    phaseInstanceId: m.phaseInstanceId,
    code: m.code,
    title: m.title,
    dueDate: toIsoDate(m.dueDate)!,
    status: m.status,
    visibility: m.visibility,
    scope: m.phaseInstanceId ? ('phase' as const) : ('project' as const),
    version: m.version,
  };
}

export class PhaseCrudService {
  constructor(private readonly prisma: PrismaClient) {}

  private async resolveScopedPhase(tx: WriteDb, scope: AccessScope, phaseIdOrCode: string) {
    const ph = assertFoundOrNotFound(
      await tx.phaseInstance.findFirst({
        where: UUID_RE.test(phaseIdOrCode) ? { id: phaseIdOrCode } : { code: phaseIdOrCode },
        include: {
          project: {
            select: {
              id: true,
              code: true,
              archivedAt: true,
              client: { select: { archivedAt: true } },
            },
          },
          module: { select: { id: true, code: true, name: true, archivedAt: true } },
        },
      }),
      'Phase not found.'
    );
    scope.assertProject(ph.projectId);
    const modAllowed = ph.moduleId ? scope.canViewModule(ph.projectId, ph.moduleId) : !scope.allowedModulesFor(ph.projectId);
    if (!modAllowed) throw new AppError(404, 'not_found', 'Phase not found.');
    if (ph.project.archivedAt || ph.project.client.archivedAt || ph.module?.archivedAt) {
      throw workflowRuleViolation('archived_read_only', 'Archived items are read-only. Restore first.');
    }
    return ph;
  }

  private async assertProjectMember(
    tx: WriteDb,
    projectId: string,
    personId: string | null | undefined,
    fieldLabel: string
  ): Promise<string | null> {
    if (!personId) return null;
    const member = await tx.projectMember.findFirst({
      where: { projectId, personId, status: 'active', removedAt: null, person: { deletedAt: null } },
      select: { personId: true },
    });
    if (!member) {
      throw workflowRuleViolation('invalid_member', `${fieldLabel} must be an active member of this project.`);
    }
    return member.personId;
  }

  private async loadArtifactDetail(
    tx: WriteDb,
    identity: EffectiveIdentity,
    scope: AccessScope,
    artifactId: string
  ) {
    const art = await tx.artifact.findUniqueOrThrow({
      where: { id: artifactId },
      include: {
        owner: { select: { displayName: true } },
        module: { select: { id: true, code: true, name: true } },
        phaseInstance: { select: { id: true, code: true, phase: true } },
      },
    });
    const isClient = scope.isClientFor(art.projectId);
    const visFilter = scope.visibilityFilter(art.projectId);
    const [linksOut, linksIn, versions, commentCount] = await Promise.all([
      tx.artifactLink.findMany({
        where: { fromArtifactId: art.id },
        include: { toArtifact: { select: { id: true, code: true, type: true, key: true, title: true, visibility: true } } },
      }),
      tx.artifactLink.findMany({
        where: { toArtifactId: art.id },
        include: { fromArtifact: { select: { id: true, code: true, type: true, key: true, title: true, visibility: true } } },
      }),
      tx.artifactVersion.findMany({
        where: { artifactId: art.id },
        orderBy: { versionNo: 'desc' },
        select: { id: true, versionNo: true, versionLabel: true, kind: true, changeNote: true, effectiveDate: true, createdAt: true },
      }),
      tx.comment.count({ where: { targetId: art.id, deletedAt: null, ...visFilter } }),
    ]);

    return {
      id: art.id,
      code: art.code,
      type: art.type,
      key: art.key,
      title: art.title,
      status: art.status,
      priority: art.priority,
      severity: art.severity,
      visibility: art.visibility,
      origin: art.origin,
      data: art.data,
      ownerName: art.owner?.displayName ?? null,
      module: art.module,
      phaseInstance: art.phaseInstance,
      linksOut: linksOut
        .filter((l) => !isClient || l.toArtifact.visibility === 'shared')
        .map((l) => ({
          linkType: l.linkType,
          artifact: {
            id: l.toArtifact.id,
            code: l.toArtifact.code,
            type: l.toArtifact.type,
            key: l.toArtifact.key,
            title: l.toArtifact.title,
          },
        })),
      linksIn: linksIn
        .filter((l) => !isClient || l.fromArtifact.visibility === 'shared')
        .map((l) => ({
          linkType: l.linkType,
          artifact: {
            id: l.fromArtifact.id,
            code: l.fromArtifact.code,
            type: l.fromArtifact.type,
            key: l.fromArtifact.key,
            title: l.fromArtifact.title,
          },
        })),
      versions: versions.map((v) => ({
        id: v.id,
        versionNo: v.versionNo,
        versionLabel: v.versionLabel,
        kind: v.kind,
        changeNote: v.changeNote,
        effectiveDate: toIsoDate(v.effectiveDate),
        createdAt: toIsoDateTime(v.createdAt),
      })),
      commentCount,
      version: art.version,
      permissions: getResourcePermissions(identity, {
        projectRole: scope.roleFor(art.projectId),
        phase: art.phaseInstance?.phase as PhaseName | undefined,
        visibility: art.visibility as 'internal' | 'shared',
      }),
    };
  }

  private async validateLinkArtifacts(
    tx: WriteDb,
    projectId: string,
    expectedType: 'design_element' | 'test_case',
    ids: string[]
  ): Promise<string[]> {
    const unique = [...new Set(ids)];
    if (unique.length === 0) return [];
    const found = await tx.artifact.findMany({
      where: {
        id: { in: unique },
        projectId,
        type: expectedType,
        archivedAt: null,
      },
      select: { id: true },
    });
    if (found.length !== unique.length) {
      throw workflowRuleViolation(
        'invalid_artifact_link',
        `One or more linked ${expectedType.replace(/_/g, ' ')} items do not belong to this project.`
      );
    }
    return unique;
  }

  // ===== TASKS =====

  async createTask(
    identity: EffectiveIdentity,
    phaseIdOrCode: string,
    body: CreateTaskBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const ph = await this.resolveScopedPhase(tx, scope, phaseIdOrCode);
      const role = scope.roleFor(ph.projectId);
      const extraOwnPhases = scope.extraOwnPhasesFor(ph.projectId);

      if (!can(identity, 'task.update', { projectRole: role, phase: ph.phase as PhaseName, extraOwnPhases })) {
        throw new AppError(403, 'forbidden', 'You do not have permission to create tasks in this phase.');
      }
      const visibility = body.visibility ?? 'internal';
      if (visibility === 'shared' && !can(identity, 'alert.share', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can share tasks with clients.');
      }

      assertDateRange(body.startDate, body.dueDate);
      const assigneeId = await this.assertProjectMember(tx, ph.projectId, body.assigneeId, 'Assignee');
      const reviewerId = await this.assertProjectMember(tx, ph.projectId, body.reviewerId, 'Reviewer');

      const code = await generateNextTaskCode(tx, ph.projectId, ph.project.code);
      const maxSort = await tx.task.aggregate({
        where: { phaseInstanceId: ph.id },
        _max: { sortOrder: true },
      });
      const demoDate = await getDemoDateInTx(tx);

      const created = await tx.task.create({
        data: {
          projectId: ph.projectId,
          moduleId: ph.moduleId,
          phaseInstanceId: ph.id,
          code,
          title: body.title,
          description: body.description ?? null,
          assigneeId,
          reviewerId,
          priority: body.priority ?? null,
          status: 'to_do',
          startDate: body.startDate ? isoDateToUtcMidnight(body.startDate) : null,
          dueDate: body.dueDate ? isoDateToUtcMidnight(body.dueDate) : null,
          estHours: body.estHours !== undefined && body.estHours !== null ? new Prisma.Decimal(body.estHours) : null,
          visibility,
          sortOrder: (maxSort._max.sortOrder ?? 0) + 1,
          createdBy: identity.persona?.id ?? null,
        },
        include: {
          assignee: { select: { displayName: true } },
          reviewer: { select: { displayName: true } },
          dependencies: {
            include: { dependsOnTask: { select: { id: true, code: true, title: true, status: true } } },
          },
        },
      });

      await tx.taskEvent.create({
        data: {
          projectId: ph.projectId,
          taskId: created.id,
          eventDate: isoDateToUtcMidnight(demoDate),
          eventType: 'created',
          note: `Task created: ${created.title}`,
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeActivityEvent(tx, {
        projectId: ph.projectId,
        moduleId: ph.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'created',
        targetType: 'task',
        targetRef: created.code,
        targetId: created.id,
        summary: `Created task ${created.code}: ${created.title}`,
        visibility,
      });

      await writeAuditLog(tx, {
        projectId: ph.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'task.create',
        entityType: 'task',
        entityId: created.id,
        before: null,
        after: {
          code: created.code,
          title: created.title,
          priority: created.priority,
          visibility: created.visibility,
          assigneeId: created.assigneeId,
          reviewerId: created.reviewerId,
          startDate: toIsoDate(created.startDate),
          dueDate: toIsoDate(created.dueDate),
          estHours: created.estHours ? Number(created.estHours) : null,
        },
        meta,
      });

      return shapeTaskRow(created);
    });
  }

  async updateTask(
    identity: EffectiveIdentity,
    taskIdOrCode: string,
    body: UpdateTaskBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const task = assertFoundOrNotFound(
        await tx.task.findFirst({
          where: UUID_RE.test(taskIdOrCode) ? { id: taskIdOrCode } : { code: taskIdOrCode },
          include: {
            phaseInstance: { select: { phase: true } },
            module: { select: { archivedAt: true } },
            project: { select: { archivedAt: true, client: { select: { archivedAt: true } } } },
          },
        }),
        'Task not found.'
      );
      scope.assertProject(task.projectId);
      if (task.moduleId && !scope.canViewModule(task.projectId, task.moduleId)) {
        throw new AppError(404, 'not_found', 'Task not found.');
      }
      if (task.project.archivedAt || task.project.client.archivedAt || task.module?.archivedAt) {
        throw workflowRuleViolation('archived_read_only', 'Archived items are read-only. Restore first.');
      }

      const role = scope.roleFor(task.projectId);
      const extraOwnPhases = scope.extraOwnPhasesFor(task.projectId);
      if (!can(identity, 'task.update', { projectRole: role, phase: task.phaseInstance.phase as PhaseName, extraOwnPhases })) {
        throw new AppError(403, 'forbidden', 'You do not have permission to edit this task.');
      }
      if (body.visibility !== undefined && body.visibility !== task.visibility && !can(identity, 'alert.share', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can change task visibility.');
      }
      if (task.version !== body.version) {
        throw versionConflict(task.version);
      }

      const nextStart = body.startDate !== undefined ? body.startDate : toIsoDate(task.startDate);
      const nextDue = body.dueDate !== undefined ? body.dueDate : toIsoDate(task.dueDate);
      assertDateRange(nextStart, nextDue);

      const assigneeId =
        body.assigneeId !== undefined
          ? await this.assertProjectMember(tx, task.projectId, body.assigneeId, 'Assignee')
          : undefined;
      const reviewerId =
        body.reviewerId !== undefined
          ? await this.assertProjectMember(tx, task.projectId, body.reviewerId, 'Reviewer')
          : undefined;

      const demoDate = await getDemoDateInTx(tx);
      const before = {
        code: task.code,
        title: task.title,
        description: task.description,
        assigneeId: task.assigneeId,
        reviewerId: task.reviewerId,
        priority: task.priority,
        startDate: toIsoDate(task.startDate),
        dueDate: toIsoDate(task.dueDate),
        estHours: task.estHours ? Number(task.estHours) : null,
        visibility: task.visibility,
        archived: Boolean(task.archivedAt),
      };

      const data: Prisma.TaskUpdateInput = {};
      if (body.title !== undefined) data.title = body.title;
      if (body.description !== undefined) data.description = body.description;
      if (assigneeId !== undefined) data.assignee = assigneeId ? { connect: { id: assigneeId } } : { disconnect: true };
      if (reviewerId !== undefined) data.reviewer = reviewerId ? { connect: { id: reviewerId } } : { disconnect: true };
      if (body.priority !== undefined) data.priority = body.priority;
      if (body.startDate !== undefined) data.startDate = body.startDate ? isoDateToUtcMidnight(body.startDate) : null;
      if (body.dueDate !== undefined) data.dueDate = body.dueDate ? isoDateToUtcMidnight(body.dueDate) : null;
      if (body.estHours !== undefined) data.estHours = body.estHours !== null ? new Prisma.Decimal(body.estHours) : null;
      if (body.visibility !== undefined) data.visibility = body.visibility;
      if (body.archived !== undefined) data.archivedAt = body.archived ? new Date() : null;

      const updated = await tx.task.update({
        where: { id: task.id },
        data,
        include: {
          assignee: { select: { displayName: true } },
          reviewer: { select: { displayName: true } },
          dependencies: {
            include: { dependsOnTask: { select: { id: true, code: true, title: true, status: true } } },
          },
        },
      });

      const action =
        body.archived === true && !task.archivedAt
          ? 'task.archive'
          : body.archived === false && task.archivedAt
            ? 'task.restore'
            : 'task.update';
      const eventType =
        action === 'task.archive' ? 'archived' : action === 'task.restore' ? 'restored' : 'updated';

      await tx.taskEvent.create({
        data: {
          projectId: task.projectId,
          taskId: task.id,
          eventDate: isoDateToUtcMidnight(demoDate),
          eventType,
          note:
            action === 'task.archive'
              ? `Task archived: ${updated.title}`
              : action === 'task.restore'
                ? `Task restored: ${updated.title}`
                : `Task updated: ${updated.title}`,
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeActivityEvent(tx, {
        projectId: task.projectId,
        moduleId: task.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: eventType,
        targetType: 'task',
        targetRef: updated.code,
        targetId: updated.id,
        summary:
          action === 'task.archive'
            ? `Archived task ${updated.code ?? updated.title}`
            : action === 'task.restore'
              ? `Restored task ${updated.code ?? updated.title}`
              : `Updated task ${updated.code ?? updated.title}`,
        visibility: updated.visibility as 'internal' | 'shared',
      });

      await writeAuditLog(tx, {
        projectId: task.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action,
        entityType: 'task',
        entityId: updated.id,
        before,
        after: {
          code: updated.code,
          title: updated.title,
          description: updated.description,
          assigneeId: updated.assigneeId,
          reviewerId: updated.reviewerId,
          priority: updated.priority,
          startDate: toIsoDate(updated.startDate),
          dueDate: toIsoDate(updated.dueDate),
          estHours: updated.estHours ? Number(updated.estHours) : null,
          visibility: updated.visibility,
          archived: Boolean(updated.archivedAt),
        },
        meta,
      });

      return shapeTaskRow(updated);
    });
  }

  // ===== EXIT CRITERIA =====

  async createCriterion(
    identity: EffectiveIdentity,
    phaseIdOrCode: string,
    body: CreateCriterionBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const ph = await this.resolveScopedPhase(tx, scope, phaseIdOrCode);
      if (!can(identity, 'criteria.customize', { projectRole: scope.roleFor(ph.projectId) })) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can customize exit criteria.');
      }

      const maxPos = await tx.exitCriterion.aggregate({
        where: { phaseInstanceId: ph.id },
        _max: { position: true },
      });
      const position = (maxPos._max.position ?? 0) + 1;
      const code = await generateNextCriterionCode(tx, ph.projectId, ph.module?.code ?? null, ph.phaseNo);
      const demoDate = await getDemoDateInTx(tx);

      const created = await tx.exitCriterion.create({
        data: {
          projectId: ph.projectId,
          phaseInstanceId: ph.id,
          code,
          position,
          sortOrder: position,
          text: body.text,
          kind: 'manual',
          required: body.required ?? true,
        },
        include: { metByPerson: { select: { displayName: true } } },
      });

      await tx.phaseEvent.create({
        data: {
          projectId: ph.projectId,
          phaseInstanceId: ph.id,
          eventDate: isoDateToUtcMidnight(demoDate),
          eventType: 'note',
          status: ph.status,
          note: `Added exit criterion: ${created.text}`,
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeActivityEvent(tx, {
        projectId: ph.projectId,
        moduleId: ph.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'created',
        targetType: 'exit_criterion',
        targetRef: created.code,
        targetId: created.id,
        summary: `Added exit criterion on ${ph.phase}: ${created.text}`,
        visibility: 'internal',
      });

      await writeAuditLog(tx, {
        projectId: ph.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'criterion.create',
        entityType: 'exit_criterion',
        entityId: created.id,
        before: null,
        after: { code: created.code, text: created.text, required: created.required, position: created.position },
        meta,
      });

      return shapeCriterionRow(created);
    });
  }

  async updateCriterion(
    identity: EffectiveIdentity,
    criterionId: string,
    body: UpdateCriterionBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const crit = assertFoundOrNotFound(
        await tx.exitCriterion.findUnique({
          where: { id: criterionId },
          include: {
            phaseInstance: {
              select: {
                id: true,
                projectId: true,
                moduleId: true,
                phase: true,
                status: true,
                module: { select: { archivedAt: true } },
                project: { select: { archivedAt: true, client: { select: { archivedAt: true } } } },
              },
            },
          },
        }),
        'Exit criterion not found.'
      );
      scope.assertProject(crit.projectId);
      if (crit.phaseInstance.moduleId && !scope.canViewModule(crit.projectId, crit.phaseInstance.moduleId)) {
        throw new AppError(404, 'not_found', 'Exit criterion not found.');
      }
      if (
        crit.phaseInstance.project.archivedAt ||
        crit.phaseInstance.project.client.archivedAt ||
        crit.phaseInstance.module?.archivedAt
      ) {
        throw workflowRuleViolation('archived_read_only', 'Archived items are read-only. Restore first.');
      }
      if (!can(identity, 'criteria.customize', { projectRole: scope.roleFor(crit.projectId) })) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can customize exit criteria.');
      }
      if (crit.version !== body.version) {
        throw versionConflict(crit.version);
      }

      const demoDate = await getDemoDateInTx(tx);
      const updated = await tx.exitCriterion.update({
        where: { id: crit.id },
        data: {
          ...(body.text !== undefined ? { text: body.text } : {}),
          ...(body.required !== undefined ? { required: body.required } : {}),
        },
        include: { metByPerson: { select: { displayName: true } } },
      });

      await tx.phaseEvent.create({
        data: {
          projectId: crit.projectId,
          phaseInstanceId: crit.phaseInstanceId,
          eventDate: isoDateToUtcMidnight(demoDate),
          eventType: 'note',
          status: crit.phaseInstance.status,
          note: `Updated exit criterion: ${updated.text}`,
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeAuditLog(tx, {
        projectId: crit.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'criterion.update',
        entityType: 'exit_criterion',
        entityId: updated.id,
        before: { text: crit.text, required: crit.required },
        after: { text: updated.text, required: updated.required },
        meta,
      });

      return shapeCriterionRow(updated);
    });
  }

  async reorderCriteria(
    identity: EffectiveIdentity,
    phaseIdOrCode: string,
    body: ReorderCriteriaBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const ph = await this.resolveScopedPhase(tx, scope, phaseIdOrCode);
      if (!can(identity, 'criteria.customize', { projectRole: scope.roleFor(ph.projectId) })) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can reorder exit criteria.');
      }

      const existing = await tx.exitCriterion.findMany({
        where: { phaseInstanceId: ph.id },
        orderBy: { position: 'asc' },
        select: { id: true, position: true },
      });
      const existingIds = new Set(existing.map((c) => c.id));
      const uniqueInput = new Set(body.criterionIds);
      if (
        body.criterionIds.length !== existing.length ||
        uniqueInput.size !== existing.length ||
        body.criterionIds.some((id) => !existingIds.has(id))
      ) {
        throw workflowRuleViolation('invalid_order', 'Provide every exit criterion ID for this phase exactly once.');
      }

      // Two-phase update avoids UNIQUE (phase_instance_id, position) collisions while satisfying position >= 1.
      for (let i = 0; i < body.criterionIds.length; i++) {
        await tx.exitCriterion.update({
          where: { id: body.criterionIds[i] },
          data: { position: 10000 + i },
        });
      }
      for (let i = 0; i < body.criterionIds.length; i++) {
        await tx.exitCriterion.update({
          where: { id: body.criterionIds[i] },
          data: { position: i + 1, sortOrder: i + 1 },
        });
      }

      const demoDate = await getDemoDateInTx(tx);
      await tx.phaseEvent.create({
        data: {
          projectId: ph.projectId,
          phaseInstanceId: ph.id,
          eventDate: isoDateToUtcMidnight(demoDate),
          eventType: 'note',
          status: ph.status,
          note: 'Reordered exit criteria',
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeAuditLog(tx, {
        projectId: ph.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'criterion.reorder',
        entityType: 'phase_instance',
        entityId: ph.id,
        before: { criterionIds: existing.map((c) => c.id) },
        after: { criterionIds: body.criterionIds },
        meta,
      });

      const refreshed = await tx.exitCriterion.findMany({
        where: { phaseInstanceId: ph.id },
        orderBy: { position: 'asc' },
        include: { metByPerson: { select: { displayName: true } } },
      });
      return {
        items: refreshed.map(shapeCriterionRow),
        reason: refreshed.length === 0 ? 'no_data' : null,
      };
    });
  }

  async deleteCriterion(
    identity: EffectiveIdentity,
    criterionId: string,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const crit = assertFoundOrNotFound(
        await tx.exitCriterion.findUnique({
          where: { id: criterionId },
          include: {
            phaseInstance: {
              select: {
                id: true,
                projectId: true,
                moduleId: true,
                phase: true,
                status: true,
                module: { select: { archivedAt: true } },
                project: { select: { archivedAt: true, client: { select: { archivedAt: true } } } },
              },
            },
          },
        }),
        'Exit criterion not found.'
      );
      scope.assertProject(crit.projectId);
      if (crit.phaseInstance.moduleId && !scope.canViewModule(crit.projectId, crit.phaseInstance.moduleId)) {
        throw new AppError(404, 'not_found', 'Exit criterion not found.');
      }
      if (
        crit.phaseInstance.project.archivedAt ||
        crit.phaseInstance.project.client.archivedAt ||
        crit.phaseInstance.module?.archivedAt
      ) {
        throw workflowRuleViolation('archived_read_only', 'Archived items are read-only. Restore first.');
      }
      if (!can(identity, 'criteria.customize', { projectRole: scope.roleFor(crit.projectId) })) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can remove exit criteria.');
      }

      await tx.exitCriterion.delete({ where: { id: crit.id } });

      // Compact remaining positions sequentially to keep position contiguous (1..N).
      const remaining = await tx.exitCriterion.findMany({
        where: { phaseInstanceId: crit.phaseInstanceId },
        orderBy: { position: 'asc' },
        select: { id: true, isMet: true },
      });
      for (let i = 0; i < remaining.length; i++) {
        await tx.exitCriterion.update({
          where: { id: remaining[i].id },
          data: { position: 10000 + i },
        });
      }
      for (let i = 0; i < remaining.length; i++) {
        await tx.exitCriterion.update({
          where: { id: remaining[i].id },
          data: { position: i + 1, sortOrder: i + 1 },
        });
      }

      const demoDate = await getDemoDateInTx(tx);
      await tx.phaseEvent.create({
        data: {
          projectId: crit.projectId,
          phaseInstanceId: crit.phaseInstanceId,
          eventDate: isoDateToUtcMidnight(demoDate),
          eventType: 'note',
          status: crit.phaseInstance.status,
          note: `Removed exit criterion: ${crit.text}`,
          actorId: identity.persona?.id ?? null,
        },
      });

      await writeAuditLog(tx, {
        projectId: crit.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'criterion.delete',
        entityType: 'exit_criterion',
        entityId: crit.id,
        before: { code: crit.code, text: crit.text, required: crit.required, isMet: crit.isMet },
        after: null,
        meta,
      });

      return {
        deletedId: crit.id,
        phaseInstanceId: crit.phaseInstanceId,
        criteriaMet: remaining.filter((r) => r.isMet).length,
        criteriaTotal: remaining.length,
      };
    });
  }

  // ===== REQUIREMENTS =====

  async listArtifactOptions(identity: EffectiveIdentity, projectIdOrCode: string, rawTypes?: string) {
    const scope = await resolveAccessScope(this.prisma, identity);
    const project = assertFoundOrNotFound(
      await this.prisma.project.findFirst({
        where: UUID_RE.test(projectIdOrCode) ? { id: projectIdOrCode, archivedAt: null } : { code: projectIdOrCode, archivedAt: null },
        select: { id: true },
      }),
      'Project not found.'
    );
    scope.assertProject(project.id);
    const allowedMods = scope.allowedModulesFor(project.id);
    const visFilter = scope.visibilityFilter(project.id);
    const isClient = scope.isClientFor(project.id);

    const requestedTypes = (rawTypes ?? 'design_element,test_case')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s === 'design_element' || s === 'test_case');
    const types = requestedTypes.length > 0 ? requestedTypes : ['design_element', 'test_case'];
    const filteredTypes = isClient ? types.filter((t) => t !== 'test_case') : types;
    if (filteredTypes.length === 0) return { items: [] };

    const rows = await this.prisma.artifact.findMany({
      where: {
        projectId: project.id,
        type: { in: filteredTypes },
        archivedAt: null,
        ...visFilter,
        ...(allowedMods ? { moduleId: { in: [...allowedMods] } } : {}),
      },
      orderBy: [{ type: 'asc' }, { key: 'asc' }],
      select: {
        id: true,
        code: true,
        key: true,
        type: true,
        title: true,
        visibility: true,
        moduleId: true,
        module: { select: { name: true } },
      },
    });

    return {
      items: rows.map((r) => ({
        id: r.id,
        code: r.code,
        key: r.key,
        type: r.type,
        title: r.title,
        visibility: r.visibility,
        moduleId: r.moduleId,
        moduleName: r.module?.name ?? null,
      })),
    };
  }

  async createRequirement(
    identity: EffectiveIdentity,
    phaseIdOrCode: string,
    body: CreateRequirementBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const ph = await this.resolveScopedPhase(tx, scope, phaseIdOrCode);
      const role = scope.roleFor(ph.projectId);
      const extraOwnPhases = scope.extraOwnPhasesFor(ph.projectId);

      if (!can(identity, 'task.update', { projectRole: role, phase: ph.phase as PhaseName, extraOwnPhases })) {
        throw new AppError(403, 'forbidden', 'You do not have permission to create requirements in this phase.');
      }
      const visibility = body.visibility ?? 'internal';
      if (visibility === 'shared' && !can(identity, 'alert.share', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can share requirements with clients.');
      }

      const designIds = await this.validateLinkArtifacts(tx, ph.projectId, 'design_element', body.designElementIds ?? []);
      const testIds = await this.validateLinkArtifacts(tx, ph.projectId, 'test_case', body.testCaseIds ?? []);

      const key = await generateNextRequirementKey(tx, ph.projectId);
      const demoDate = await getDemoDateInTx(tx);
      const dataObj: Record<string, string> = { added_on: demoDate };
      if (body.description?.trim()) dataObj.description = body.description.trim();
      if (body.acceptanceCriteria?.trim()) dataObj.acceptance_criteria = body.acceptanceCriteria.trim();
      if (body.source?.trim()) dataObj.source = body.source.trim();

      const created = await tx.artifact.create({
        data: {
          projectId: ph.projectId,
          moduleId: ph.moduleId,
          phaseInstanceId: ph.id,
          code: key,
          key,
          type: 'requirement',
          title: body.title,
          status: body.status ?? 'Active',
          priority: body.priority ?? 'Must',
          ownerId: identity.persona?.id ?? null,
          createdBy: identity.persona?.id ?? null,
          visibility,
          origin: 'manual',
          data: dataObj as Prisma.InputJsonValue,
        },
      });

      const linkRows: Prisma.ArtifactLinkCreateManyInput[] = [
        ...designIds.map((fromArtifactId) => ({
          projectId: ph.projectId,
          fromArtifactId,
          toArtifactId: created.id,
          linkType: 'satisfied_by',
          createdBy: identity.persona?.id ?? null,
        })),
        ...testIds.map((fromArtifactId) => ({
          projectId: ph.projectId,
          fromArtifactId,
          toArtifactId: created.id,
          linkType: 'verifies',
          createdBy: identity.persona?.id ?? null,
        })),
      ];
      if (linkRows.length > 0) {
        await tx.artifactLink.createMany({ data: linkRows, skipDuplicates: true });
      }

      await writeActivityEvent(tx, {
        projectId: ph.projectId,
        moduleId: ph.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'created',
        targetType: 'artifact',
        targetRef: created.key,
        targetId: created.id,
        summary: `Created requirement ${created.key}: ${created.title}`,
        visibility,
      });

      await writeAuditLog(tx, {
        projectId: ph.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'requirement.create',
        entityType: 'artifact',
        entityId: created.id,
        before: null,
        after: {
          key: created.key,
          title: created.title,
          priority: created.priority,
          status: created.status,
          visibility: created.visibility,
          designElementCount: designIds.length,
          testCaseCount: testIds.length,
        },
        meta,
      });

      return this.loadArtifactDetail(tx, identity, scope, created.id);
    });
  }

  async updateRequirement(
    identity: EffectiveIdentity,
    artifactIdOrCode: string,
    body: UpdateRequirementBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const art = assertFoundOrNotFound(
        await tx.artifact.findFirst({
          where: UUID_RE.test(artifactIdOrCode)
            ? { id: artifactIdOrCode, archivedAt: null }
            : { code: artifactIdOrCode, archivedAt: null },
          include: {
            phaseInstance: { select: { phase: true } },
            module: { select: { archivedAt: true } },
            project: { select: { archivedAt: true, client: { select: { archivedAt: true } } } },
          },
        }),
        'Artifact not found.'
      );
      scope.assertProject(art.projectId);
      if (art.moduleId && !scope.canViewModule(art.projectId, art.moduleId)) {
        throw new AppError(404, 'not_found', 'Artifact not found.');
      }
      if (art.project.archivedAt || art.project.client.archivedAt || art.module?.archivedAt) {
        throw workflowRuleViolation('archived_read_only', 'Archived items are read-only. Restore first.');
      }
      if (art.type !== 'requirement') {
        throw workflowRuleViolation('unsupported_artifact_type', 'Only requirement artifacts can be edited via this endpoint.');
      }

      const role = scope.roleFor(art.projectId);
      const extraOwnPhases = scope.extraOwnPhasesFor(art.projectId);
      if (
        !can(identity, 'task.update', {
          projectRole: role,
          phase: art.phaseInstance?.phase as PhaseName | undefined,
          extraOwnPhases,
        })
      ) {
        throw new AppError(403, 'forbidden', 'You do not have permission to edit this requirement.');
      }
      if (body.visibility !== undefined && body.visibility !== art.visibility && !can(identity, 'alert.share', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can change requirement visibility.');
      }
      if (art.version !== body.version) {
        throw versionConflict(art.version);
      }

      const existingData =
        art.data && typeof art.data === 'object' && !Array.isArray(art.data)
          ? { ...(art.data as Record<string, unknown>) }
          : {};
      if (body.description !== undefined) {
        if (body.description?.trim()) existingData.description = body.description.trim();
        else delete existingData.description;
      }
      if (body.acceptanceCriteria !== undefined) {
        if (body.acceptanceCriteria?.trim()) existingData.acceptance_criteria = body.acceptanceCriteria.trim();
        else delete existingData.acceptance_criteria;
      }
      if (body.source !== undefined) {
        if (body.source?.trim()) existingData.source = body.source.trim();
        else delete existingData.source;
      }

      await tx.artifact.update({
        where: { id: art.id },
        data: {
          ...(body.title !== undefined ? { title: body.title } : {}),
          ...(body.priority !== undefined ? { priority: body.priority } : {}),
          ...(body.status !== undefined ? { status: body.status } : {}),
          ...(body.visibility !== undefined ? { visibility: body.visibility } : {}),
          data: existingData as Prisma.InputJsonValue,
        },
      });

      if (body.designElementIds !== undefined) {
        const designIds = await this.validateLinkArtifacts(tx, art.projectId, 'design_element', body.designElementIds);
        await tx.artifactLink.deleteMany({
          where: {
            projectId: art.projectId,
            toArtifactId: art.id,
            linkType: 'satisfied_by',
            fromArtifact: { type: 'design_element' },
          },
        });
        if (designIds.length > 0) {
          await tx.artifactLink.createMany({
            data: designIds.map((fromArtifactId) => ({
              projectId: art.projectId,
              fromArtifactId,
              toArtifactId: art.id,
              linkType: 'satisfied_by',
              createdBy: identity.persona?.id ?? null,
            })),
            skipDuplicates: true,
          });
        }
      }

      if (body.testCaseIds !== undefined) {
        const testIds = await this.validateLinkArtifacts(tx, art.projectId, 'test_case', body.testCaseIds);
        await tx.artifactLink.deleteMany({
          where: {
            projectId: art.projectId,
            toArtifactId: art.id,
            linkType: 'verifies',
            fromArtifact: { type: 'test_case' },
          },
        });
        if (testIds.length > 0) {
          await tx.artifactLink.createMany({
            data: testIds.map((fromArtifactId) => ({
              projectId: art.projectId,
              fromArtifactId,
              toArtifactId: art.id,
              linkType: 'verifies',
              createdBy: identity.persona?.id ?? null,
            })),
            skipDuplicates: true,
          });
        }
      }

      const demoDate = await getDemoDateInTx(tx);
      const nextTitle = body.title ?? art.title;
      const nextVis = (body.visibility ?? art.visibility) as 'internal' | 'shared';

      await writeActivityEvent(tx, {
        projectId: art.projectId,
        moduleId: art.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'updated',
        targetType: 'artifact',
        targetRef: art.key,
        targetId: art.id,
        summary: `Updated requirement ${art.key}: ${nextTitle}`,
        visibility: nextVis,
      });

      await writeAuditLog(tx, {
        projectId: art.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'requirement.update',
        entityType: 'artifact',
        entityId: art.id,
        before: {
          key: art.key,
          title: art.title,
          priority: art.priority,
          status: art.status,
          visibility: art.visibility,
        },
        after: {
          key: art.key,
          title: nextTitle,
          priority: body.priority !== undefined ? body.priority : art.priority,
          status: body.status !== undefined ? body.status : art.status,
          visibility: nextVis,
        },
        meta,
      });

      return this.loadArtifactDetail(tx, identity, scope, art.id);
    });
  }

  // ===== MILESTONES =====

  async createMilestone(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    body: CreateMilestoneBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const project = assertFoundOrNotFound(
        await tx.project.findFirst({
          where: UUID_RE.test(projectIdOrCode) ? { id: projectIdOrCode } : { code: projectIdOrCode },
          include: { client: { select: { archivedAt: true } } },
        }),
        'Project not found.'
      );
      scope.assertProject(project.id);
      if (project.archivedAt || project.client.archivedAt) {
        throw workflowRuleViolation('archived_read_only', 'Archived items are read-only. Restore first.');
      }

      const role = scope.roleFor(project.id);
      const extraOwnPhases = scope.extraOwnPhasesFor(project.id);
      let phase: { id: string; phase: string; moduleId: string | null } | null = null;
      if (body.phaseInstanceId) {
        const phRow = await tx.phaseInstance.findFirst({
          where: { id: body.phaseInstanceId, projectId: project.id },
          include: { module: { select: { archivedAt: true } } },
        });
        if (!phRow) throw workflowRuleViolation('invalid_phase', 'Selected phase does not belong to this project.');
        if (phRow.module?.archivedAt) {
          throw workflowRuleViolation('archived_read_only', 'Archived modules are read-only.');
        }
        if (phRow.moduleId && !scope.canViewModule(project.id, phRow.moduleId)) {
          throw new AppError(404, 'not_found', 'Phase not found.');
        }
        phase = { id: phRow.id, phase: phRow.phase, moduleId: phRow.moduleId };
      }

      const allowed = phase
        ? can(identity, 'task.update', { projectRole: role, phase: phase.phase as PhaseName, extraOwnPhases })
        : can(identity, 'structure.edit', { projectRole: role });
      if (!allowed) {
        throw new AppError(403, 'forbidden', 'You do not have permission to add this milestone.');
      }

      const isPmOrAdmin = can(identity, 'alert.share', { projectRole: role });
      const visibility = body.visibility ?? (isPmOrAdmin ? 'shared' : 'internal');
      if (visibility === 'shared' && !isPmOrAdmin) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can share milestones with clients.');
      }

      const code = await generateNextMilestoneCode(tx, project.id);
      const demoDate = await getDemoDateInTx(tx);
      const created = await tx.milestone.create({
        data: {
          projectId: project.id,
          phaseInstanceId: phase?.id ?? null,
          code,
          title: body.title,
          dueDate: isoDateToUtcMidnight(body.dueDate),
          status: body.status ?? 'open',
          visibility,
          createdBy: identity.persona?.id ?? null,
        },
      });

      await writeActivityEvent(tx, {
        projectId: project.id,
        moduleId: phase?.moduleId ?? null,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'created',
        targetType: 'milestone',
        targetRef: created.code,
        targetId: created.id,
        summary: `Added milestone ${created.code}: ${created.title}`,
        visibility,
      });

      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'milestone.create',
        entityType: 'milestone',
        entityId: created.id,
        before: null,
        after: {
          code: created.code,
          title: created.title,
          dueDate: toIsoDate(created.dueDate),
          phaseInstanceId: created.phaseInstanceId,
          status: created.status,
          visibility: created.visibility,
        },
        meta,
      });

      return shapeMilestoneRow(created);
    });
  }

  async updateMilestone(
    identity: EffectiveIdentity,
    milestoneIdOrCode: string,
    body: UpdateMilestoneBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const ms = assertFoundOrNotFound(
        await tx.milestone.findFirst({
          where: UUID_RE.test(milestoneIdOrCode) ? { id: milestoneIdOrCode } : { code: milestoneIdOrCode },
          include: {
            phaseInstance: { select: { phase: true, moduleId: true } },
            project: { select: { archivedAt: true, client: { select: { archivedAt: true } } } },
          },
        }),
        'Milestone not found.'
      );
      scope.assertProject(ms.projectId);
      if (ms.project.archivedAt || ms.project.client.archivedAt) {
        throw workflowRuleViolation('archived_read_only', 'Archived items are read-only. Restore first.');
      }

      const role = scope.roleFor(ms.projectId);
      const extraOwnPhases = scope.extraOwnPhasesFor(ms.projectId);
      const currentAllowed = ms.phaseInstance
        ? can(identity, 'task.update', { projectRole: role, phase: ms.phaseInstance.phase as PhaseName, extraOwnPhases })
        : can(identity, 'structure.edit', { projectRole: role });
      if (!currentAllowed) {
        throw new AppError(403, 'forbidden', 'You do not have permission to edit this milestone.');
      }
      if (body.visibility !== undefined && body.visibility !== ms.visibility && !can(identity, 'alert.share', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can change milestone visibility.');
      }
      if (ms.version !== body.version) {
        throw versionConflict(ms.version);
      }

      let nextModuleId: string | null = ms.phaseInstance?.moduleId ?? null;
      if (body.phaseInstanceId !== undefined) {
        if (body.phaseInstanceId === null) {
          if (!can(identity, 'structure.edit', { projectRole: role })) {
            throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can move a milestone to project scope.');
          }
          nextModuleId = null;
        } else {
          const phRow = await tx.phaseInstance.findFirst({
            where: { id: body.phaseInstanceId, projectId: ms.projectId },
            select: { id: true, phase: true, moduleId: true },
          });
          if (!phRow) throw workflowRuleViolation('invalid_phase', 'Selected phase does not belong to this project.');
          if (!can(identity, 'task.update', { projectRole: role, phase: phRow.phase as PhaseName, extraOwnPhases })) {
            throw new AppError(403, 'forbidden', 'You do not have permission to assign a milestone to that phase.');
          }
          nextModuleId = phRow.moduleId;
        }
      }

      const updated = await tx.milestone.update({
        where: { id: ms.id },
        data: {
          ...(body.title !== undefined ? { title: body.title } : {}),
          ...(body.dueDate !== undefined ? { dueDate: isoDateToUtcMidnight(body.dueDate) } : {}),
          ...(body.phaseInstanceId !== undefined ? { phaseInstanceId: body.phaseInstanceId } : {}),
          ...(body.status !== undefined ? { status: body.status } : {}),
          ...(body.visibility !== undefined ? { visibility: body.visibility } : {}),
        },
      });

      const demoDate = await getDemoDateInTx(tx);
      await writeActivityEvent(tx, {
        projectId: ms.projectId,
        moduleId: nextModuleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'updated',
        targetType: 'milestone',
        targetRef: updated.code,
        targetId: updated.id,
        summary: `Updated milestone ${updated.code}: ${updated.title}`,
        visibility: updated.visibility as 'internal' | 'shared',
      });

      await writeAuditLog(tx, {
        projectId: ms.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'milestone.update',
        entityType: 'milestone',
        entityId: updated.id,
        before: {
          title: ms.title,
          dueDate: toIsoDate(ms.dueDate),
          phaseInstanceId: ms.phaseInstanceId,
          status: ms.status,
          visibility: ms.visibility,
        },
        after: {
          title: updated.title,
          dueDate: toIsoDate(updated.dueDate),
          phaseInstanceId: updated.phaseInstanceId,
          status: updated.status,
          visibility: updated.visibility,
        },
        meta,
      });

      return shapeMilestoneRow(updated);
    });
  }
}
