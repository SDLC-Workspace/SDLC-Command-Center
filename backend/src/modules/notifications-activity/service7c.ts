import type { Prisma, PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { resolveAccessScope } from '../identity-access/scoped.js';
import { getDemoDateInTx, writeAuditLog, type RequestMeta } from '../writes/tx.js';
import {
  getAuditActionLabel,
  maskEmail,
  redactAuditRecord,
  VETTED_TIME_ZONE_SET,
} from './audit-labels.js';
import { PREFERENCE_CATEGORIES, type PrefCategory } from './notify.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function sanitizeExcerpt(raw: string | null | undefined): string | null {
  if (!raw) return null;
  // Strip any angle-bracket tags from document text before surfacing plain text + [[HL]] markers
  const clean = raw.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
  return clean.length > 0 ? clean : null;
}

function encodeCursor(createdAt: Date, id: string): string {
  return Buffer.from(`${createdAt.toISOString()}|${id}`, 'utf8').toString('base64url');
}

function decodeCursor(cursor: string | undefined): { createdAt: Date; id: string } | null {
  if (!cursor) return null;
  try {
    const raw = Buffer.from(cursor, 'base64url').toString('utf8');
    const sep = raw.indexOf('|');
    if (sep <= 0) return null;
    const d = new Date(raw.slice(0, sep));
    const id = raw.slice(sep + 1);
    if (Number.isNaN(d.getTime()) || !UUID_RE.test(id)) return null;
    return { createdAt: d, id };
  } catch {
    return null;
  }
}

export class NotificationsService {
  constructor(private readonly prisma: PrismaClient) {}

  async list(
    identity: EffectiveIdentity,
    params: { filter: 'all' | 'unread' | 'mentions'; limit: number; cursor?: string }
  ) {
    const demoDate = await getDemoDateInTx(this.prisma);
    if (!identity.persona) {
      return { demoDate, hasPersona: false, items: [], unreadCount: 0, nextCursor: null };
    }
    const personId = identity.persona.id;
    const unreadCount = await this.prisma.notification.count({
      where: { personId, readAt: null },
    });

    const cur = decodeCursor(params.cursor);
    const where: Prisma.NotificationWhereInput = {
      personId,
      ...(params.filter === 'unread' ? { readAt: null } : {}),
      ...(params.filter === 'mentions' ? { type: 'mention' } : {}),
      ...(cur
        ? {
            OR: [
              { createdAt: { lt: cur.createdAt } },
              { createdAt: cur.createdAt, id: { lt: cur.id } },
            ],
          }
        : {}),
    };

    const rows = await this.prisma.notification.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: params.limit + 1,
    });
    const hasMore = rows.length > params.limit;
    const slice = hasMore ? rows.slice(0, params.limit) : rows;
    const last = slice[slice.length - 1];

    return {
      demoDate,
      hasPersona: true,
      unreadCount,
      nextCursor: hasMore && last ? encodeCursor(last.createdAt, last.id) : null,
      items: slice.map((n) => {
        const pl = n.payload && typeof n.payload === 'object' && !Array.isArray(n.payload)
          ? (n.payload as Record<string, unknown>)
          : null;
        const eventDate =
          typeof pl?.demoDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(pl.demoDate)
            ? pl.demoDate
            : n.createdAt.toISOString().slice(0, 10);
        return {
          id: n.id,
          projectId: n.projectId,
          type: n.type,
          title: n.title,
          deepLink: n.deepLink,
          readAt: n.readAt ? n.readAt.toISOString() : null,
          createdAt: n.createdAt.toISOString(),
          eventDate,
          isUnread: n.readAt === null,
        };
      }),
    };
  }

  async unreadCount(identity: EffectiveIdentity) {
    if (!identity.persona) {
      return { hasPersona: false, unreadCount: 0, hasUnread: false };
    }
    const count = await this.prisma.notification.count({
      where: { personId: identity.persona.id, readAt: null },
    });
    return { hasPersona: true, unreadCount: count, hasUnread: count > 0 };
  }

  async markRead(identity: EffectiveIdentity, notificationId: string) {
    if (!identity.persona || !UUID_RE.test(notificationId)) {
      throw new AppError(404, 'not_found', 'Notification not found.');
    }
    const personId = identity.persona.id;
    const existing = await this.prisma.notification.findFirst({
      where: { id: notificationId, personId },
      select: { id: true, readAt: true },
    });
    if (!existing) {
      throw new AppError(404, 'not_found', 'Notification not found.');
    }
    const readAt = existing.readAt ?? new Date();
    if (!existing.readAt) {
      await this.prisma.notification.update({
        where: { id: existing.id },
        data: { readAt },
      });
    }
    const unreadCount = await this.prisma.notification.count({
      where: { personId, readAt: null },
    });
    return { id: existing.id, readAt: readAt.toISOString(), unreadCount };
  }

  async markAllRead(identity: EffectiveIdentity) {
    if (!identity.persona) {
      return { updatedCount: 0, unreadCount: 0 };
    }
    const res = await this.prisma.notification.updateMany({
      where: { personId: identity.persona.id, readAt: null },
      data: { readAt: new Date() },
    });
    return { updatedCount: res.count, unreadCount: 0 };
  }

  async getPreferences(identity: EffectiveIdentity) {
    if (!identity.persona) {
      return {
        hasPersona: false,
        items: PREFERENCE_CATEGORIES.map((c) => ({ ...c, enabled: true })),
      };
    }
    const rows = await this.prisma.notificationPreference.findMany({
      where: { personId: identity.persona.id, channel: 'in_app' },
      select: { type: true, enabled: true },
    });
    // If any active project row explicitly disabled the category, show false; otherwise default true
    const disabled = new Set(rows.filter((r) => !r.enabled).map((r) => r.type));
    return {
      hasPersona: true,
      items: PREFERENCE_CATEGORIES.map((c) => ({ ...c, enabled: !disabled.has(c.category) })),
    };
  }

  async updatePreferences(
    identity: EffectiveIdentity,
    preferences: Record<PrefCategory, boolean>,
    meta: RequestMeta
  ) {
    if (!identity.persona) {
      throw new AppError(422, 'workflow_rule_violation', 'Switch to a persona to manage notification preferences.', {
        rule: 'persona_required',
      });
    }
    const personId = identity.persona.id;
    const memberships = await this.prisma.projectMember.findMany({
      where: { personId, status: 'active' },
      select: { projectId: true },
    });
    const projectIds = [...new Set(memberships.map((m) => m.projectId))];

    await this.prisma.$transaction(async (tx) => {
      for (const projectId of projectIds) {
        for (const cat of PREFERENCE_CATEGORIES) {
          const enabled = preferences[cat.category];
          await tx.notificationPreference.upsert({
            where: {
              personId_projectId_type_channel: {
                personId,
                projectId,
                type: cat.category,
                channel: 'in_app',
              },
            },
            update: { enabled },
            create: { personId, projectId, type: cat.category, channel: 'in_app', enabled },
          });
        }
      }
      await writeAuditLog(tx, {
        projectId: projectIds[0] ?? null,
        actorUserId: identity.userId,
        actingPersonId: personId,
        action: 'notification.preferences_update',
        entityType: 'notification_preferences',
        entityId: personId,
        before: null,
        after: { ...preferences, projectCount: projectIds.length },
        meta,
      });
    });

    return {
      hasPersona: true,
      items: PREFERENCE_CATEGORIES.map((c) => ({ ...c, enabled: preferences[c.category] })),
    };
  }
}

interface SearchHit {
  id: string;
  title: string;
  code: string | null;
  moduleName: string | null;
  projectCode: string;
  deepLink: string;
  excerpt: string | null;
  rank: number;
}

export class SearchService {
  constructor(private readonly prisma: PrismaClient) {}

  async search(identity: EffectiveIdentity, query: string, limit: number) {
    const q = query.trim();
    const clampedLimit = Math.max(1, Math.min(5, limit));
    const scope = await resolveAccessScope(this.prisma, identity);

    // Build project-level visibility partitions cleanly
    const activeProjects = await this.prisma.project.findMany({
      where: { isStub: false, archivedAt: null },
      select: { id: true, code: true },
    });
    const projectIds = activeProjects
      .map((p) => p.id)
      .filter((pid) => scope.isAdminNoPersona || scope.roleFor(pid) !== null);

    if (projectIds.length === 0) {
      return {
        query: q,
        totalCount: 0,
        groups: { requirements: [], tasks: [], documents: [], comments: [] },
      };
    }

    const canSeeHit = (projectId: string, moduleId: string | null, visibility: string): boolean => {
      const isClient = scope.isClientFor(projectId);
      if (isClient && visibility !== 'shared') return false;
      const allowedMods = scope.allowedModulesFor(projectId);
      if (allowedMods && moduleId && !allowedMods.has(moduleId)) return false;
      if (allowedMods && !moduleId && isClient) return false;
      return true;
    };

    const canSeeInternalProjectIds = projectIds.filter((pid) => !scope.isClientFor(pid));

    // Fetch up to 25 candidates per source with parameterized websearch_to_tsquery, then strictly filter via scope
    const reqRows = await this.prisma.$queryRaw<
      Array<{
        id: string;
        project_id: string;
        project_code: string;
        module_id: string | null;
        module_code: string | null;
        module_name: string | null;
        phase_name: string | null;
        type: string;
        key: string;
        code: string | null;
        title: string;
        visibility: string;
        excerpt: string | null;
        rank: number;
      }>
    >`
      SELECT
        a.id, a.project_id, p.code AS project_code, a.module_id,
        m.code AS module_code, m.name AS module_name, pi.phase AS phase_name,
        a.type, a.key, a.code, a.title, a.visibility,
        ts_headline('english', a.key || ' ' || a.title, websearch_to_tsquery('english', ${q}), 'StartSel=[[HL]], StopSel=[[/HL]], MaxFragments=1, MaxWords=20') AS excerpt,
        ts_rank_cd(a.search_vector, websearch_to_tsquery('english', ${q}))::double precision AS rank
      FROM public.artifacts a
      JOIN public.projects p ON p.id = a.project_id
      LEFT JOIN public.modules m ON m.id = a.module_id
      LEFT JOIN public.phase_instances pi ON pi.id = a.phase_instance_id
      WHERE a.project_id = ANY(${projectIds}::uuid[])
        AND a.archived_at IS NULL
        AND a.type NOT IN ('document', 'file', 'link', 'design_file')
        AND a.search_vector @@ websearch_to_tsquery('english', ${q})
      ORDER BY rank DESC, a.updated_at DESC
      LIMIT 30
    `;

    const requirements: SearchHit[] = [];
    for (const r of reqRows) {
      if (!canSeeHit(r.project_id, r.module_id, r.visibility)) continue;
      const tab = r.type === 'test_case' ? 'test_cases' : r.type === 'defect' ? 'defects' : 'requirements';
      const deepLink = r.module_code && r.phase_name
        ? `/projects/${encodeURIComponent(r.project_code)}/modules/${encodeURIComponent(r.module_code)}/phases/${encodeURIComponent(r.phase_name)}?tab=${tab}`
        : `/projects/${encodeURIComponent(r.project_code)}`;
      requirements.push({
        id: r.id,
        title: `${r.key} ${r.title}`.trim(),
        code: r.code ?? r.key,
        moduleName: r.module_name,
        projectCode: r.project_code,
        deepLink,
        excerpt: sanitizeExcerpt(r.excerpt),
        rank: r.rank,
      });
      if (requirements.length >= clampedLimit) break;
    }

    // Tasks (internal only; never visible to client roles)
    const tasks: SearchHit[] = [];
    if (canSeeInternalProjectIds.length > 0) {
      const taskRows = await this.prisma.$queryRaw<
        Array<{
          id: string;
          project_id: string;
          project_code: string;
          module_id: string | null;
          module_code: string | null;
          module_name: string | null;
          phase_name: string | null;
          code: string | null;
          title: string;
          visibility: string;
          excerpt: string | null;
          rank: number;
        }>
      >`
        SELECT
          t.id, t.project_id, p.code AS project_code, t.module_id,
          m.code AS module_code, m.name AS module_name, pi.phase AS phase_name,
          t.code, t.title, t.visibility,
          ts_headline('english', t.title || ' ' || coalesce(t.description, ''), websearch_to_tsquery('english', ${q}), 'StartSel=[[HL]], StopSel=[[/HL]], MaxFragments=1, MaxWords=20') AS excerpt,
          ts_rank_cd(t.search_vector, websearch_to_tsquery('english', ${q}))::double precision AS rank
        FROM public.tasks t
        JOIN public.projects p ON p.id = t.project_id
        LEFT JOIN public.modules m ON m.id = t.module_id
        LEFT JOIN public.phase_instances pi ON pi.id = t.phase_instance_id
        WHERE t.project_id = ANY(${canSeeInternalProjectIds}::uuid[])
          AND t.archived_at IS NULL
          AND t.search_vector @@ websearch_to_tsquery('english', ${q})
        ORDER BY rank DESC, t.updated_at DESC
        LIMIT 30
      `;
      for (const t of taskRows) {
        if (!canSeeHit(t.project_id, t.module_id, t.visibility)) continue;
        const deepLink = t.module_code && t.phase_name
          ? `/projects/${encodeURIComponent(t.project_code)}/modules/${encodeURIComponent(t.module_code)}/phases/${encodeURIComponent(t.phase_name)}?tab=tasks`
          : `/projects/${encodeURIComponent(t.project_code)}`;
        tasks.push({
          id: t.id,
          title: t.title,
          code: t.code,
          moduleName: t.module_name,
          projectCode: t.project_code,
          deepLink,
          excerpt: sanitizeExcerpt(t.excerpt),
          rank: t.rank,
        });
        if (tasks.length >= clampedLimit) break;
      }
    }

    // Documents (from document_chunks current versions + document artifacts title/key)
    const chunkRows = await this.prisma.$queryRaw<
      Array<{
        artifact_id: string;
        project_id: string;
        project_code: string;
        module_id: string | null;
        module_code: string | null;
        module_name: string | null;
        phase_name: string | null;
        code: string | null;
        title: string;
        visibility: string;
        excerpt: string | null;
        rank: number;
      }>
    >`
      SELECT
        a.id AS artifact_id, a.project_id, p.code AS project_code, a.module_id,
        m.code AS module_code, m.name AS module_name, pi.phase AS phase_name,
        a.code, a.title, dc.visibility,
        ts_headline('english', coalesce(dc.heading_path, '') || ' ' || coalesce(dc.text, ''), websearch_to_tsquery('english', ${q}), 'StartSel=[[HL]], StopSel=[[/HL]], MaxFragments=1, MaxWords=22') AS excerpt,
        ts_rank_cd(dc.search_vector, websearch_to_tsquery('english', ${q}))::double precision AS rank
      FROM public.document_chunks dc
      JOIN public.artifacts a ON a.current_version_id = dc.artifact_version_id
      JOIN public.projects p ON p.id = a.project_id
      LEFT JOIN public.modules m ON m.id = a.module_id
      LEFT JOIN public.phase_instances pi ON pi.id = a.phase_instance_id
      WHERE dc.project_id = ANY(${projectIds}::uuid[])
        AND a.archived_at IS NULL
        AND dc.search_vector @@ websearch_to_tsquery('english', ${q})
      ORDER BY rank DESC
      LIMIT 40
    `;

    const docArtRows = await this.prisma.$queryRaw<
      Array<{
        artifact_id: string;
        project_id: string;
        project_code: string;
        module_id: string | null;
        module_code: string | null;
        module_name: string | null;
        phase_name: string | null;
        code: string | null;
        title: string;
        visibility: string;
        excerpt: string | null;
        rank: number;
      }>
    >`
      SELECT
        a.id AS artifact_id, a.project_id, p.code AS project_code, a.module_id,
        m.code AS module_code, m.name AS module_name, pi.phase AS phase_name,
        a.code, a.title, a.visibility,
        ts_headline('english', a.key || ' ' || a.title, websearch_to_tsquery('english', ${q}), 'StartSel=[[HL]], StopSel=[[/HL]], MaxFragments=1, MaxWords=20') AS excerpt,
        ts_rank_cd(a.search_vector, websearch_to_tsquery('english', ${q}))::double precision AS rank
      FROM public.artifacts a
      JOIN public.projects p ON p.id = a.project_id
      LEFT JOIN public.modules m ON m.id = a.module_id
      LEFT JOIN public.phase_instances pi ON pi.id = a.phase_instance_id
      WHERE a.project_id = ANY(${projectIds}::uuid[])
        AND a.archived_at IS NULL
        AND a.type IN ('document', 'file', 'link', 'design_file')
        AND a.search_vector @@ websearch_to_tsquery('english', ${q})
      ORDER BY rank DESC, a.updated_at DESC
      LIMIT 20
    `;

    const seenDocs = new Set<string>();
    const combinedDocs = [...docArtRows, ...chunkRows].sort((a, b) => b.rank - a.rank);
    const documents: SearchHit[] = [];
    for (const d of combinedDocs) {
      if (seenDocs.has(d.artifact_id)) continue;
      if (!canSeeHit(d.project_id, d.module_id, d.visibility)) continue;
      seenDocs.add(d.artifact_id);
      const deepLink = d.module_code && d.phase_name
        ? `/projects/${encodeURIComponent(d.project_code)}/modules/${encodeURIComponent(d.module_code)}/phases/${encodeURIComponent(d.phase_name)}`
        : `/projects/${encodeURIComponent(d.project_code)}/library`;
      documents.push({
        id: d.artifact_id,
        title: d.title,
        code: d.code,
        moduleName: d.module_name,
        projectCode: d.project_code,
        deepLink,
        excerpt: sanitizeExcerpt(d.excerpt),
        rank: d.rank,
      });
      if (documents.length >= clampedLimit) break;
    }

    // Comments (non-deleted, visibility-scoped)
    const commentRows = await this.prisma.$queryRaw<
      Array<{
        id: string;
        project_id: string;
        project_code: string;
        target_type: string;
        target_id: string;
        visibility: string;
        excerpt: string | null;
        rank: number;
      }>
    >`
      SELECT
        c.id, c.project_id, p.code AS project_code, c.target_type, c.target_id, c.visibility,
        ts_headline('english', c.body, websearch_to_tsquery('english', ${q}), 'StartSel=[[HL]], StopSel=[[/HL]], MaxFragments=1, MaxWords=20') AS excerpt,
        ts_rank_cd(c.search_vector, websearch_to_tsquery('english', ${q}))::double precision AS rank
      FROM public.comments c
      JOIN public.projects p ON p.id = c.project_id
      WHERE c.project_id = ANY(${projectIds}::uuid[])
        AND c.deleted_at IS NULL
        AND c.search_vector @@ websearch_to_tsquery('english', ${q})
      ORDER BY rank DESC, c.created_at DESC
      LIMIT 30
    `;

    const comments: SearchHit[] = [];
    for (const c of commentRows) {
      if (!canSeeHit(c.project_id, null, c.visibility)) continue;
      // Resolve phase/alert link cleanly
      let deepLink = `/projects/${encodeURIComponent(c.project_code)}`;
      if (c.target_type === 'alert') {
        deepLink = `/projects/${encodeURIComponent(c.project_code)}/alerts`;
      } else if (c.target_type === 'phase_instance') {
        const ph = await this.prisma.phaseInstance.findUnique({
          where: { id: c.target_id },
          select: { moduleId: true, phase: true, module: { select: { code: true } } },
        });
        if (!ph) continue;
        if (!canSeeHit(c.project_id, ph.moduleId, c.visibility)) continue;
        if (ph.module?.code) {
          deepLink = `/projects/${encodeURIComponent(c.project_code)}/modules/${encodeURIComponent(ph.module.code)}/phases/${encodeURIComponent(ph.phase)}?tab=discussion`;
        }
      }
      comments.push({
        id: c.id,
        title: `Comment on ${c.target_type.replace(/_/g, ' ')}`,
        code: null,
        moduleName: null,
        projectCode: c.project_code,
        deepLink,
        excerpt: sanitizeExcerpt(c.excerpt),
        rank: c.rank,
      });
      if (comments.length >= clampedLimit) break;
    }

    return {
      query: q,
      totalCount: requirements.length + tasks.length + documents.length + comments.length,
      groups: { requirements, tasks, documents, comments },
    };
  }
}

export class AuditService {
  constructor(private readonly prisma: PrismaClient) {}

  async list(
    identity: EffectiveIdentity,
    params: {
      from?: string;
      to?: string;
      actor?: string;
      projectId?: string;
      action?: string;
      limit: number;
      cursor?: string;
    }
  ) {
    const scope = await resolveAccessScope(this.prisma, identity);
    const isAdminView = scope.isAdminNoPersona;

    // Collect PM project IDs when not Admin without persona
    const pmProjects = await this.prisma.project.findMany({
      where: { isStub: false },
      select: { id: true, code: true, name: true },
      orderBy: { code: 'asc' },
    });
    const allowedProjects = isAdminView
      ? pmProjects
      : pmProjects.filter((p) => scope.roleFor(p.id) === 'project_manager');

    if (!isAdminView && allowedProjects.length === 0) {
      throw new AppError(403, 'forbidden', 'Audit log is restricted to Platform Admin and Project Managers.');
    }

    const allowedProjectIds = allowedProjects.map((p) => p.id);
    if (params.projectId) {
      if (!UUID_RE.test(params.projectId) || !allowedProjectIds.includes(params.projectId)) {
        if (!isAdminView) {
          throw new AppError(403, 'forbidden', 'You do not have access to this project audit log.');
        }
      }
    }

    const cur = decodeCursor(params.cursor);
    const where: Prisma.AuditLogWhereInput = {
      ...(isAdminView
        ? params.projectId
          ? { projectId: params.projectId }
          : {}
        : { projectId: params.projectId ? params.projectId : { in: allowedProjectIds } }),
      ...(params.action ? { action: params.action } : {}),
      ...(params.actor && UUID_RE.test(params.actor)
        ? { OR: [{ actorUserId: params.actor }, { actingPersonId: params.actor }] }
        : {}),
      ...(params.from || params.to
        ? {
            createdAt: {
              ...(params.from && /^\d{4}-\d{2}-\d{2}$/.test(params.from)
                ? { gte: new Date(`${params.from}T00:00:00.000Z`) }
                : {}),
              ...(params.to && /^\d{4}-\d{2}-\d{2}$/.test(params.to)
                ? { lte: new Date(`${params.to}T23:59:59.999Z`) }
                : {}),
            },
          }
        : {}),
      ...(cur
        ? {
            OR: [
              { createdAt: { lt: cur.createdAt } },
              { createdAt: cur.createdAt, id: { lt: cur.id } },
            ],
          }
        : {}),
    };

    const rows = await this.prisma.auditLog.findMany({
      where,
      include: {
        actorUser: { select: { id: true, email: true, displayName: true } },
        actingPerson: { select: { id: true, code: true, displayName: true } },
      },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: params.limit + 1,
    });

    const projectIdsInSlice = [...new Set(rows.map((r) => r.projectId).filter((id): id is string => Boolean(id)))];
    const projectsById = new Map(
      projectIdsInSlice.length > 0
        ? (
            await this.prisma.project.findMany({
              where: { id: { in: projectIdsInSlice } },
              select: { id: true, code: true, name: true },
            })
          ).map((p) => [p.id, p])
        : []
    );

    const hasMore = rows.length > params.limit;
    const slice = hasMore ? rows.slice(0, params.limit) : rows;
    const last = slice[slice.length - 1];

    // Build filter dropdown lists scoped to accessible entries
    const actionRows = await this.prisma.auditLog.findMany({
      where: isAdminView ? {} : { projectId: { in: allowedProjectIds } },
      distinct: ['action'],
      select: { action: true },
      orderBy: { action: 'asc' },
    });

    const actorMap = new Map<string, string>();
    for (const r of slice) {
      if (r.actorUser) {
        actorMap.set(r.actorUser.id, `${r.actorUser.displayName} (${maskEmail(r.actorUser.email)})`);
      }
    }

    return {
      isAdminView,
      nextCursor: hasMore && last ? encodeCursor(last.createdAt, last.id) : null,
      filters: {
        projects: allowedProjects.map((p) => ({ id: p.id, code: p.code, name: p.name })),
        actions: actionRows.map((a) => ({ value: a.action, label: getAuditActionLabel(a.action) })),
        actors: [...actorMap.entries()].map(([value, label]) => ({ value, label })),
      },
      items: slice.map((r) => {
        const isSystem = r.actorUserId === null;
        const safeBefore = redactAuditRecord(r.before);
        const safeAfter = redactAuditRecord(r.after);
        const itemRef =
          (typeof safeAfter?.code === 'string' && safeAfter.code) ||
          (typeof safeBefore?.code === 'string' && safeBefore.code) ||
          (typeof safeAfter?.targetRef === 'string' && safeAfter.targetRef) ||
          (r.entityId ? `${r.entityType.replace(/_/g, ' ')} (${r.entityId.slice(0, 8)})` : r.entityType.replace(/_/g, ' '));
        return {
          id: r.id,
          createdAt: r.createdAt.toISOString(),
          projectId: r.projectId,
          projectCode: r.projectId ? projectsById.get(r.projectId)?.code ?? null : null,
          projectName: r.projectId ? projectsById.get(r.projectId)?.name ?? null : null,
          actorLabel: isSystem ? 'System' : r.actorUser?.displayName ?? 'User',
          actorMaskedEmail: r.actorUser ? maskEmail(r.actorUser.email) : null,
          actingAsName: r.actingPerson ? r.actingPerson.displayName : null,
          isSystem,
          action: r.action,
          actionLabel: getAuditActionLabel(r.action),
          entityType: r.entityType,
          entityId: r.entityId,
          itemLabel: itemRef,
          reason: r.reason,
          before: safeBefore,
          after: safeAfter,
          requestId: r.requestId,
          ip: isAdminView ? r.ip : null,
          userAgent: isAdminView ? r.userAgent : null,
        };
      }),
    };
  }
}

export class ProfileService {
  constructor(private readonly prisma: PrismaClient) {}

  async updateProfile(
    identity: EffectiveIdentity,
    body: { displayName: string; timeZone: string },
    meta: RequestMeta
  ) {
    if (!VETTED_TIME_ZONE_SET.has(body.timeZone)) {
      throw new AppError(422, 'workflow_rule_violation', 'Select a supported IANA time zone.', {
        rule: 'invalid_time_zone',
      });
    }
    const prev = await this.prisma.user.findUniqueOrThrow({
      where: { id: identity.userId },
      select: { displayName: true, timeZone: true },
    });
    const updated = await this.prisma.$transaction(async (tx) => {
      const u = await tx.user.update({
        where: { id: identity.userId },
        data: { displayName: body.displayName, timeZone: body.timeZone },
        select: { displayName: true, timeZone: true },
      });
      await writeAuditLog(tx, {
        projectId: null,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'profile.update',
        entityType: 'user',
        entityId: identity.userId,
        before: { displayName: prev.displayName, timeZone: prev.timeZone },
        after: { displayName: u.displayName, timeZone: u.timeZone },
        meta,
      });
      return u;
    });
    return updated;
  }
}
