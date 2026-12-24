import type { PrismaClient } from '@prisma/client';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { RealtimeBroadcaster, RealtimeEmitInput } from './broadcaster.js';

const MUTATING_METHODS = new Set(['POST', 'PATCH', 'PUT', 'DELETE']);
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface SignalMeta {
  id?: string | null;
  projectId?: string | null;
  moduleId?: string | null;
  visibility?: 'internal' | 'shared' | null;
  sharedWithClient?: boolean | null;
  skipped?: boolean;
}

const signalMetaByReq = new WeakMap<FastifyRequest, SignalMeta>();

function extractSignalMeta(payload: unknown): SignalMeta {
  if (typeof payload !== 'string' || payload.length === 0 || payload[0] !== '{') {
    return {};
  }
  try {
    const parsed = JSON.parse(payload) as Record<string, unknown>;
    const vis = parsed.visibility;
    return {
      id: typeof parsed.id === 'string' ? parsed.id : null,
      projectId: typeof parsed.projectId === 'string' ? parsed.projectId : null,
      moduleId: typeof parsed.moduleId === 'string' ? parsed.moduleId : null,
      visibility: vis === 'shared' || vis === 'internal' ? vis : null,
      sharedWithClient: typeof parsed.sharedWithClient === 'boolean' ? parsed.sharedWithClient : null,
      skipped: parsed.skipped === true,
    };
  } catch {
    return {};
  }
}

async function resolveProjectUuid(prisma: PrismaClient, idOrCode: string | null | undefined): Promise<string | null> {
  if (!idOrCode) return null;
  if (UUID_RE.test(idOrCode)) return idOrCode;
  const p = await prisma.project.findFirst({ where: { code: idOrCode }, select: { id: true } });
  return p?.id ?? null;
}

/**
 * Resolves the exact fail-closed Realtime signal for any committed mutating route.
 * Defaults to visibility='internal' whenever client visibility is unknown or ambiguous.
 */
async function resolveSignalForRoute(
  prisma: PrismaClient,
  route: string,
  params: Record<string, string | undefined>,
  meta: SignalMeta
): Promise<RealtimeEmitInput | null> {
  if (meta.skipped) return null;

  // Never broadcast for auth/persona/profile/public token routes
  if (
    route.startsWith('/api/v1/me') ||
    route.startsWith('/api/v1/invitations/lookup') ||
    route.startsWith('/api/v1/invitations/accept') ||
    route === '/api/v1/uploads/sign' ||
    route === '/api/v1/admin/reset-demo'
  ) {
    return null;
  }

  // Clients CRUD (Platform Admin only)
  if (route === '/api/v1/clients' || route === '/api/v1/clients/:id') {
    return {
      type: 'client.updated',
      projectId: null,
      targetType: 'client',
      targetId: meta.id ?? params.id ?? null,
      visibility: 'internal',
      adminOnly: true,
    };
  }

  // Projects CRUD
  if (route === '/api/v1/clients/:id/projects' || route === '/api/v1/projects/:id') {
    const projectId = await resolveProjectUuid(prisma, meta.id ?? params.id);
    if (!projectId) return null;
    return {
      type: 'project.updated',
      projectId,
      targetType: 'project',
      targetId: projectId,
      visibility: 'shared',
    };
  }

  // Structure (categories, modules, reorder, dependencies)
  if (route === '/api/v1/projects/:id/categories' || route === '/api/v1/categories/:id') {
    const projectId = await resolveProjectUuid(prisma, meta.projectId ?? params.id);
    if (!projectId) return null;
    return {
      type: 'structure.updated',
      projectId,
      targetType: 'category',
      targetId: meta.id ?? params.id ?? null,
      visibility: 'shared',
    };
  }
  if (route === '/api/v1/projects/:id/modules' || route === '/api/v1/modules/:id') {
    const modId = meta.id ?? params.id ?? null;
    const projectId = await resolveProjectUuid(prisma, meta.projectId ?? (route.includes('/projects/') ? params.id : null));
    if (!projectId) return null;
    return {
      type: 'structure.updated',
      projectId,
      moduleId: modId && UUID_RE.test(modId) ? modId : null,
      targetType: 'module',
      targetId: modId,
      visibility: 'shared',
    };
  }
  if (route === '/api/v1/projects/:id/structure/order') {
    const projectId = await resolveProjectUuid(prisma, meta.projectId ?? params.id);
    if (!projectId) return null;
    return {
      type: 'structure.updated',
      projectId,
      targetType: 'project',
      targetId: projectId,
      visibility: 'shared',
    };
  }
  if (route === '/api/v1/modules/:id/dependencies') {
    const modId = params.id;
    const mod = modId && UUID_RE.test(modId)
      ? await prisma.module.findUnique({ where: { id: modId }, select: { id: true, projectId: true } })
      : null;
    if (!mod) return null;
    return {
      type: 'structure.updated',
      projectId: mod.projectId,
      moduleId: mod.id,
      targetType: 'module',
      targetId: mod.id,
      visibility: 'internal',
    };
  }

  // Tasks (always internal-only)
  if (route === '/api/v1/tasks/:id/status' || route === '/api/v1/tasks/:id' || route === '/api/v1/phases/:id/tasks') {
    const taskId = meta.id ?? (route.includes('/tasks/') ? params.id : null);
    if (taskId && UUID_RE.test(taskId)) {
      const task = await prisma.task.findUnique({ where: { id: taskId }, select: { id: true, projectId: true, moduleId: true } });
      if (!task) return null;
      return {
        type: 'task.updated',
        projectId: task.projectId,
        moduleId: task.moduleId,
        targetType: 'task',
        targetId: task.id,
        visibility: 'internal',
      };
    }
    return null;
  }

  // Exit criteria (visible to clients on allowed modules)
  if (
    route === '/api/v1/criteria/:id/toggle' ||
    route === '/api/v1/criteria/:id' ||
    route === '/api/v1/phases/:id/criteria' ||
    route === '/api/v1/phases/:id/criteria/order'
  ) {
    if (route.includes('/phases/') && params.id && UUID_RE.test(params.id)) {
      const ph = await prisma.phaseInstance.findUnique({ where: { id: params.id }, select: { id: true, projectId: true, moduleId: true } });
      if (!ph) return null;
      return {
        type: 'criterion.updated',
        projectId: ph.projectId,
        moduleId: ph.moduleId,
        targetType: 'phase_instance',
        targetId: ph.id,
        visibility: 'shared',
      };
    }
    const critId = meta.id ?? params.id;
    if (critId && UUID_RE.test(critId)) {
      const cr = await prisma.exitCriterion.findUnique({
        where: { id: critId },
        select: { id: true, projectId: true, phaseInstance: { select: { moduleId: true } } },
      });
      if (!cr) return null;
      return {
        type: 'criterion.updated',
        projectId: cr.projectId,
        moduleId: cr.phaseInstance.moduleId,
        targetType: 'exit_criterion',
        targetId: cr.id,
        visibility: 'shared',
      };
    }
    return null;
  }

  // Phases transition
  if (route === '/api/v1/phases/:id/transition' && params.id) {
    const ph = await prisma.phaseInstance.findFirst({
      where: UUID_RE.test(params.id) ? { id: params.id } : { code: params.id },
      select: { id: true, projectId: true, moduleId: true },
    });
    if (!ph) return null;
    return {
      type: 'phase.updated',
      projectId: ph.projectId,
      moduleId: ph.moduleId,
      targetType: 'phase_instance',
      targetId: ph.id,
      visibility: 'shared',
    };
  }

  // Approvals
  if (route === '/api/v1/phases/:id/approvals' && params.id) {
    const ph = await prisma.phaseInstance.findFirst({
      where: UUID_RE.test(params.id) ? { id: params.id } : { code: params.id },
      select: { id: true, projectId: true, moduleId: true },
    });
    if (!ph) return null;
    return {
      type: 'approval.updated',
      projectId: ph.projectId,
      moduleId: ph.moduleId,
      targetType: 'approval_request',
      targetId: meta.id ?? ph.id,
      visibility: 'shared',
    };
  }
  if ((route === '/api/v1/approvals/:id/decision' || route === '/api/v1/approvals/:id/withdraw') && params.id) {
    const ap = await prisma.approvalRequest.findFirst({
      where: UUID_RE.test(params.id) ? { id: params.id } : { code: params.id },
      select: { id: true, projectId: true, visibility: true, phaseInstance: { select: { moduleId: true } } },
    });
    if (!ap) return null;
    return {
      type: 'approval.updated',
      projectId: ap.projectId,
      moduleId: ap.phaseInstance.moduleId,
      targetType: 'approval_request',
      targetId: ap.id,
      visibility: ap.visibility === 'shared' ? 'shared' : 'internal',
    };
  }

  // Comments (STRICTLY respect visibility so internal comments never signal client personas!)
  if (
    route === '/api/v1/phases/:id/comments' ||
    route === '/api/v1/artifacts/:id/comments' ||
    route === '/api/v1/alerts/:id/comments' ||
    route === '/api/v1/comments/:id' ||
    route === '/api/v1/comments/:id/resolve' ||
    route === '/api/v1/comments/:id/unresolve'
  ) {
    const commentId = meta.id ?? (route.includes('/comments/') ? params.id : null);
    if (!commentId || !UUID_RE.test(commentId)) return null;
    const c = await prisma.comment.findUnique({
      where: { id: commentId },
      select: { id: true, projectId: true, targetType: true, targetId: true, visibility: true },
    });
    if (!c) return null;
    let moduleId: string | null = null;
    if (c.targetType === 'phase_instance') {
      const ph = await prisma.phaseInstance.findUnique({ where: { id: c.targetId }, select: { moduleId: true } });
      moduleId = ph?.moduleId ?? null;
    } else if (c.targetType === 'artifact') {
      const art = await prisma.artifact.findUnique({ where: { id: c.targetId }, select: { moduleId: true } });
      moduleId = art?.moduleId ?? null;
    } else if (c.targetType === 'alert') {
      const al = await prisma.alert.findUnique({ where: { id: c.targetId }, select: { moduleId: true } });
      moduleId = al?.moduleId ?? null;
    }
    return {
      type: 'comment.updated',
      projectId: c.projectId,
      moduleId,
      targetType: 'comment',
      targetId: c.id,
      visibility: c.visibility === 'shared' ? 'shared' : 'internal',
    };
  }

  // Alerts (STRICTLY respect sharedWithClient; internal alert actions never signal clients!)
  if (route.startsWith('/api/v1/alerts/:id/')) {
    const alertId = params.id;
    if (!alertId) return null;
    const al = await prisma.alert.findFirst({
      where: UUID_RE.test(alertId) ? { id: alertId } : { code: alertId },
      select: { id: true, projectId: true, moduleId: true, sharedWithClient: true },
    });
    if (!al) return null;
    const isShareToggle = route.endsWith('/share') || route.endsWith('/unshare');
    return {
      type: 'alert.updated',
      projectId: al.projectId,
      moduleId: al.moduleId,
      targetType: 'alert',
      targetId: al.id,
      visibility: !isShareToggle && al.sharedWithClient ? 'shared' : 'internal',
    };
  }
  if (route === '/api/v1/projects/:id/alerts/evaluate') {
    const projectId = await resolveProjectUuid(prisma, params.id);
    if (!projectId) return null;
    return {
      type: 'alert.updated',
      projectId,
      targetType: 'project',
      targetId: projectId,
      visibility: 'internal',
    };
  }

  // Artifacts, requirements, uploads, versions, Figma links
  if (
    route === '/api/v1/artifacts/:id/versions' ||
    route === '/api/v1/artifacts/:id/versions/:versionNo/restore' ||
    route === '/api/v1/artifacts/:id' ||
    route === '/api/v1/phases/:id/requirements' ||
    route === '/api/v1/phases/:id/links/figma' ||
    route === '/api/v1/uploads/complete'
  ) {
    const artId =
      route === '/api/v1/uploads/complete' || route.includes('/phases/')
        ? meta.id
        : (params.id ?? meta.id);
    if (artId && UUID_RE.test(artId)) {
      const art = await prisma.artifact.findUnique({
        where: { id: artId },
        select: { id: true, projectId: true, moduleId: true, visibility: true },
      });
      if (!art) return null;
      return {
        type: 'artifact.updated',
        projectId: art.projectId,
        moduleId: art.moduleId,
        targetType: 'artifact',
        targetId: art.id,
        visibility: art.visibility === 'shared' ? 'shared' : 'internal',
      };
    }
    return null;
  }

  // Milestones
  if (route === '/api/v1/projects/:id/milestones' || route === '/api/v1/milestones/:id') {
    const msId = meta.id ?? (route.includes('/milestones/') ? params.id : null);
    if (msId && UUID_RE.test(msId)) {
      const ms = await prisma.milestone.findUnique({
        where: { id: msId },
        select: { id: true, projectId: true, visibility: true, phaseInstance: { select: { moduleId: true } } },
      });
      if (!ms) return null;
      return {
        type: 'milestone.updated',
        projectId: ms.projectId,
        moduleId: ms.phaseInstance?.moduleId ?? null,
        targetType: 'milestone',
        targetId: ms.id,
        visibility: ms.visibility === 'shared' ? 'shared' : 'internal',
      };
    }
    return null;
  }

  // Environments (internal-only)
  if (route === '/api/v1/phases/:id/environments' || route === '/api/v1/environments/:id') {
    const projectId = await resolveProjectUuid(prisma, meta.projectId);
    if (!projectId) return null;
    return {
      type: 'environment.updated',
      projectId,
      targetType: 'environment',
      targetId: meta.id ?? params.id ?? null,
      visibility: 'internal',
    };
  }

  // Invitations & member management (team-only)
  if (
    route.includes('/invitations') ||
    route === '/api/v1/projects/:id/members/:memberId' ||
    route === '/api/v1/projects/:id/members/:memberId/reactivate'
  ) {
    const projectId = await resolveProjectUuid(prisma, meta.projectId ?? params.id);
    return {
      type: 'member.updated',
      projectId,
      targetType: route.includes('/invitations') ? 'invitation' : 'project_member',
      targetId: meta.id ?? params.memberId ?? params.id ?? null,
      visibility: 'internal',
      teamOnly: true,
    };
  }

  // Templates (S26, team-only)
  if (route.includes('/templates') || route.endsWith('/save-as-template')) {
    const projectId = await resolveProjectUuid(
      prisma,
      meta.projectId ?? (route.endsWith('/save-as-template') ? params.id : null)
    );
    return {
      type: 'template.updated',
      projectId,
      targetType: 'template',
      targetId: meta.id ?? params.id ?? null,
      visibility: 'internal',
      teamOnly: true,
    };
  }

  return null;
}

/**
 * Registers Fastify hooks that emit fail-closed, signal-only Realtime broadcasts after commit.
 * Captures only non-sensitive metadata (`id`, `projectId`, `moduleId`, `visibility`, `skipped`)
 * from 2xx responses and executes broadcast asynchronously so write latency is unaffected.
 */
export function registerRealtimeRouteHooks(
  app: FastifyInstance,
  prisma: PrismaClient,
  broadcaster: RealtimeBroadcaster
): void {
  if (!broadcaster.isAvailable()) return;

  app.addHook('onSend', async (req, reply, payload) => {
    if (MUTATING_METHODS.has(req.method) && reply.statusCode >= 200 && reply.statusCode < 300) {
      signalMetaByReq.set(req, extractSignalMeta(payload));
    }
    return payload;
  });

  app.addHook('onResponse', async (req, reply) => {
    if (!MUTATING_METHODS.has(req.method) || reply.statusCode < 200 || reply.statusCode >= 300) return;
    const route = req.routeOptions?.url;
    if (!route) return;
    const meta = signalMetaByReq.get(req) ?? {};
    const params = (req.params ?? {}) as Record<string, string | undefined>;
    void resolveSignalForRoute(prisma, route, params, meta)
      .then((signal) => {
        if (!signal) return;
        broadcaster.publishAfterCommit(signal, {
          logWarn: (msg) => req.log.warn(msg),
        });
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : 'signal lookup failed';
        req.log.warn(`Realtime signal resolution skipped (${route}): ${msg}`);
      });
  });
}
