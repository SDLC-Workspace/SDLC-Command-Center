import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity, RealIdentity } from '../../plugins/auth.js';

export interface MeRouteDb {
  projectMember: {
    findMany: (args: {
      where: { personId: string; status: string };
      include: { project: { select: { id: true; code: true; name: true; client: { select: { name: true } } } } };
      orderBy: { project: { code: 'asc' } };
    }) => Promise<
      Array<{
        role: string;
        moduleRestricted: boolean;
        project: { id: string; code: string; name: string; client: { name: string } };
      }>
    >;
  };
  person: {
    findMany: (args: {
      where: { deletedAt: null };
      orderBy: { code: 'asc' };
      include: { memberships: { where: { status: string }; select: { role: true; project: { select: { code: true } } } } };
    }) => Promise<
      Array<{
        id: string;
        code: string | null;
        displayName: string;
        organisationName: string | null;
        jobTitle: string | null;
        platformSide: string;
        defaultRoleLabel: string | null;
        memberships: Array<{ role: string; project: { code: string } }>;
      }>
    >;
    findFirst: (args: {
      where: { code: string; deletedAt: null };
      select: {
        id: true;
        code: true;
        displayName: true;
        organisationName: true;
        jobTitle: true;
        platformSide: true;
        defaultRoleLabel: true;
      };
    }) => Promise<{
      id: string;
      code: string | null;
      displayName: string;
      organisationName: string | null;
      jobTitle: string | null;
      platformSide: string;
      defaultRoleLabel: string | null;
    } | null>;
  };
  user: {
    findUnique: (args: {
      where: { id: string };
      select: { activePersonaId: true; activePersona: { select: { code: true; displayName: true } } };
    }) => Promise<{ activePersonaId: string | null; activePersona: { code: string | null; displayName: string } | null } | null>;
    update: (args: { where: { id: string }; data: { activePersonaId: string | null } }) => Promise<unknown>;
  };
  auditLog: {
    create: (args: {
      data: {
        projectId: null;
        actorUserId: string;
        actingPersonId: string | null;
        action: string;
        entityType: string;
        entityId: string;
        before: Record<string, unknown>;
        after: Record<string, unknown>;
        requestId: string;
        ip?: string | null;
        userAgent?: string | null;
      };
    }) => Promise<unknown>;
  };
}

const switchPersonaBodySchema = z.object({
  personCode: z.string().trim().min(1).nullable(),
});

async function buildMePayload(
  db: MeRouteDb,
  real: RealIdentity,
  effective: EffectiveIdentity,
  demoDate: string
) {
  const memberships = effective.persona
    ? await db.projectMember.findMany({
        where: { personId: effective.persona.id, status: 'active' },
        include: {
          project: { select: { id: true, code: true, name: true, client: { select: { name: true } } } },
        },
        orderBy: { project: { code: 'asc' } },
      })
    : [];

  return {
    user: {
      id: real.userId,
      email: real.email,
      displayName: real.displayName,
      timeZone: real.timeZone ?? 'UTC',
    },
    persona: effective.persona
      ? {
          code: effective.persona.code,
          name: effective.persona.displayName,
          organisation: effective.persona.organisationName,
          jobTitle: effective.persona.jobTitle,
          side: effective.persona.platformSide,
          roleLabel: effective.persona.defaultRoleLabel,
        }
      : null,
    memberships: memberships.map((m) => ({
      projectId: m.project.id,
      projectCode: m.project.code,
      projectName: m.project.name,
      clientName: m.project.client.name,
      role: m.role,
      moduleRestricted: m.moduleRestricted,
    })),
    isPlatformAdmin: real.isPlatformAdmin,
    canSwitchPersona: real.canSwitchPersona,
    actingAs: effective.actingAs,
    uiMode: effective.uiMode,
    demoDate,
  };
}

export async function registerMeRoutes(
  app: FastifyInstance,
  deps: {
    db: MeRouteDb;
    authenticate: (req: import('fastify').FastifyRequest) => Promise<void>;
    getDemoDate: () => Promise<string>;
    rateLimitMax: number;
  }
) {
  const meRateLimit = { rateLimit: { max: deps.rateLimitMax, timeWindow: '1 minute' } };

  app.get('/api/v1/me', { config: meRateLimit }, async (req) => {
    await deps.authenticate(req);
    const demoDate = await deps.getDemoDate();
    return buildMePayload(deps.db, req.realIdentity!, req.effectiveIdentity!, demoDate);
  });

  app.get('/api/v1/me/personas', { config: meRateLimit }, async (req) => {
    await deps.authenticate(req);
    if (!req.realIdentity!.canSwitchPersona) {
      throw new AppError(403, 'persona_forbidden', 'Persona switching is not permitted for this account.');
    }
    const people = await deps.db.person.findMany({
      where: { deletedAt: null },
      orderBy: { code: 'asc' },
      include: {
        memberships: {
          where: { status: 'active' },
          select: { role: true, project: { select: { code: true } } },
        },
      },
    });
    return {
      personas: people.map((p) => ({
        code: p.code,
        name: p.displayName,
        organisation: p.organisationName,
        jobTitle: p.jobTitle,
        side: p.platformSide,
        roleLabel: p.defaultRoleLabel,
        projectRole: p.memberships[0]?.role ?? null,
        projectCode: p.memberships[0]?.project.code ?? null,
      })),
    };
  });

  app.post('/api/v1/me/persona', { config: meRateLimit }, async (req) => {
    await deps.authenticate(req);
    const real = req.realIdentity!;
    if (!real.canSwitchPersona) {
      throw new AppError(403, 'persona_forbidden', 'Persona switching is not permitted for this account.');
    }

    const parsed = switchPersonaBodySchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(400, 'validation_error', 'Invalid request body.', parsed.error.flatten().fieldErrors);
    }

    const prevUser = await deps.db.user.findUnique({
      where: { id: real.userId },
      select: { activePersonaId: true, activePersona: { select: { code: true, displayName: true } } },
    });

    let nextPersona: {
      id: string;
      code: string | null;
      displayName: string;
      organisationName: string | null;
      jobTitle: string | null;
      platformSide: 'vendor' | 'client';
      defaultRoleLabel: string | null;
    } | null = null;

    if (parsed.data.personCode !== null) {
      const found = await deps.db.person.findFirst({
        where: { code: parsed.data.personCode, deletedAt: null },
        select: {
          id: true,
          code: true,
          displayName: true,
          organisationName: true,
          jobTitle: true,
          platformSide: true,
          defaultRoleLabel: true,
        },
      });
      if (!found) {
        throw new AppError(400, 'validation_error', 'Unknown person code.', { personCode: parsed.data.personCode });
      }
      nextPersona = {
        ...found,
        platformSide: found.platformSide === 'client' ? 'client' : 'vendor',
      };
    }

    await deps.db.user.update({
      where: { id: real.userId },
      data: { activePersonaId: nextPersona ? nextPersona.id : null },
    });

    await deps.db.auditLog.create({
      data: {
        projectId: null,
        actorUserId: real.userId,
        actingPersonId: nextPersona ? nextPersona.id : null,
        action: nextPersona ? 'persona.switch' : 'persona.clear',
        entityType: 'user',
        entityId: real.userId,
        before: {
          activePersonaCode: prevUser?.activePersona?.code ?? null,
          activePersonaName: prevUser?.activePersona?.displayName ?? null,
        },
        after: {
          activePersonaCode: nextPersona?.code ?? null,
          activePersonaName: nextPersona?.displayName ?? null,
        },
        requestId: String(req.id),
        ip: req.ip ?? null,
        userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : null,
      },
    });

    const newEffective: EffectiveIdentity = nextPersona
      ? {
          userId: real.userId,
          persona: nextPersona,
          isPlatformAdmin: real.isPlatformAdmin,
          actingAs: true,
          uiMode: nextPersona.platformSide === 'client' ? 'client' : 'team',
        }
      : {
          userId: real.userId,
          persona: real.isPlatformAdmin ? null : real.allowlistPerson,
          isPlatformAdmin: real.isPlatformAdmin,
          actingAs: false,
          uiMode: real.isPlatformAdmin
            ? 'team'
            : real.allowlistPerson?.platformSide === 'client'
              ? 'client'
              : 'team',
        };

    const demoDate = await deps.getDemoDate();
    return buildMePayload(deps.db, real, newEffective, demoDate);
  });
}
