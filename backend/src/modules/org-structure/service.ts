import type { Prisma, PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { can, type PhaseName } from '../identity-access/policy.js';
import { parseStructureJson } from '../templates/service.js';
import { assertFoundOrNotFound, resolveAccessScope } from '../identity-access/scoped.js';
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
  CreateCategoryBody,
  CreateClientBody,
  CreateModuleBody,
  CreateModuleDependencyBody,
  CreateProjectBody,
  ReorderStructureBody,
  UpdateCategoryBody,
  UpdateClientBody,
  UpdateModuleBody,
  UpdateProjectBody,
} from './schemas.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ORDERED_PHASES: ReadonlyArray<{ phase: PhaseName; phaseNo: number }> = [
  { phase: 'planning', phaseNo: 1 },
  { phase: 'analysis', phaseNo: 2 },
  { phase: 'design', phaseNo: 3 },
  { phase: 'development', phaseNo: 4 },
  { phase: 'testing', phaseNo: 5 },
  { phase: 'deployment', phaseNo: 6 },
  { phase: 'maintenance', phaseNo: 7 },
];

const DEFAULT_ALERT_RULE_KEYS: ReadonlyArray<string> = [
  'MAIN_BUILD_FAILING',
  'PHASE_BEHIND_PLAN',
  'PR_IDLE',
  'REQUIREMENT_WITHOUT_TEST',
  'SRS_CHANGED_AFTER_DESIGN_APPROVAL',
];

function toIsoDate(d: Date | null | undefined): string | null {
  return d ? d.toISOString().slice(0, 10) : null;
}

function slugify(name: string): string {
  const s = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return s || 'client';
}

function deriveModuleCodeBase(name: string): string {
  const cleaned = name
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '');
  return (cleaned.slice(0, 6) || 'MOD').toUpperCase();
}

function assertDateRange(start: string | null | undefined, end: string | null | undefined): void {
  if (start && end && end < start) {
    throw workflowRuleViolation('invalid_date_range', 'End date cannot be before start date.');
  }
}

async function generateNextPrefixedCode(
  tx: WriteDb,
  table: 'client' | 'project',
  prefix: string,
  pad: number
): Promise<string> {
  const rows =
    table === 'client'
      ? await tx.client.findMany({ where: { code: { startsWith: prefix } }, select: { code: true } })
      : await tx.project.findMany({ where: { code: { startsWith: prefix } }, select: { code: true } });
  let max = 0;
  const re = new RegExp(`^${prefix}(\\d+)$`);
  for (const r of rows) {
    const m = re.exec(r.code ?? '');
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `${prefix}${String(max + 1).padStart(pad, '0')}`;
}

async function generateNextCategoryCode(tx: WriteDb, projectId: string): Promise<string> {
  const rows = await tx.category.findMany({
    where: { projectId, code: { startsWith: 'CAT-' } },
    select: { code: true },
  });
  let max = 0;
  for (const r of rows) {
    const m = /^CAT-(\d+)$/.exec(r.code ?? '');
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `CAT-${String(max + 1).padStart(2, '0')}`;
}

async function generateUniqueModuleCode(tx: WriteDb, projectId: string, name: string): Promise<string> {
  const existing = await tx.module.findMany({
    where: { projectId },
    select: { code: true },
  });
  const used = new Set(existing.map((m) => (m.code ?? '').toUpperCase()));
  const base = deriveModuleCodeBase(name);
  if (!used.has(base)) return base;
  for (let i = 2; i < 1000; i++) {
    const candidate = `${base.slice(0, Math.max(2, 6 - String(i).length))}${i}`;
    if (!used.has(candidate)) return candidate;
  }
  return `MOD${Date.now()}`;
}

async function generateUniqueSlug(tx: WriteDb, name: string): Promise<string> {
  const base = slugify(name);
  const existing = await tx.client.findMany({
    where: { slug: { startsWith: base } },
    select: { slug: true },
  });
  const used = new Set(existing.map((c) => c.slug));
  if (!used.has(base)) return base;
  for (let i = 2; i < 1000; i++) {
    const candidate = `${base}-${i}`;
    if (!used.has(candidate)) return candidate;
  }
  return `${base}-${Date.now()}`;
}

async function assertActivePerson(tx: WriteDb, personId: string | null | undefined): Promise<{ id: string; displayName: string } | null> {
  if (!personId) return null;
  const person = await tx.person.findFirst({
    where: { id: personId, deletedAt: null },
    select: { id: true, displayName: true },
  });
  if (!person) {
    throw workflowRuleViolation('invalid_person', 'Selected person was not found.');
  }
  return person;
}

function shapeClient(c: {
  id: string;
  code: string | null;
  name: string;
  slug: string;
  industry: string | null;
  notes: string | null;
  status: string;
  isStub: boolean;
  archivedAt: Date | null;
  relationshipOwnerId: string | null;
  relationshipOwner: { displayName: string } | null;
  version: number;
}) {
  return {
    id: c.id,
    code: c.code,
    name: c.name,
    slug: c.slug,
    industry: c.industry,
    notes: c.notes,
    status: c.status as 'active' | 'inactive' | 'archived',
    isStub: c.isStub,
    isArchived: Boolean(c.archivedAt),
    relationshipOwnerId: c.relationshipOwnerId,
    relationshipOwnerName: c.relationshipOwner?.displayName ?? null,
    version: c.version,
  };
}

function shapeProject(p: {
  id: string;
  clientId: string;
  code: string;
  name: string;
  description: string | null;
  status: string;
  startDate: Date | null;
  targetEndDate: Date | null;
  projectManagerId: string | null;
  isStub: boolean;
  archivedAt: Date | null;
  version: number;
  client: { code: string | null; name: string };
  projectManager: { displayName: string } | null;
}) {
  return {
    id: p.id,
    clientId: p.clientId,
    clientCode: p.client.code,
    clientName: p.client.name,
    code: p.code,
    name: p.name,
    description: p.description,
    status: p.status as 'planning' | 'active' | 'on_hold' | 'delivered' | 'archived',
    startDate: toIsoDate(p.startDate),
    targetEndDate: toIsoDate(p.targetEndDate),
    pmPersonId: p.projectManagerId,
    pmName: p.projectManager?.displayName ?? null,
    isStub: p.isStub,
    isArchived: Boolean(p.archivedAt),
    version: p.version,
  };
}

function shapeCategory(cat: {
  id: string;
  projectId: string;
  code: string | null;
  name: string;
  description: string | null;
  sortOrder: number;
  archivedAt: Date | null;
  version: number;
  project: { code: string };
}) {
  return {
    id: cat.id,
    projectId: cat.projectId,
    projectCode: cat.project.code,
    code: cat.code,
    name: cat.name,
    description: cat.description,
    sortOrder: cat.sortOrder,
    isArchived: Boolean(cat.archivedAt),
    version: cat.version,
  };
}

function shapeModule(
  m: {
    id: string;
    projectId: string;
    categoryId: string | null;
    code: string | null;
    name: string;
    description: string | null;
    ownerId: string | null;
    plannedStart: Date | null;
    plannedEnd: Date | null;
    priority: string | null;
    targetReleaseCode: string | null;
    sortOrder: number;
    archivedAt: Date | null;
    version: number;
    project: { code: string };
    category: { name: string } | null;
    owner: { displayName: string } | null;
  },
  phaseCount: number,
  criteriaCount: number
) {
  return {
    id: m.id,
    projectId: m.projectId,
    projectCode: m.project.code,
    categoryId: m.categoryId,
    categoryName: m.category?.name ?? null,
    code: m.code,
    name: m.name,
    description: m.description,
    ownerId: m.ownerId,
    ownerName: m.owner?.displayName ?? null,
    plannedStart: toIsoDate(m.plannedStart),
    plannedEnd: toIsoDate(m.plannedEnd),
    priority: m.priority,
    targetReleaseCode: m.targetReleaseCode,
    sortOrder: m.sortOrder,
    phaseCount,
    criteriaCount,
    isArchived: Boolean(m.archivedAt),
    version: m.version,
  };
}

/**
 * Pure DAG reachability check: returns true if adding edge `fromId -> toId` introduces a cycle.
 */
export function wouldCreateCycle(
  edges: ReadonlyArray<{ fromModuleId: string; toModuleId: string }>,
  fromId: string,
  toId: string
): boolean {
  if (fromId === toId) return true;
  const adj = new Map<string, string[]>();
  for (const e of edges) {
    const list = adj.get(e.fromModuleId);
    if (list) list.push(e.toModuleId);
    else adj.set(e.fromModuleId, [e.toModuleId]);
  }
  const visited = new Set<string>();
  const queue: string[] = [toId];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur === fromId) return true;
    if (visited.has(cur)) continue;
    visited.add(cur);
    const nexts = adj.get(cur);
    if (nexts) {
      for (const n of nexts) {
        if (!visited.has(n)) queue.push(n);
      }
    }
  }
  return false;
}

export class OrgStructureService {
  constructor(private readonly prisma: PrismaClient) {}

  private assertClientsManage(identity: EffectiveIdentity, isAdminNoPersona: boolean): void {
    if (!isAdminNoPersona || !can(identity, 'clients.manage', { projectRole: null })) {
      throw new AppError(403, 'forbidden', 'Only Platform Admin (without an active persona) can manage clients and projects.');
    }
  }

  private async findProjectOrThrow(tx: WriteDb, idOrCode: string) {
    return assertFoundOrNotFound(
      await tx.project.findFirst({
        where: UUID_RE.test(idOrCode) ? { id: idOrCode } : { code: idOrCode },
        include: {
          client: { select: { id: true, code: true, name: true, archivedAt: true } },
          projectManager: { select: { displayName: true } },
        },
      }),
      'Project not found.'
    );
  }

  private async findClientOrThrow(tx: WriteDb, idOrCode: string) {
    return assertFoundOrNotFound(
      await tx.client.findFirst({
        where: UUID_RE.test(idOrCode) ? { id: idOrCode } : { code: idOrCode },
        include: { relationshipOwner: { select: { displayName: true } } },
      }),
      'Client not found.'
    );
  }

  private async assertStructureEdit(
    tx: WriteDb,
    identity: EffectiveIdentity,
    projectId: string
  ): Promise<void> {
    const scope = await resolveAccessScope(tx, identity);
    scope.assertProject(projectId);
    const role = scope.roleFor(projectId);
    if (!can(identity, 'structure.edit', { projectRole: role })) {
      throw new AppError(403, 'forbidden', 'Only Platform Admin or the project manager can edit project structure.');
    }
  }

  // Admin people directory (feeds Create Project PM picker)
  async listAdminPeople(identity: EffectiveIdentity) {
    const scope = await resolveAccessScope(this.prisma, identity);
    this.assertClientsManage(identity, scope.isAdminNoPersona);
    const people = await this.prisma.person.findMany({
      where: { deletedAt: null },
      orderBy: [{ platformSide: 'desc' }, { displayName: 'asc' }],
      select: { id: true, code: true, displayName: true, jobTitle: true, platformSide: true },
    });
    return {
      items: people.map((p) => ({
        id: p.id,
        code: p.code,
        name: p.displayName,
        jobTitle: p.jobTitle,
        side: p.platformSide as 'vendor' | 'client',
      })),
    };
  }

  // POST /api/v1/clients
  async createClient(
    identity: EffectiveIdentity,
    body: CreateClientBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      this.assertClientsManage(identity, scope.isAdminNoPersona);

      const dup = await tx.client.findFirst({
        where: { name: { equals: body.name, mode: 'insensitive' } },
        select: { id: true },
      });
      if (dup) {
        throw new AppError(409, 'duplicate_name', 'A client with this name already exists. Choose a different name.');
      }

      const owner = await assertActivePerson(tx, body.relationshipOwnerId);
      const code = await generateNextPrefixedCode(tx, 'client', 'CL-', 3);
      const slug = await generateUniqueSlug(tx, body.name);

      const created = await tx.client.create({
        data: {
          code,
          name: body.name,
          slug,
          industry: body.industry ?? null,
          notes: body.notes ?? null,
          status: body.status ?? 'active',
          relationshipOwnerId: owner?.id ?? null,
          isStub: false,
          createdBy: identity.persona?.id ?? null,
        },
        include: { relationshipOwner: { select: { displayName: true } } },
      });

      await writeAuditLog(tx, {
        projectId: null,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'client.create',
        entityType: 'client',
        entityId: created.id,
        before: null,
        after: { code: created.code, name: created.name, status: created.status },
        meta,
      });

      return shapeClient(created);
    });
  }

  // PATCH /api/v1/clients/:id
  async updateClient(
    identity: EffectiveIdentity,
    idOrCode: string,
    body: UpdateClientBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      this.assertClientsManage(identity, scope.isAdminNoPersona);

      const existing = await this.findClientOrThrow(tx, idOrCode);
      if (existing.version !== body.version) {
        throw versionConflict(existing.version, shapeClient(existing));
      }

      const isRestoring = body.archived === false && Boolean(existing.archivedAt);
      if (existing.archivedAt && !isRestoring) {
        throw workflowRuleViolation('archived_read_only', 'Restore this client before editing it.');
      }

      if (body.name && body.name.toLowerCase() !== existing.name.toLowerCase()) {
        const dup = await tx.client.findFirst({
          where: { id: { not: existing.id }, name: { equals: body.name, mode: 'insensitive' } },
          select: { id: true },
        });
        if (dup) {
          throw new AppError(409, 'duplicate_name', 'A client with this name already exists. Choose a different name.');
        }
      }

      if (body.relationshipOwnerId !== undefined && body.relationshipOwnerId !== null) {
        await assertActivePerson(tx, body.relationshipOwnerId);
      }

      let nextArchivedAt = existing.archivedAt;
      let nextStatus = body.status ?? existing.status;
      let action = 'client.update';
      if (body.archived === true && !existing.archivedAt) {
        nextArchivedAt = new Date();
        nextStatus = 'archived';
        action = 'client.archive';
      } else if (body.archived === false && existing.archivedAt) {
        nextArchivedAt = null;
        nextStatus = body.status && body.status !== 'archived' ? body.status : 'active';
        action = 'client.restore';
      } else if (body.status === 'archived' && !existing.archivedAt) {
        nextArchivedAt = new Date();
        action = 'client.archive';
      }

      const updated = await tx.client.update({
        where: { id: existing.id },
        data: {
          ...(body.name !== undefined ? { name: body.name } : {}),
          ...(body.industry !== undefined ? { industry: body.industry } : {}),
          ...(body.notes !== undefined ? { notes: body.notes } : {}),
          ...(body.relationshipOwnerId !== undefined ? { relationshipOwnerId: body.relationshipOwnerId } : {}),
          status: nextStatus,
          archivedAt: nextArchivedAt,
        },
        include: { relationshipOwner: { select: { displayName: true } } },
      });

      await writeAuditLog(tx, {
        projectId: null,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action,
        entityType: 'client',
        entityId: updated.id,
        before: { code: existing.code, name: existing.name, status: existing.status, archived: Boolean(existing.archivedAt) },
        after: { code: updated.code, name: updated.name, status: updated.status, archived: Boolean(updated.archivedAt) },
        meta,
      });

      return shapeClient(updated);
    });
  }

  private async createSevenPhasesWithCriteria(
    tx: WriteDb,
    args: {
      projectId: string;
      moduleId: string;
      moduleCode: string;
      plannedStart: Date | null;
      plannedEnd: Date | null;
      ownerId: string | null;
      createdBy: string | null;
    }
  ): Promise<number> {
    const [systemTemplates, projectTemplates] = await Promise.all([
      tx.exitCriteriaTemplate.findMany({
        where: { scope: 'system', projectId: null },
        orderBy: [{ phase: 'asc' }, { sortOrder: 'asc' }],
      }),
      tx.exitCriteriaTemplate.findMany({
        where: { scope: 'project', projectId: args.projectId },
        orderBy: [{ phase: 'asc' }, { sortOrder: 'asc' }],
      }),
    ]);

    const sysByPhase = new Map<string, typeof systemTemplates>();
    for (const tpl of systemTemplates) {
      const list = sysByPhase.get(tpl.phase);
      if (list) list.push(tpl);
      else sysByPhase.set(tpl.phase, [tpl]);
    }
    const projByPhase = new Map<string, typeof projectTemplates>();
    for (const tpl of projectTemplates) {
      const list = projByPhase.get(tpl.phase);
      if (list) list.push(tpl);
      else projByPhase.set(tpl.phase, [tpl]);
    }

    const criteriaToInsert: Prisma.ExitCriterionCreateManyInput[] = [];
    for (const phSpec of ORDERED_PHASES) {
      const phaseCode = `${args.moduleCode}-P${phSpec.phaseNo}`;
      const phaseRow = await tx.phaseInstance.create({
        data: {
          projectId: args.projectId,
          moduleId: args.moduleId,
          code: phaseCode,
          phase: phSpec.phase,
          phaseNo: phSpec.phaseNo,
          iteration: 1,
          status: 'not_started',
          plannedStart: args.plannedStart,
          plannedEnd: args.plannedEnd,
          ownerId: args.ownerId,
          createdBy: args.createdBy,
        },
        select: { id: true },
      });
      const projTpls = projByPhase.get(phSpec.phase) ?? [];
      const phaseTpls = projTpls.length > 0 ? projTpls : (sysByPhase.get(phSpec.phase) ?? []);
      phaseTpls.forEach((tpl, idx) => {
        criteriaToInsert.push({
          projectId: args.projectId,
          phaseInstanceId: phaseRow.id,
          sourceTemplateId: tpl.id,
          code: `${phaseCode}-C${idx + 1}`,
          position: idx + 1,
          text: tpl.title,
          description: tpl.description,
          kind: tpl.kind,
          required: tpl.required,
          isMet: false,
          sortOrder: tpl.sortOrder,
        });
      });
    }

    if (criteriaToInsert.length > 0) {
      await tx.exitCriterion.createMany({ data: criteriaToInsert });
    }
    return criteriaToInsert.length;
  }

  // POST /api/v1/clients/:id/projects
  async createProject(
    identity: EffectiveIdentity,
    clientIdOrCode: string,
    body: CreateProjectBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      this.assertClientsManage(identity, scope.isAdminNoPersona);

      const client = await this.findClientOrThrow(tx, clientIdOrCode);
      if (client.archivedAt) {
        throw workflowRuleViolation('archived_read_only', 'Restore this client before creating a project under it.');
      }

      assertDateRange(body.startDate, body.targetEndDate);

      const dup = await tx.project.findFirst({
        where: { clientId: client.id, name: { equals: body.name, mode: 'insensitive' } },
        select: { id: true },
      });
      if (dup) {
        throw new AppError(409, 'duplicate_name', 'A project with this name already exists for this client.');
      }

      const pm = await assertActivePerson(tx, body.pmPersonId);
      const code = await generateNextPrefixedCode(tx, 'project', 'PR-', 3);
      const demoDate = await getDemoDateInTx(tx);

      const project = await tx.project.create({
        data: {
          clientId: client.id,
          code,
          name: body.name,
          description: body.description ?? null,
          status: body.status ?? 'planning',
          startDate: body.startDate ? isoDateToUtcMidnight(body.startDate) : null,
          targetEndDate: body.targetEndDate ? isoDateToUtcMidnight(body.targetEndDate) : null,
          projectManagerId: pm?.id ?? null,
          settings: { demoMode: false, exitCriteriaCustomised: false },
          isStub: false,
          isSampleData: false,
          createdBy: identity.persona?.id ?? null,
        },
        include: {
          client: { select: { code: true, name: true } },
          projectManager: { select: { displayName: true } },
        },
      });

      if (pm) {
        await tx.projectMember.upsert({
          where: { projectId_personId: { projectId: project.id, personId: pm.id } },
          create: {
            projectId: project.id,
            personId: pm.id,
            role: 'project_manager',
            status: 'active',
            moduleRestricted: false,
            invitedBy: identity.persona?.id ?? null,
          },
          update: {
            role: 'project_manager',
            status: 'active',
            removedAt: null,
          },
        });
      }

      // Invariant (ARCHITECTURE 7.2): project-level Planning phase + 5 default alert rule configs
      await tx.phaseInstance.create({
        data: {
          projectId: project.id,
          moduleId: null,
          code: `${code}-P1`,
          phase: 'planning',
          phaseNo: 1,
          iteration: 1,
          status: 'not_started',
          plannedStart: body.startDate ? isoDateToUtcMidnight(body.startDate) : null,
          plannedEnd: body.targetEndDate ? isoDateToUtcMidnight(body.targetEndDate) : null,
          ownerId: pm?.id ?? null,
          createdBy: identity.persona?.id ?? null,
        },
      });

      await tx.alertRuleConfig.createMany({
        data: DEFAULT_ALERT_RULE_KEYS.map((ruleKey) => ({
          projectId: project.id,
          ruleKey,
          enabled: true,
          params: {},
        })),
        skipDuplicates: true,
      });

      // Step 9E: Optional one-time copy from a structure template (never linked after creation).
      // Batched inserts avoid N+1 roundtrips over remote Postgres.
      let templateNameUsed: string | null = null;
      let copiedCategories = 0;
      let copiedModules = 0;
      if (body.structureTemplateId) {
        const tpl = await tx.structureTemplate.findFirst({
          where: { id: body.structureTemplateId, archivedAt: null },
        });
        if (!tpl) {
          throw new AppError(404, 'not_found', 'Selected structure template was not found.');
        }
        templateNameUsed = tpl.name;
        const catDefs = parseStructureJson(tpl.structure);
        const startDt = body.startDate ? isoDateToUtcMidnight(body.startDate) : null;
        const endDt = body.targetEndDate ? isoDateToUtcMidnight(body.targetEndDate) : null;

        if (catDefs.length > 0) {
          const catRows = await tx.category.createManyAndReturn({
            data: catDefs.map((catDef, ci) => ({
              projectId: project.id,
              code: `CAT-${String(ci + 1).padStart(2, '0')}`,
              name: catDef.name,
              description: catDef.description ?? null,
              sortOrder: ci,
              createdBy: identity.persona?.id ?? null,
            })),
            select: { id: true, sortOrder: true },
          });
          copiedCategories = catRows.length;
          const catIdByOrder = new Map(catRows.map((c) => [c.sortOrder, c.id]));

          const usedModCodes = new Set<string>();
          const allocModCode = (modName: string): string => {
            const base = deriveModuleCodeBase(modName);
            if (!usedModCodes.has(base)) {
              usedModCodes.add(base);
              return base;
            }
            for (let i = 2; i < 1000; i++) {
              const candidate = `${base.slice(0, Math.max(2, 6 - String(i).length))}${i}`;
              if (!usedModCodes.has(candidate)) {
                usedModCodes.add(candidate);
                return candidate;
              }
            }
            const fallback = `MOD${usedModCodes.size + 1}`;
            usedModCodes.add(fallback);
            return fallback;
          };

          const modInputs: Prisma.ModuleCreateManyInput[] = [];
          for (let ci = 0; ci < catDefs.length; ci++) {
            const catId = catIdByOrder.get(ci) ?? null;
            const mods = catDefs[ci].modules;
            for (let mi = 0; mi < mods.length; mi++) {
              const modDef = mods[mi];
              modInputs.push({
                projectId: project.id,
                categoryId: catId,
                code: allocModCode(modDef.name),
                name: modDef.name,
                description: modDef.description ?? null,
                ownerId: pm?.id ?? null,
                plannedStart: startDt,
                plannedEnd: endDt,
                priority: modDef.priority ?? null,
                currentIteration: 1,
                sortOrder: mi,
                createdBy: identity.persona?.id ?? null,
              });
            }
          }

          if (modInputs.length > 0) {
            const createdMods = await tx.module.createManyAndReturn({
              data: modInputs,
              select: { id: true, code: true },
            });
            copiedModules = createdMods.length;

            const systemTemplates = await tx.exitCriteriaTemplate.findMany({
              where: { scope: 'system', projectId: null },
              orderBy: [{ phase: 'asc' }, { sortOrder: 'asc' }],
            });
            const sysByPhase = new Map<string, typeof systemTemplates>();
            for (const st of systemTemplates) {
              const list = sysByPhase.get(st.phase);
              if (list) list.push(st);
              else sysByPhase.set(st.phase, [st]);
            }

            const phaseInputs: Prisma.PhaseInstanceCreateManyInput[] = [];
            for (const m of createdMods) {
              for (const phSpec of ORDERED_PHASES) {
                phaseInputs.push({
                  projectId: project.id,
                  moduleId: m.id,
                  code: `${m.code ?? 'MOD'}-P${phSpec.phaseNo}`,
                  phase: phSpec.phase,
                  phaseNo: phSpec.phaseNo,
                  iteration: 1,
                  status: 'not_started',
                  plannedStart: startDt,
                  plannedEnd: endDt,
                  ownerId: pm?.id ?? null,
                  createdBy: identity.persona?.id ?? null,
                });
              }
            }

            const createdPhases = await tx.phaseInstance.createManyAndReturn({
              data: phaseInputs,
              select: { id: true, code: true, phase: true },
            });

            const criteriaInputs: Prisma.ExitCriterionCreateManyInput[] = [];
            for (const ph of createdPhases) {
              const phaseTpls = sysByPhase.get(ph.phase) ?? [];
              phaseTpls.forEach((t, idx) => {
                criteriaInputs.push({
                  projectId: project.id,
                  phaseInstanceId: ph.id,
                  sourceTemplateId: t.id,
                  code: `${ph.code ?? 'PH'}-C${idx + 1}`,
                  position: idx + 1,
                  text: t.title,
                  description: t.description,
                  kind: t.kind,
                  required: t.required,
                  isMet: false,
                  sortOrder: t.sortOrder,
                });
              });
            }

            if (criteriaInputs.length > 0) {
              await tx.exitCriterion.createMany({ data: criteriaInputs });
            }
          }
        }
      }

      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'project.create',
        entityType: 'project',
        entityId: project.id,
        before: null,
        after: {
          code: project.code,
          name: project.name,
          clientCode: client.code,
          status: project.status,
          pmPersonId: pm?.id ?? null,
          ...(templateNameUsed ? { templateCopied: templateNameUsed, copiedCategories, copiedModules } : {}),
        },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: project.id,
        moduleId: null,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'created',
        targetType: 'project',
        targetRef: project.code,
        targetId: project.id,
        summary: `Created project ${project.name}`,
        visibility: 'internal',
      });

      return shapeProject(project);
    });
  }

  // PATCH /api/v1/projects/:id
  async updateProject(
    identity: EffectiveIdentity,
    idOrCode: string,
    body: UpdateProjectBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);
      this.assertClientsManage(identity, scope.isAdminNoPersona);

      const existing = await this.findProjectOrThrow(tx, idOrCode);
      if (existing.version !== body.version) {
        throw versionConflict(existing.version, shapeProject(existing));
      }

      const isRestoring = body.archived === false && Boolean(existing.archivedAt);
      if (existing.archivedAt && !isRestoring) {
        throw workflowRuleViolation('archived_read_only', 'Restore this project before editing it.');
      }

      const nextStart = body.startDate !== undefined ? body.startDate : toIsoDate(existing.startDate);
      const nextEnd = body.targetEndDate !== undefined ? body.targetEndDate : toIsoDate(existing.targetEndDate);
      assertDateRange(nextStart, nextEnd);

      if (body.name && body.name.toLowerCase() !== existing.name.toLowerCase()) {
        const dup = await tx.project.findFirst({
          where: {
            clientId: existing.clientId,
            id: { not: existing.id },
            name: { equals: body.name, mode: 'insensitive' },
          },
          select: { id: true },
        });
        if (dup) {
          throw new AppError(409, 'duplicate_name', 'A project with this name already exists for this client.');
        }
      }

      const pm = body.pmPersonId !== undefined && body.pmPersonId !== null ? await assertActivePerson(tx, body.pmPersonId) : null;

      let nextArchivedAt = existing.archivedAt;
      let nextStatus = body.status ?? existing.status;
      let action = 'project.update';
      if (body.archived === true && !existing.archivedAt) {
        nextArchivedAt = new Date();
        nextStatus = 'archived';
        action = 'project.archive';
      } else if (body.archived === false && existing.archivedAt) {
        nextArchivedAt = null;
        nextStatus = body.status && body.status !== 'archived' ? body.status : 'active';
        action = 'project.restore';
      } else if (body.status === 'archived' && !existing.archivedAt) {
        nextArchivedAt = new Date();
        action = 'project.archive';
      }

      const updated = await tx.project.update({
        where: { id: existing.id },
        data: {
          ...(body.name !== undefined ? { name: body.name } : {}),
          ...(body.description !== undefined ? { description: body.description } : {}),
          ...(body.startDate !== undefined ? { startDate: body.startDate ? isoDateToUtcMidnight(body.startDate) : null } : {}),
          ...(body.targetEndDate !== undefined ? { targetEndDate: body.targetEndDate ? isoDateToUtcMidnight(body.targetEndDate) : null } : {}),
          ...(body.pmPersonId !== undefined ? { projectManagerId: body.pmPersonId } : {}),
          status: nextStatus,
          archivedAt: nextArchivedAt,
        },
        include: {
          client: { select: { code: true, name: true } },
          projectManager: { select: { displayName: true } },
        },
      });

      if (pm) {
        await tx.projectMember.upsert({
          where: { projectId_personId: { projectId: updated.id, personId: pm.id } },
          create: {
            projectId: updated.id,
            personId: pm.id,
            role: 'project_manager',
            status: 'active',
            moduleRestricted: false,
            invitedBy: identity.persona?.id ?? null,
          },
          update: {
            role: 'project_manager',
            status: 'active',
            removedAt: null,
          },
        });
      }

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: updated.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action,
        entityType: 'project',
        entityId: updated.id,
        before: { code: existing.code, name: existing.name, status: existing.status, archived: Boolean(existing.archivedAt) },
        after: { code: updated.code, name: updated.name, status: updated.status, archived: Boolean(updated.archivedAt) },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: updated.id,
        moduleId: null,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: action === 'project.archive' ? 'archived' : action === 'project.restore' ? 'restored' : 'updated',
        targetType: 'project',
        targetRef: updated.code,
        targetId: updated.id,
        summary:
          action === 'project.archive'
            ? `Archived project ${updated.name}`
            : action === 'project.restore'
              ? `Restored project ${updated.name}`
              : `Updated project ${updated.name}`,
        visibility: 'internal',
      });

      return shapeProject(updated);
    });
  }

  // POST /api/v1/projects/:id/categories
  async createCategory(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    body: CreateCategoryBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const project = await this.findProjectOrThrow(tx, projectIdOrCode);
      await this.assertStructureEdit(tx, identity, project.id);
      if (project.archivedAt) {
        throw workflowRuleViolation('archived_read_only', 'Restore this project before adding categories.');
      }

      const dup = await tx.category.findFirst({
        where: { projectId: project.id, name: { equals: body.name, mode: 'insensitive' } },
        select: { id: true },
      });
      if (dup) {
        throw new AppError(409, 'duplicate_name', 'A category with this name already exists in this project.');
      }

      const code = await generateNextCategoryCode(tx, project.id);
      const last = await tx.category.findFirst({
        where: { projectId: project.id },
        orderBy: { sortOrder: 'desc' },
        select: { sortOrder: true },
      });

      const created = await tx.category.create({
        data: {
          projectId: project.id,
          code,
          name: body.name,
          description: body.description ?? null,
          sortOrder: (last?.sortOrder ?? -1) + 1,
          createdBy: identity.persona?.id ?? null,
        },
        include: { project: { select: { code: true } } },
      });

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'category.create',
        entityType: 'category',
        entityId: created.id,
        before: null,
        after: { code: created.code, name: created.name },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: project.id,
        moduleId: null,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'created',
        targetType: 'category',
        targetRef: created.code,
        targetId: created.id,
        summary: `Created category ${created.name}`,
        visibility: 'internal',
      });

      return shapeCategory(created);
    });
  }

  // PATCH /api/v1/categories/:id
  async updateCategory(
    identity: EffectiveIdentity,
    idOrCode: string,
    body: UpdateCategoryBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const existing = assertFoundOrNotFound(
        await tx.category.findFirst({
          where: UUID_RE.test(idOrCode) ? { id: idOrCode } : { code: idOrCode },
          include: { project: { select: { id: true, code: true, archivedAt: true } } },
        }),
        'Category not found.'
      );
      await this.assertStructureEdit(tx, identity, existing.projectId);

      if (existing.version !== body.version) {
        throw versionConflict(existing.version, shapeCategory(existing));
      }

      const isRestoring = body.archived === false && Boolean(existing.archivedAt);
      if (existing.archivedAt && !isRestoring) {
        throw workflowRuleViolation('archived_read_only', 'Restore this category before editing it.');
      }

      if (body.name && body.name.toLowerCase() !== existing.name.toLowerCase()) {
        const dup = await tx.category.findFirst({
          where: {
            projectId: existing.projectId,
            id: { not: existing.id },
            name: { equals: body.name, mode: 'insensitive' },
          },
          select: { id: true },
        });
        if (dup) {
          throw new AppError(409, 'duplicate_name', 'A category with this name already exists in this project.');
        }
      }

      if (body.archived === true && !existing.archivedAt) {
        const activeModules = await tx.module.count({
          where: { categoryId: existing.id, archivedAt: null },
        });
        if (activeModules > 0) {
          throw new AppError(
            422,
            'category_not_empty',
            'Move or archive all active modules in this category before archiving it.',
            { activeModuleCount: activeModules }
          );
        }
      }

      let nextArchivedAt = existing.archivedAt;
      let action = 'category.update';
      if (body.archived === true && !existing.archivedAt) {
        nextArchivedAt = new Date();
        action = 'category.archive';
      } else if (body.archived === false && existing.archivedAt) {
        nextArchivedAt = null;
        action = 'category.restore';
      }

      const updated = await tx.category.update({
        where: { id: existing.id },
        data: {
          ...(body.name !== undefined ? { name: body.name } : {}),
          ...(body.description !== undefined ? { description: body.description } : {}),
          archivedAt: nextArchivedAt,
        },
        include: { project: { select: { code: true } } },
      });

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: existing.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action,
        entityType: 'category',
        entityId: updated.id,
        before: { code: existing.code, name: existing.name, archived: Boolean(existing.archivedAt) },
        after: { code: updated.code, name: updated.name, archived: Boolean(updated.archivedAt) },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: existing.projectId,
        moduleId: null,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: action === 'category.archive' ? 'archived' : action === 'category.restore' ? 'restored' : 'updated',
        targetType: 'category',
        targetRef: updated.code,
        targetId: updated.id,
        summary:
          action === 'category.archive'
            ? `Archived category ${updated.name}`
            : action === 'category.restore'
              ? `Restored category ${updated.name}`
              : `Updated category ${updated.name}`,
        visibility: 'internal',
      });

      return shapeCategory(updated);
    });
  }

  // POST /api/v1/projects/:id/modules
  async createModule(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    body: CreateModuleBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const project = await this.findProjectOrThrow(tx, projectIdOrCode);
      await this.assertStructureEdit(tx, identity, project.id);
      if (project.archivedAt) {
        throw workflowRuleViolation('archived_read_only', 'Restore this project before adding modules.');
      }

      assertDateRange(body.plannedStart, body.plannedEnd);

      const dup = await tx.module.findFirst({
        where: { projectId: project.id, name: { equals: body.name, mode: 'insensitive' } },
        select: { id: true },
      });
      if (dup) {
        throw new AppError(
          409,
          'duplicate_name',
          'A module with this name already exists. Choose a different name.'
        );
      }

      let categoryId: string | null = null;
      if (body.categoryId) {
        const cat = await tx.category.findFirst({
          where: { id: body.categoryId, projectId: project.id },
          select: { id: true, archivedAt: true },
        });
        if (!cat) {
          throw new AppError(404, 'not_found', 'Category not found in this project.');
        }
        if (cat.archivedAt) {
          throw workflowRuleViolation('archived_read_only', 'Cannot place a module in an archived category.');
        }
        categoryId = cat.id;
      }

      const owner = await assertActivePerson(tx, body.ownerId);
      const code = await generateUniqueModuleCode(tx, project.id, body.name);
      const last = await tx.module.findFirst({
        where: { projectId: project.id, categoryId },
        orderBy: { sortOrder: 'desc' },
        select: { sortOrder: true },
      });

      const created = await tx.module.create({
        data: {
          projectId: project.id,
          categoryId,
          code,
          name: body.name,
          description: body.description ?? null,
          ownerId: owner?.id ?? null,
          plannedStart: body.plannedStart ? isoDateToUtcMidnight(body.plannedStart) : null,
          plannedEnd: body.plannedEnd ? isoDateToUtcMidnight(body.plannedEnd) : null,
          priority: body.priority ?? null,
          targetReleaseCode: body.targetReleaseCode ?? null,
          currentIteration: 1,
          sortOrder: (last?.sortOrder ?? -1) + 1,
          createdBy: identity.persona?.id ?? null,
        },
        include: {
          project: { select: { code: true } },
          category: { select: { name: true } },
          owner: { select: { displayName: true } },
        },
      });

      // Invariant (ARCHITECTURE 7.2): exactly 7 phases (iteration 1, not_started)
      // + default exit_criteria_templates (project override per phase if present, else system).
      const criteriaCount = await this.createSevenPhasesWithCriteria(tx, {
        projectId: project.id,
        moduleId: created.id,
        moduleCode: code,
        plannedStart: body.plannedStart ? isoDateToUtcMidnight(body.plannedStart) : null,
        plannedEnd: body.plannedEnd ? isoDateToUtcMidnight(body.plannedEnd) : null,
        ownerId: owner?.id ?? null,
        createdBy: identity.persona?.id ?? null,
      });

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'module.create',
        entityType: 'module',
        entityId: created.id,
        before: null,
        after: { code: created.code, name: created.name, categoryId, phaseCount: 7, criteriaCount },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: project.id,
        moduleId: created.id,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'created',
        targetType: 'module',
        targetRef: created.code,
        targetId: created.id,
        summary: `Created module ${created.name}`,
        visibility: 'internal',
      });

      return shapeModule(created, 7, criteriaCount);
    });
  }

  // PATCH /api/v1/modules/:id
  async updateModule(
    identity: EffectiveIdentity,
    idOrCode: string,
    body: UpdateModuleBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const existing = assertFoundOrNotFound(
        await tx.module.findFirst({
          where: UUID_RE.test(idOrCode) ? { id: idOrCode } : { code: idOrCode },
          include: {
            project: { select: { id: true, code: true, archivedAt: true } },
            category: { select: { name: true } },
            owner: { select: { displayName: true } },
          },
        }),
        'Module not found.'
      );
      await this.assertStructureEdit(tx, identity, existing.projectId);

      if (existing.version !== body.version) {
        const [phCount, crCount] = await Promise.all([
          tx.phaseInstance.count({ where: { moduleId: existing.id } }),
          tx.exitCriterion.count({ where: { phaseInstance: { moduleId: existing.id } } }),
        ]);
        throw versionConflict(existing.version, shapeModule(existing, phCount, crCount));
      }

      const isRestoring = body.archived === false && Boolean(existing.archivedAt);
      if (existing.archivedAt && !isRestoring) {
        throw workflowRuleViolation('archived_read_only', 'Restore this module before editing it.');
      }

      const nextStart = body.plannedStart !== undefined ? body.plannedStart : toIsoDate(existing.plannedStart);
      const nextEnd = body.plannedEnd !== undefined ? body.plannedEnd : toIsoDate(existing.plannedEnd);
      assertDateRange(nextStart, nextEnd);

      if (body.name && body.name.toLowerCase() !== existing.name.toLowerCase()) {
        const dup = await tx.module.findFirst({
          where: {
            projectId: existing.projectId,
            id: { not: existing.id },
            name: { equals: body.name, mode: 'insensitive' },
          },
          select: { id: true },
        });
        if (dup) {
          throw new AppError(
            409,
            'duplicate_name',
            'A module with this name already exists. Choose a different name.'
          );
        }
      }

      let nextSortOrder = existing.sortOrder;
      if (body.categoryId !== undefined && body.categoryId !== existing.categoryId) {
        if (body.categoryId !== null) {
          const targetCat = await tx.category.findFirst({
            where: { id: body.categoryId, projectId: existing.projectId },
            select: { id: true, archivedAt: true },
          });
          if (!targetCat) {
            throw new AppError(404, 'not_found', 'Target category not found in this project.');
          }
          if (targetCat.archivedAt) {
            throw workflowRuleViolation('archived_read_only', 'Cannot move a module into an archived category.');
          }
        }
        const last = await tx.module.findFirst({
          where: { projectId: existing.projectId, categoryId: body.categoryId },
          orderBy: { sortOrder: 'desc' },
          select: { sortOrder: true },
        });
        nextSortOrder = (last?.sortOrder ?? -1) + 1;
      }

      if (body.ownerId !== undefined && body.ownerId !== null) {
        await assertActivePerson(tx, body.ownerId);
      }

      let nextArchivedAt = existing.archivedAt;
      let action = 'module.update';
      if (body.archived === true && !existing.archivedAt) {
        nextArchivedAt = new Date();
        action = 'module.archive';
      } else if (body.archived === false && existing.archivedAt) {
        nextArchivedAt = null;
        action = 'module.restore';
      }

      const updated = await tx.module.update({
        where: { id: existing.id },
        data: {
          ...(body.name !== undefined ? { name: body.name } : {}),
          ...(body.description !== undefined ? { description: body.description } : {}),
          ...(body.categoryId !== undefined ? { categoryId: body.categoryId, sortOrder: nextSortOrder } : {}),
          ...(body.ownerId !== undefined ? { ownerId: body.ownerId } : {}),
          ...(body.plannedStart !== undefined
            ? { plannedStart: body.plannedStart ? isoDateToUtcMidnight(body.plannedStart) : null }
            : {}),
          ...(body.plannedEnd !== undefined
            ? { plannedEnd: body.plannedEnd ? isoDateToUtcMidnight(body.plannedEnd) : null }
            : {}),
          ...(body.priority !== undefined ? { priority: body.priority } : {}),
          ...(body.targetReleaseCode !== undefined ? { targetReleaseCode: body.targetReleaseCode } : {}),
          archivedAt: nextArchivedAt,
        },
        include: {
          project: { select: { code: true } },
          category: { select: { name: true } },
          owner: { select: { displayName: true } },
        },
      });

      const [phCount, crCount] = await Promise.all([
        tx.phaseInstance.count({ where: { moduleId: updated.id } }),
        tx.exitCriterion.count({ where: { phaseInstance: { moduleId: updated.id } } }),
      ]);

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: existing.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action,
        entityType: 'module',
        entityId: updated.id,
        before: {
          code: existing.code,
          name: existing.name,
          categoryId: existing.categoryId,
          archived: Boolean(existing.archivedAt),
        },
        after: {
          code: updated.code,
          name: updated.name,
          categoryId: updated.categoryId,
          archived: Boolean(updated.archivedAt),
        },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: existing.projectId,
        moduleId: updated.id,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: action === 'module.archive' ? 'archived' : action === 'module.restore' ? 'restored' : 'updated',
        targetType: 'module',
        targetRef: updated.code,
        targetId: updated.id,
        summary:
          action === 'module.archive'
            ? `Archived module ${updated.name}`
            : action === 'module.restore'
              ? `Restored module ${updated.name}`
              : `Updated module ${updated.name}`,
        visibility: 'internal',
      });

      return shapeModule(updated, phCount, crCount);
    });
  }

  // PUT /api/v1/projects/:id/structure/order
  async reorderStructure(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    body: ReorderStructureBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const project = await this.findProjectOrThrow(tx, projectIdOrCode);
      await this.assertStructureEdit(tx, identity, project.id);

      let categoriesUpdated = 0;
      let modulesUpdated = 0;

      if (body.categoryIds && body.categoryIds.length > 0) {
        const seen = new Set(body.categoryIds);
        if (seen.size !== body.categoryIds.length) {
          throw workflowRuleViolation('duplicate_id', 'Duplicate category IDs in reorder list.');
        }
        const cats = await tx.category.findMany({
          where: { projectId: project.id, id: { in: body.categoryIds } },
          select: { id: true },
        });
        if (cats.length !== body.categoryIds.length) {
          throw new AppError(404, 'not_found', 'One or more categories do not belong to this project.');
        }
        for (let i = 0; i < body.categoryIds.length; i++) {
          await tx.category.update({
            where: { id: body.categoryIds[i] },
            data: { sortOrder: i },
          });
          categoriesUpdated += 1;
        }
      }

      if (body.moduleGroups && body.moduleGroups.length > 0) {
        const allModIds: string[] = [];
        const targetCatIds = new Set<string>();
        for (const group of body.moduleGroups) {
          if (group.categoryId) targetCatIds.add(group.categoryId);
          for (const mid of group.moduleIds) allModIds.push(mid);
        }
        if (new Set(allModIds).size !== allModIds.length) {
          throw workflowRuleViolation('duplicate_id', 'Duplicate module IDs in reorder list.');
        }
        if (targetCatIds.size > 0) {
          const validCats = await tx.category.findMany({
            where: { projectId: project.id, id: { in: [...targetCatIds] }, archivedAt: null },
            select: { id: true },
          });
          if (validCats.length !== targetCatIds.size) {
            throw workflowRuleViolation('invalid_category', 'Target category is missing, archived, or from another project.');
          }
        }
        if (allModIds.length > 0) {
          const validMods = await tx.module.findMany({
            where: { projectId: project.id, id: { in: allModIds } },
            select: { id: true },
          });
          if (validMods.length !== allModIds.length) {
            throw new AppError(404, 'not_found', 'One or more modules do not belong to this project.');
          }
        }
        for (const group of body.moduleGroups) {
          for (let i = 0; i < group.moduleIds.length; i++) {
            await tx.module.update({
              where: { id: group.moduleIds[i] },
              data: { categoryId: group.categoryId, sortOrder: i },
            });
            modulesUpdated += 1;
          }
        }
      }

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'structure.reorder',
        entityType: 'project',
        entityId: project.id,
        before: null,
        after: { categoriesUpdated, modulesUpdated },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: project.id,
        moduleId: null,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'reordered',
        targetType: 'project',
        targetRef: project.code,
        targetId: project.id,
        summary: `Reordered project structure (${categoriesUpdated} categories, ${modulesUpdated} modules)`,
        visibility: 'internal',
      });

      return { projectId: project.id, categoriesUpdated, modulesUpdated };
    });
  }

  // POST /api/v1/modules/:id/dependencies
  async addModuleDependency(
    identity: EffectiveIdentity,
    fromIdOrCode: string,
    body: CreateModuleDependencyBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const fromMod = assertFoundOrNotFound(
        await tx.module.findFirst({
          where: UUID_RE.test(fromIdOrCode) ? { id: fromIdOrCode } : { code: fromIdOrCode },
          select: { id: true, code: true, name: true, projectId: true, archivedAt: true },
        }),
        'Module not found.'
      );
      await this.assertStructureEdit(tx, identity, fromMod.projectId);
      if (fromMod.archivedAt) {
        throw workflowRuleViolation('archived_read_only', 'Restore this module before editing dependencies.');
      }

      const toMod = assertFoundOrNotFound(
        await tx.module.findFirst({
          where: UUID_RE.test(body.dependsOnModuleId)
            ? { id: body.dependsOnModuleId, projectId: fromMod.projectId }
            : { code: body.dependsOnModuleId, projectId: fromMod.projectId },
          select: { id: true, code: true, name: true, archivedAt: true },
        }),
        'Target module not found in this project.'
      );
      if (toMod.id === fromMod.id) {
        throw workflowRuleViolation('self_dependency', 'A module cannot depend on itself.');
      }
      if (toMod.archivedAt) {
        throw workflowRuleViolation('archived_read_only', 'Cannot depend on an archived module.');
      }

      const dup = await tx.moduleDependency.findFirst({
        where: { fromModuleId: fromMod.id, toModuleId: toMod.id, kind: 'depends_on' },
        select: { id: true },
      });
      if (dup) {
        throw new AppError(409, 'duplicate_dependency', 'This dependency already exists.');
      }

      const existingEdges = await tx.moduleDependency.findMany({
        where: { projectId: fromMod.projectId },
        select: { fromModuleId: true, toModuleId: true },
      });
      if (wouldCreateCycle(existingEdges, fromMod.id, toMod.id)) {
        throw workflowRuleViolation(
          'dependency_cycle',
          `Adding a dependency from ${fromMod.name} to ${toMod.name} creates a circular dependency.`
        );
      }

      const created = await tx.moduleDependency.create({
        data: {
          projectId: fromMod.projectId,
          fromModuleId: fromMod.id,
          toModuleId: toMod.id,
          kind: 'depends_on',
          note: body.note ?? null,
          createdBy: identity.persona?.id ?? null,
        },
      });

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: fromMod.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'module_dependency.create',
        entityType: 'module_dependency',
        entityId: created.id,
        before: null,
        after: { from: fromMod.code, to: toMod.code, kind: 'depends_on' },
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: fromMod.projectId,
        moduleId: fromMod.id,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'linked',
        targetType: 'module',
        targetRef: fromMod.code,
        targetId: fromMod.id,
        summary: `Added dependency: ${fromMod.name} depends on ${toMod.name}`,
        visibility: 'internal',
      });

      return {
        id: created.id,
        projectId: fromMod.projectId,
        fromModuleId: fromMod.id,
        toModuleId: toMod.id,
        toModuleCode: toMod.code,
        toModuleName: toMod.name,
        kind: 'depends_on' as const,
        note: created.note,
      };
    });
  }

  // DELETE /api/v1/modules/:id/dependencies?dependsOnModuleId=...
  async deleteModuleDependency(
    identity: EffectiveIdentity,
    fromIdOrCode: string,
    dependsOnIdOrCode: string,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const fromMod = assertFoundOrNotFound(
        await tx.module.findFirst({
          where: UUID_RE.test(fromIdOrCode) ? { id: fromIdOrCode } : { code: fromIdOrCode },
          select: { id: true, code: true, name: true, projectId: true },
        }),
        'Module not found.'
      );
      await this.assertStructureEdit(tx, identity, fromMod.projectId);

      const toMod = assertFoundOrNotFound(
        await tx.module.findFirst({
          where: UUID_RE.test(dependsOnIdOrCode)
            ? { id: dependsOnIdOrCode, projectId: fromMod.projectId }
            : { code: dependsOnIdOrCode, projectId: fromMod.projectId },
          select: { id: true, code: true, name: true },
        }),
        'Target module not found in this project.'
      );

      const existing = assertFoundOrNotFound(
        await tx.moduleDependency.findFirst({
          where: { fromModuleId: fromMod.id, toModuleId: toMod.id, kind: 'depends_on' },
          select: { id: true },
        }),
        'Dependency not found.'
      );

      await tx.moduleDependency.delete({ where: { id: existing.id } });

      const demoDate = await getDemoDateInTx(tx);
      await writeAuditLog(tx, {
        projectId: fromMod.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'module_dependency.delete',
        entityType: 'module_dependency',
        entityId: existing.id,
        before: { from: fromMod.code, to: toMod.code, kind: 'depends_on' },
        after: null,
        meta,
      });

      await writeActivityEvent(tx, {
        projectId: fromMod.projectId,
        moduleId: fromMod.id,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'unlinked',
        targetType: 'module',
        targetRef: fromMod.code,
        targetId: fromMod.id,
        summary: `Removed dependency: ${fromMod.name} no longer depends on ${toMod.name}`,
        visibility: 'internal',
      });

      return {
        deleted: true as const,
        fromModuleId: fromMod.id,
        toModuleId: toMod.id,
      };
    });
  }
}
