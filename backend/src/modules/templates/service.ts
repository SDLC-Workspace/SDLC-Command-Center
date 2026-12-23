import type { Prisma, PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { can, isClientRole, type PhaseName, type ProjectRole } from '../identity-access/policy.js';
import { assertFoundOrNotFound, resolveAccessScope, type AccessScope } from '../identity-access/scoped.js';
import {
  versionConflict,
  withWriteTx,
  workflowRuleViolation,
  writeAuditLog,
  type RequestMeta,
  type WriteDb,
} from '../writes/tx.js';
import type {
  CloneDocumentTemplateBody,
  SaveProjectAsTemplateBody,
  UpdateDocumentTemplateBody,
  UpsertExitCriteriaDefaultsBody,
} from './schemas.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ORDERED_PHASES: ReadonlyArray<{ phase: PhaseName; phaseNo: number; label: string }> = [
  { phase: 'planning', phaseNo: 1, label: 'Planning' },
  { phase: 'analysis', phaseNo: 2, label: 'Analysis' },
  { phase: 'design', phaseNo: 3, label: 'Design' },
  { phase: 'development', phaseNo: 4, label: 'Development' },
  { phase: 'testing', phaseNo: 5, label: 'Testing' },
  { phase: 'deployment', phaseNo: 6, label: 'Deployment' },
  { phase: 'maintenance', phaseNo: 7, label: 'Maintenance' },
];

const DOC_TYPE_ORDER: ReadonlyArray<string> = [
  'feasibility_report',
  'srs',
  'design_summary',
  'test_plan',
  'release_notes',
  'custom',
];

const DEFAULT_USED_FOR: Record<string, string> = {
  feasibility_report: 'Planning · Feasibility assessment',
  srs: 'Analysis · Requirements specification',
  design_summary: 'Design · Design handoff',
  test_plan: 'Testing · Test planning and coverage',
  release_notes: 'Deployment · Release communication',
  custom: 'Custom project document',
};

interface ParsedStructureCat {
  name: string;
  description?: string | null;
  modules: Array<{
    name: string;
    description?: string | null;
    priority?: 'Critical' | 'High' | 'Medium' | 'Low' | null;
  }>;
}

export function parseStructureJson(raw: unknown): ParsedStructureCat[] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return [];
  const cats = (raw as Record<string, unknown>).categories;
  if (!Array.isArray(cats)) return [];
  const out: ParsedStructureCat[] = [];
  for (const c of cats) {
    if (!c || typeof c !== 'object') continue;
    const catRec = c as Record<string, unknown>;
    const name = typeof catRec.name === 'string' ? catRec.name.trim() : '';
    if (!name) continue;
    const rawMods = Array.isArray(catRec.modules) ? catRec.modules : [];
    const modules: ParsedStructureCat['modules'] = [];
    for (const m of rawMods) {
      if (!m || typeof m !== 'object') continue;
      const mr = m as Record<string, unknown>;
      const mName = typeof mr.name === 'string' ? mr.name.trim() : '';
      if (!mName) continue;
      const p = mr.priority;
      const priority =
        p === 'Critical' || p === 'High' || p === 'Medium' || p === 'Low' ? p : null;
      modules.push({
        name: mName,
        description: typeof mr.description === 'string' ? mr.description : null,
        priority,
      });
    }
    out.push({
      name,
      description: typeof catRec.description === 'string' ? catRec.description : null,
      modules,
    });
  }
  return out;
}

function parseDocStructure(raw: unknown, docType: string): { usedFor: string; description: string; markdown: string } {
  const rec = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  return {
    usedFor: typeof rec.usedFor === 'string' && rec.usedFor.trim() ? rec.usedFor : DEFAULT_USED_FOR[docType] ?? 'Custom document',
    description: typeof rec.description === 'string' ? rec.description : '',
    markdown: typeof rec.markdown === 'string' ? rec.markdown : '',
  };
}

function shapeStructureTemplate(row: {
  id: string;
  name: string;
  description: string | null;
  scope: string;
  structure: unknown;
  createdAt: Date;
  updatedAt: Date;
}) {
  const categories = parseStructureJson(row.structure);
  const moduleCount = categories.reduce((sum, c) => sum + c.modules.length, 0);
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    scope: row.scope as 'system' | 'custom',
    categoryCount: categories.length,
    moduleCount,
    categories,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function shapeCriteriaItem(row: {
  id: string;
  phase: string;
  title: string;
  description: string | null;
  kind: string;
  required: boolean;
  sortOrder: number;
}) {
  return {
    id: row.id,
    phase: row.phase as PhaseName,
    title: row.title,
    description: row.description,
    kind: row.kind as 'manual' | 'approval' | 'derived',
    required: row.required,
    sortOrder: row.sortOrder,
  };
}

export class TemplatesService {
  constructor(private readonly prisma: PrismaClient) {}

  private async assertTeamAccess(db: WriteDb, identity: EffectiveIdentity): Promise<AccessScope> {
    const scope = await resolveAccessScope(db, identity);
    if (scope.isAdminNoPersona) return scope;
    // Check that effective user has at least one non-client active project membership
    const personId = identity.persona?.id ?? null;
    if (!personId) {
      throw new AppError(403, 'forbidden', 'Templates are restricted to team members.');
    }
    const memberships = await db.projectMember.findMany({
      where: { personId, status: 'active', removedAt: null },
      select: { role: true },
    });
    const hasTeamRole = memberships.some((m) => !isClientRole(m.role as ProjectRole));
    if (!hasTeamRole) {
      throw new AppError(403, 'forbidden', 'Templates are not available in client view.');
    }
    return scope;
  }

  private async isPmAnywhere(db: WriteDb, identity: EffectiveIdentity): Promise<boolean> {
    if (!identity.persona) return false;
    const count = await db.projectMember.count({
      where: { personId: identity.persona.id, role: 'project_manager', status: 'active', removedAt: null },
    });
    return count > 0;
  }

  private async findProjectOrThrow(tx: WriteDb, idOrCode: string) {
    return assertFoundOrNotFound(
      await tx.project.findFirst({
        where: UUID_RE.test(idOrCode) ? { id: idOrCode } : { code: idOrCode },
        select: { id: true, code: true, name: true, archivedAt: true },
      }),
      'Project not found.'
    );
  }

  // GET /api/v1/templates/structure
  async listStructureTemplates(identity: EffectiveIdentity) {
    const scope = await this.assertTeamAccess(this.prisma, identity);
    const canManage = scope.isAdminNoPersona || (await this.isPmAnywhere(this.prisma, identity));
    const rows = await this.prisma.structureTemplate.findMany({
      where: { archivedAt: null },
      orderBy: [{ scope: 'desc' }, { name: 'asc' }],
    });
    return {
      canManage,
      canCreateProject: scope.isAdminNoPersona,
      items: rows.map(shapeStructureTemplate),
    };
  }

  // POST /api/v1/projects/:id/save-as-template
  async saveProjectAsTemplate(
    identity: EffectiveIdentity,
    projectIdOrCode: string,
    body: SaveProjectAsTemplateBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const project = await this.findProjectOrThrow(tx, projectIdOrCode);
      const scope = await resolveAccessScope(tx, identity);
      scope.assertProject(project.id);
      const role = scope.roleFor(project.id);
      if (!can(identity, 'structure.edit', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Platform Admin or the project manager can save structure templates.');
      }

      const dup = await tx.structureTemplate.findFirst({
        where: { name: { equals: body.name, mode: 'insensitive' }, archivedAt: null },
        select: { id: true },
      });
      if (dup) {
        throw new AppError(409, 'duplicate_name', 'A structure template with this name already exists.');
      }

      const categories = await tx.category.findMany({
        where: { projectId: project.id, archivedAt: null },
        orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
        include: {
          modules: {
            where: { archivedAt: null },
            orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
            select: { name: true, description: true, priority: true },
          },
        },
      });

      const uncategorized = await tx.module.findMany({
        where: { projectId: project.id, categoryId: null, archivedAt: null },
        orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
        select: { name: true, description: true, priority: true },
      });

      const catDefs: ParsedStructureCat[] = categories.map((c) => ({
        name: c.name,
        description: c.description,
        modules: c.modules.map((m) => ({
          name: m.name,
          description: m.description,
          priority:
            m.priority === 'Critical' || m.priority === 'High' || m.priority === 'Medium' || m.priority === 'Low'
              ? m.priority
              : null,
        })),
      }));

      if (uncategorized.length > 0) {
        catDefs.push({
          name: 'General',
          description: 'Modules without an assigned category.',
          modules: uncategorized.map((m) => ({
            name: m.name,
            description: m.description,
            priority:
              m.priority === 'Critical' || m.priority === 'High' || m.priority === 'Medium' || m.priority === 'Low'
                ? m.priority
                : null,
          })),
        });
      }

      const created = await tx.structureTemplate.create({
        data: {
          name: body.name,
          description: body.description ?? `Saved from ${project.name}.`,
          scope: 'custom',
          structure: { categories: catDefs } as unknown as Prisma.InputJsonValue,
          createdBy: identity.persona?.id ?? null,
        },
      });

      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'template.structure_create',
        entityType: 'structure_template',
        entityId: created.id,
        before: null,
        after: {
          name: created.name,
          sourceProjectCode: project.code,
          categoryCount: catDefs.length,
          moduleCount: catDefs.reduce((s, c) => s + c.modules.length, 0),
        },
        meta,
      });

      return shapeStructureTemplate(created);
    });
  }

  // DELETE /api/v1/templates/structure/:id
  async deleteStructureTemplate(
    identity: EffectiveIdentity,
    templateId: string,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      if (!UUID_RE.test(templateId)) {
        throw new AppError(404, 'not_found', 'Structure template not found.');
      }
      const scope = await this.assertTeamAccess(tx, identity);
      const canManage = scope.isAdminNoPersona || (await this.isPmAnywhere(tx, identity));
      if (!canManage) {
        throw new AppError(403, 'forbidden', 'Only Platform Admin or a project manager can delete custom templates.');
      }

      const existing = assertFoundOrNotFound(
        await tx.structureTemplate.findFirst({ where: { id: templateId, archivedAt: null } }),
        'Structure template not found.'
      );
      if (existing.scope === 'system') {
        throw workflowRuleViolation('system_template_locked', 'System structure templates cannot be deleted.');
      }

      await tx.structureTemplate.delete({ where: { id: existing.id } });

      await writeAuditLog(tx, {
        projectId: null,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'template.structure_delete',
        entityType: 'structure_template',
        entityId: existing.id,
        before: { name: existing.name, scope: existing.scope },
        after: null,
        meta,
      });

      return { id: existing.id, deleted: true as const };
    });
  }

  // GET /api/v1/templates/documents
  async listDocumentTemplates(identity: EffectiveIdentity, projectIdOrCode?: string) {
    const scope = await this.assertTeamAccess(this.prisma, identity);
    let filterProjectId: string | null = null;
    if (projectIdOrCode) {
      const proj = await this.findProjectOrThrow(this.prisma, projectIdOrCode);
      scope.assertProject(proj.id);
      filterProjectId = proj.id;
    }

    const canManageAny = scope.isAdminNoPersona || (await this.isPmAnywhere(this.prisma, identity));

    // Fetch system templates + accessible project clones
    let accessibleProjectIds: string[] = [];
    if (!scope.isAdminNoPersona && identity.persona) {
      const ms = await this.prisma.projectMember.findMany({
        where: { personId: identity.persona.id, status: 'active', removedAt: null },
        select: { projectId: true, role: true },
      });
      accessibleProjectIds = ms.filter((m) => !isClientRole(m.role as ProjectRole)).map((m) => m.projectId);
    }

    const rows = await this.prisma.documentTemplate.findMany({
      where: {
        archivedAt: null,
        OR: [
          { scope: 'system', projectId: null },
          filterProjectId
            ? { scope: 'project', projectId: filterProjectId }
            : scope.isAdminNoPersona
              ? { scope: 'project' }
              : { scope: 'project', projectId: { in: accessibleProjectIds } },
        ],
      },
      include: { project: { select: { code: true, name: true } } },
    });

    rows.sort((a, b) => {
      if (a.scope !== b.scope) return a.scope === 'system' ? -1 : 1;
      const ai = DOC_TYPE_ORDER.indexOf(a.docType);
      const bi = DOC_TYPE_ORDER.indexOf(b.docType);
      if (ai !== bi) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      return a.name.localeCompare(b.name);
    });

    const items = rows.map((row) => {
      const parsed = parseDocStructure(row.structure, row.docType);
      const canEdit =
        row.scope === 'system'
          ? scope.isAdminNoPersona
          : scope.isAdminNoPersona || (row.projectId ? scope.roleFor(row.projectId) === 'project_manager' : false);
      return {
        id: row.id,
        code: row.code,
        projectId: row.projectId,
        projectCode: row.project?.code ?? null,
        projectName: row.project?.name ?? null,
        docType: row.docType as 'feasibility_report' | 'srs' | 'design_summary' | 'test_plan' | 'release_notes' | 'custom',
        name: row.name,
        scope: row.scope as 'system' | 'project',
        usedFor: parsed.usedFor,
        description: parsed.description,
        markdown: parsed.markdown,
        templateVersion: row.templateVersion,
        updatedAt: row.updatedAt.toISOString(),
        version: row.version,
        canEdit,
        canClone: canManageAny,
      };
    });

    return { canManage: canManageAny, items };
  }

  // POST /api/v1/templates/documents/:id/clone
  async cloneDocumentTemplate(
    identity: EffectiveIdentity,
    templateId: string,
    body: CloneDocumentTemplateBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      if (!UUID_RE.test(templateId)) {
        throw new AppError(404, 'not_found', 'Document template not found.');
      }
      const project = await this.findProjectOrThrow(tx, body.projectId);
      const scope = await resolveAccessScope(tx, identity);
      scope.assertProject(project.id);
      const role = scope.roleFor(project.id);
      if (!can(identity, 'criteria.customize', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Platform Admin or the project manager can clone document templates.');
      }

      const source = assertFoundOrNotFound(
        await tx.documentTemplate.findFirst({ where: { id: templateId, archivedAt: null } }),
        'Document template not found.'
      );
      if (source.scope === 'project' && source.projectId) {
        scope.assertProject(source.projectId);
      }

      const parsed = parseDocStructure(source.structure, source.docType);
      const cloneName = body.name ?? `${source.name} (${project.code})`;
      const created = await tx.documentTemplate.create({
        data: {
          projectId: project.id,
          code: source.code ? `${source.code}-${project.code}-${Date.now().toString(36).slice(-4).toUpperCase()}` : null,
          docType: source.docType,
          name: cloneName,
          scope: 'project',
          structure: {
            usedFor: parsed.usedFor,
            description: parsed.description,
            markdown: parsed.markdown,
            clonedFromId: source.id,
          } as Prisma.InputJsonValue,
          templateVersion: 1,
          createdBy: identity.persona?.id ?? null,
        },
        include: { project: { select: { code: true, name: true } } },
      });

      await writeAuditLog(tx, {
        projectId: project.id,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'template.document_clone',
        entityType: 'document_template',
        entityId: created.id,
        before: { sourceTemplateId: source.id, sourceName: source.name, sourceVersion: source.templateVersion },
        after: { name: created.name, projectCode: project.code, templateVersion: 1 },
        meta,
      });

      return {
        id: created.id,
        code: created.code,
        projectId: created.projectId,
        projectCode: created.project?.code ?? null,
        projectName: created.project?.name ?? null,
        docType: created.docType as 'feasibility_report' | 'srs' | 'design_summary' | 'test_plan' | 'release_notes' | 'custom',
        name: created.name,
        scope: 'project' as const,
        usedFor: parsed.usedFor,
        description: parsed.description,
        markdown: parsed.markdown,
        templateVersion: created.templateVersion,
        updatedAt: created.updatedAt.toISOString(),
        version: created.version,
        canEdit: true,
        canClone: true,
      };
    });
  }

  // PATCH /api/v1/templates/documents/:id
  async updateDocumentTemplate(
    identity: EffectiveIdentity,
    templateId: string,
    body: UpdateDocumentTemplateBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      if (!UUID_RE.test(templateId)) {
        throw new AppError(404, 'not_found', 'Document template not found.');
      }
      const existing = assertFoundOrNotFound(
        await tx.documentTemplate.findFirst({
          where: { id: templateId, archivedAt: null },
          include: { project: { select: { code: true, name: true } } },
        }),
        'Document template not found.'
      );

      const scope = await resolveAccessScope(tx, identity);
      if (existing.scope === 'system') {
        if (!scope.isAdminNoPersona) {
          throw new AppError(403, 'forbidden', 'Only Platform Admin can edit system document templates. Clone it to your project instead.');
        }
      } else if (existing.projectId) {
        scope.assertProject(existing.projectId);
        const role = scope.roleFor(existing.projectId);
        if (!can(identity, 'criteria.customize', { projectRole: role })) {
          throw new AppError(403, 'forbidden', 'Only Platform Admin or the project manager can edit this document template.');
        }
      }

      const prevParsed = parseDocStructure(existing.structure, existing.docType);
      if (existing.version !== body.version) {
        throw versionConflict(existing.version, {
          id: existing.id,
          name: existing.name,
          templateVersion: existing.templateVersion,
          version: existing.version,
        });
      }

      const nextStructure = {
        ...(existing.structure && typeof existing.structure === 'object' && !Array.isArray(existing.structure)
          ? (existing.structure as Record<string, unknown>)
          : {}),
        usedFor: body.usedFor ?? prevParsed.usedFor,
        description: body.description ?? prevParsed.description,
        markdown: body.markdown ?? prevParsed.markdown,
      };
      const nextTemplateVersion = existing.templateVersion + 1;

      const updated = await tx.documentTemplate.update({
        where: { id: existing.id },
        data: {
          ...(body.name !== undefined ? { name: body.name } : {}),
          structure: nextStructure as Prisma.InputJsonValue,
          templateVersion: nextTemplateVersion,
        },
        include: { project: { select: { code: true, name: true } } },
      });

      await writeAuditLog(tx, {
        projectId: updated.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'template.document_update',
        entityType: 'document_template',
        entityId: updated.id,
        before: { name: existing.name, templateVersion: existing.templateVersion },
        after: { name: updated.name, templateVersion: updated.templateVersion },
        meta,
      });

      return {
        id: updated.id,
        code: updated.code,
        projectId: updated.projectId,
        projectCode: updated.project?.code ?? null,
        projectName: updated.project?.name ?? null,
        docType: updated.docType as 'feasibility_report' | 'srs' | 'design_summary' | 'test_plan' | 'release_notes' | 'custom',
        name: updated.name,
        scope: updated.scope as 'system' | 'project',
        usedFor: nextStructure.usedFor,
        description: nextStructure.description,
        markdown: nextStructure.markdown,
        templateVersion: updated.templateVersion,
        updatedAt: updated.updatedAt.toISOString(),
        version: updated.version,
        canEdit: true,
        canClone: true,
      };
    });
  }

  // GET /api/v1/templates/exit-criteria
  async getExitCriteriaDefaults(identity: EffectiveIdentity, projectIdOrCode?: string) {
    const scope = await this.assertTeamAccess(this.prisma, identity);
    let project: { id: string; code: string; name: string } | null = null;
    if (projectIdOrCode) {
      const found = await this.findProjectOrThrow(this.prisma, projectIdOrCode);
      scope.assertProject(found.id);
      project = found;
    }

    const systemRows = await this.prisma.exitCriteriaTemplate.findMany({
      where: { scope: 'system', projectId: null },
      orderBy: [{ phase: 'asc' }, { sortOrder: 'asc' }],
    });
    const projectRows = project
      ? await this.prisma.exitCriteriaTemplate.findMany({
          where: { scope: 'project', projectId: project.id },
          orderBy: [{ phase: 'asc' }, { sortOrder: 'asc' }],
        })
      : [];

    const sysByPhase = new Map<string, typeof systemRows>();
    for (const r of systemRows) {
      const arr = sysByPhase.get(r.phase);
      if (arr) arr.push(r);
      else sysByPhase.set(r.phase, [r]);
    }
    const projByPhase = new Map<string, typeof projectRows>();
    for (const r of projectRows) {
      const arr = projByPhase.get(r.phase);
      if (arr) arr.push(r);
      else projByPhase.set(r.phase, [r]);
    }

    const canEditSystem = scope.isAdminNoPersona;
    const canEditProject = Boolean(
      project && (scope.isAdminNoPersona || scope.roleFor(project.id) === 'project_manager')
    );

    return {
      scope: project ? ('project' as const) : ('system' as const),
      projectId: project?.id ?? null,
      projectCode: project?.code ?? null,
      projectName: project?.name ?? null,
      canEditSystem,
      canEditProject,
      phases: ORDERED_PHASES.map((ph) => {
        const sysItems = (sysByPhase.get(ph.phase) ?? []).map(shapeCriteriaItem);
        const projItems = (projByPhase.get(ph.phase) ?? []).map(shapeCriteriaItem);
        const hasProjectOverride = projItems.length > 0;
        return {
          phase: ph.phase,
          phaseNo: ph.phaseNo,
          label: ph.label,
          effectiveSource: hasProjectOverride ? ('project' as const) : ('system' as const),
          hasProjectOverride,
          items: hasProjectOverride ? projItems : sysItems,
          systemItems: sysItems,
        };
      }),
    };
  }

  // PUT /api/v1/templates/exit-criteria
  async upsertExitCriteriaDefaults(
    identity: EffectiveIdentity,
    body: UpsertExitCriteriaDefaultsBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx, identity);

      if (body.scope === 'system') {
        if (!scope.isAdminNoPersona) {
          throw new AppError(403, 'forbidden', 'Only Platform Admin (without an active persona) can edit system exit criteria defaults.');
        }
        if (body.resetToSystem) {
          throw workflowRuleViolation('invalid_scope', 'Cannot reset system defaults to system defaults.');
        }
        const items = body.items ?? [];
        if (items.length === 0) {
          throw workflowRuleViolation('empty_criteria', 'Keep at least one default exit criterion per phase.');
        }

        const prev = await tx.exitCriteriaTemplate.findMany({
          where: { scope: 'system', projectId: null, phase: body.phase },
          orderBy: { sortOrder: 'asc' },
          select: { title: true, kind: true, required: true },
        });

        await tx.exitCriteriaTemplate.deleteMany({
          where: { scope: 'system', projectId: null, phase: body.phase },
        });
        await tx.exitCriteriaTemplate.createMany({
          data: items.map((it, idx) => ({
            scope: 'system',
            projectId: null,
            phase: body.phase,
            title: it.title,
            description: it.description ?? null,
            kind: it.kind,
            required: it.required,
            sortOrder: idx + 1,
            createdBy: identity.persona?.id ?? null,
          })),
        });
        const updated = await tx.exitCriteriaTemplate.findMany({
          where: { scope: 'system', projectId: null, phase: body.phase },
          orderBy: { sortOrder: 'asc' },
        });

        await writeAuditLog(tx, {
          projectId: null,
          actorUserId: identity.userId,
          actingPersonId: null,
          action: 'template.criteria_update',
          entityType: 'exit_criteria_template',
          entityId: updated[0]?.id ?? '00000000-0000-0000-0000-000000000000',
          before: { scope: 'system', phase: body.phase, count: prev.length },
          after: { scope: 'system', phase: body.phase, count: updated.length },
          meta,
        });

        return {
          scope: 'system' as const,
          projectId: null,
          phase: body.phase,
          effectiveSource: 'system' as const,
          itemCount: updated.length,
          items: updated.map(shapeCriteriaItem),
        };
      }

      // Project-scoped override
      if (!body.projectId) {
        throw workflowRuleViolation('project_required', 'Select a project to edit project exit criteria defaults.');
      }
      scope.assertProject(body.projectId);
      const role = scope.roleFor(body.projectId);
      if (!can(identity, 'criteria.customize', { projectRole: role })) {
        throw new AppError(403, 'forbidden', 'Only Platform Admin or the project manager can edit project exit criteria defaults.');
      }

      const prevCount = await tx.exitCriteriaTemplate.count({
        where: { scope: 'project', projectId: body.projectId, phase: body.phase },
      });

      await tx.exitCriteriaTemplate.deleteMany({
        where: { scope: 'project', projectId: body.projectId, phase: body.phase },
      });

      if (body.resetToSystem) {
        const sysRows = await tx.exitCriteriaTemplate.findMany({
          where: { scope: 'system', projectId: null, phase: body.phase },
          orderBy: { sortOrder: 'asc' },
        });
        await writeAuditLog(tx, {
          projectId: body.projectId,
          actorUserId: identity.userId,
          actingPersonId: identity.persona?.id ?? null,
          action: 'template.criteria_update',
          entityType: 'exit_criteria_template',
          entityId: body.projectId,
          before: { scope: 'project', phase: body.phase, count: prevCount },
          after: { scope: 'project', phase: body.phase, resetToSystem: true },
          meta,
        });
        return {
          scope: 'project' as const,
          projectId: body.projectId,
          phase: body.phase,
          effectiveSource: 'system' as const,
          itemCount: sysRows.length,
          items: sysRows.map(shapeCriteriaItem),
        };
      }

      const items = body.items ?? [];
      if (items.length === 0) {
        throw workflowRuleViolation('empty_criteria', 'Add at least one criterion or choose Reset to system defaults.');
      }

      await tx.exitCriteriaTemplate.createMany({
        data: items.map((it, idx) => ({
          scope: 'project',
          projectId: body.projectId!,
          phase: body.phase,
          title: it.title,
          description: it.description ?? null,
          kind: it.kind,
          required: it.required,
          sortOrder: idx + 1,
          createdBy: identity.persona?.id ?? null,
        })),
      });

      const updated = await tx.exitCriteriaTemplate.findMany({
        where: { scope: 'project', projectId: body.projectId, phase: body.phase },
        orderBy: { sortOrder: 'asc' },
      });

      await writeAuditLog(tx, {
        projectId: body.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'template.criteria_update',
        entityType: 'exit_criteria_template',
        entityId: updated[0]?.id ?? body.projectId,
        before: { scope: 'project', phase: body.phase, count: prevCount },
        after: { scope: 'project', phase: body.phase, count: updated.length },
        meta,
      });

      return {
        scope: 'project' as const,
        projectId: body.projectId,
        phase: body.phase,
        effectiveSource: 'project' as const,
        itemCount: updated.length,
        items: updated.map(shapeCriteriaItem),
      };
    });
  }
}
