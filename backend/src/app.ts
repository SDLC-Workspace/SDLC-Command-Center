import { randomUUID } from 'node:crypto';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import swagger from '@fastify/swagger';
import { PrismaClient } from '@prisma/client';
import Fastify, { type FastifyInstance, type FastifyRequest } from 'fastify';
import { jsonSchemaTransform, serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import { env } from './config/env.js';
import { AppError, buildErrorEnvelope } from './lib/errors.js';
import { registerMeRoutes, type MeRouteDb } from './modules/identity/me.routes.js';
import { createSupabaseAdminAuth, type AdminAuthProvider } from './modules/invitations/adminAuth.js';
import { registerInvitationRoutes } from './modules/invitations/routes.js';
import { InvitationsService } from './modules/invitations/service.js';
import { registerFilesRoutes } from './modules/files/routes.js';
import { FilesService } from './modules/files/service.js';
import { createSupabaseStorageAdapter, type StorageProvider } from './modules/files/storage.js';
import { registerMembersRoutes } from './modules/members/routes.js';
import { MembersService } from './modules/members/service.js';
import { registerOrgStructureRoutes } from './modules/org-structure/routes.js';
import { OrgStructureService } from './modules/org-structure/service.js';
import { registerPhaseCrudRoutes } from './modules/phase-crud/routes.js';
import { PhaseCrudService } from './modules/phase-crud/service.js';
import {
  createRealtimeBroadcaster,
  noopBroadcaster,
  type RealtimeBroadcaster,
} from './modules/realtime/broadcaster.js';
import { registerRealtimeRouteHooks } from './modules/realtime/routeNotifier.js';
import { registerTemplatesRoutes } from './modules/templates/routes.js';
import { TemplatesService } from './modules/templates/service.js';
import { register7cRoutes } from './modules/notifications-activity/routes7c.js';
import {
  AuditService,
  NotificationsService,
  ProfileService,
  SearchService,
} from './modules/notifications-activity/service7c.js';
import { registerReadsRoutes } from './modules/reads/reads.routes.js';
import { ReadsRepository } from './modules/reads/repository.js';
import { ResetDemoService } from './modules/writes/reset.service.js';
import { WritesService } from './modules/writes/service.js';
import { Writes7bService } from './modules/writes/service7b.js';
import { registerWritesRoutes } from './modules/writes/writes.routes.js';
import {
  createAllowlistCache,
  createJwtVerifier,
  extractBearerToken,
  resolveIdentity,
  type AllowlistCache,
  type EffectiveIdentity,
  type IdentityDbClient,
  type JwtVerifierFn,
  type RealIdentity,
} from './plugins/auth.js';

export interface BuildAppDeps {
  db?: (IdentityDbClient & MeRouteDb) | PrismaClient;
  verifyJwt?: JwtVerifierFn;
  allowlistCache?: AllowlistCache;
  frontendOrigins?: string[];
  getDemoDate?: () => Promise<string>;
  rateLimitMax?: number;
  writeRateLimitMax?: number;
  uploadRateLimitMax?: number;
  inviteLookupRateLimitMax?: number;
  inviteAcceptRateLimitMax?: number;
  adminAuth?: AdminAuthProvider;
  storage?: StorageProvider;
  broadcaster?: RealtimeBroadcaster;
  logger?: boolean;
  /** Test-only identity injector; strictly forbidden when NODE_ENV === 'production'. */
  testIdentityResolver?: (req: FastifyRequest) => Promise<{ realIdentity: RealIdentity; effectiveIdentity: EffectiveIdentity } | null>;
}

export async function buildApp(deps: BuildAppDeps = {}): Promise<FastifyInstance> {
  if (deps.testIdentityResolver && process.env.NODE_ENV === 'production') {
    throw new Error('SECURITY VIOLATION: testIdentityResolver cannot be enabled when NODE_ENV=production.');
  }

  const ownsPrisma = !deps.db;
  const prisma = (deps.db ?? new PrismaClient()) as PrismaClient;
  const origins = deps.frontendOrigins ?? env.frontendOrigins;
  const allowlistCache = deps.allowlistCache ?? createAllowlistCache(30_000);
  const rateLimitMax = deps.rateLimitMax ?? 30;
  const repo = new ReadsRepository(prisma);
  const broadcaster =
    deps.broadcaster ??
    (process.env.NODE_ENV === 'test'
      ? noopBroadcaster
      : createRealtimeBroadcaster(prisma, {
          supabaseUrl: env.SUPABASE_URL,
          serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY,
        }));
  const writes = new WritesService(prisma);
  const writes7b = new Writes7bService(prisma);
  const reset = new ResetDemoService(prisma, broadcaster);
  const notifications = new NotificationsService(prisma);
  const search = new SearchService(prisma);
  const audit = new AuditService(prisma);
  const profile = new ProfileService(prisma);
  const adminAuth = deps.adminAuth ?? createSupabaseAdminAuth({
    supabaseUrl: env.SUPABASE_URL,
    serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY,
  });
  const invitations = new InvitationsService(prisma, adminAuth, allowlistCache, origins);
  const org = new OrgStructureService(prisma);
  const phaseCrud = new PhaseCrudService(prisma);
  const templates = new TemplatesService(prisma);
  const members = new MembersService(prisma);
  const storage = deps.storage ?? createSupabaseStorageAdapter({
    supabaseUrl: env.SUPABASE_URL,
    serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY,
    bucket: env.SUPABASE_STORAGE_BUCKET,
  });
  const files = new FilesService(prisma, storage);

  const verifyJwt =
    deps.verifyJwt ??
    createJwtVerifier({
      jwksUrl: env.supabaseJwksUrl,
      issuer: env.supabaseJwtIssuer,
      audience: 'authenticated',
    });

  const getDemoDate =
    deps.getDemoDate ??
    (async () => {
      const rawClient = prisma as unknown as { $queryRaw?: PrismaClient['$queryRaw'] };
      if (typeof rawClient.$queryRaw === 'function') {
        try {
          const rows = await rawClient.$queryRaw<Array<{ demo_date: string }>>`
            SELECT public.app_demo_date()::text AS demo_date
          `;
          if (rows[0]?.demo_date) return rows[0].demo_date;
        } catch {
          // Fall back to configured default if DB helper unavailable
        }
      }
      return env.DEFAULT_DEMO_DATE;
    });

  const app = Fastify({
    trustProxy: true,
    bodyLimit: 1_048_576,
    logger:
      deps.logger === false
        ? false
        : {
            level: env.NODE_ENV === 'production' ? 'info' : 'info',
            redact: {
              paths: ['req.headers.authorization', 'req.headers.cookie', '*.email', '*.token', '*.password'],
              censor: '[REDACTED]',
            },
          },
    genReqId: (req) => {
      const incoming = req.headers['x-request-id'];
      if (typeof incoming === 'string' && /^[a-zA-Z0-9_-]{4,80}$/.test(incoming)) {
        return incoming;
      }
      return randomUUID();
    },
  });

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(swagger, {
    openapi: {
      openapi: '3.1.0',
      info: {
        title: 'SDLC Command Center API',
        version: '0.5.0',
        description: 'Authenticated, RBAC-scoped read APIs for the SDLC Command Center (Step 5B).',
      },
      components: {
        securitySchemes: {
          bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
        },
      },
    },
    transform: jsonSchemaTransform,
  });

  app.addHook('onSend', async (req, reply, payload) => {
    reply.header('x-request-id', req.id);
    return payload;
  });

  await app.register(helmet, { contentSecurityPolicy: false });

  await app.register(cors, {
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (origins.includes(origin)) return cb(null, true);
      return cb(new AppError(403, 'cors_denied', 'Origin not allowed.'), false);
    },
    credentials: false,
    allowedHeaders: ['Authorization', 'Content-Type', 'X-Request-Id'],
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  });

  await app.register(rateLimit, {
    global: false,
    errorResponseBuilder: (_req, context) =>
      new AppError(429, 'rate_limited', `Too many requests. Try again in ${context.after}.`),
  });

  app.setErrorHandler((err, req, reply) => {
    if (err instanceof AppError) {
      req.log.warn({ code: err.code, statusCode: err.statusCode }, 'Handled app error');
      return reply.status(err.statusCode).send(buildErrorEnvelope(err.code, err.message, String(req.id), err.details));
    }

    const statusCode =
      typeof err === 'object' && err !== null && 'statusCode' in err && typeof err.statusCode === 'number'
        ? err.statusCode
        : 500;

    if (statusCode === 429) {
      return reply
        .status(429)
        .send(buildErrorEnvelope('rate_limited', 'Too many requests. Please slow down.', String(req.id)));
    }

    if (statusCode === 400) {
      return reply
        .status(400)
        .send(buildErrorEnvelope('validation_error', err instanceof Error ? err.message : 'Validation failed', String(req.id)));
    }

    if (statusCode >= 500) {
      req.log.error({ code: 'internal_error', statusCode }, 'Unhandled server error');
      return reply
        .status(500)
        .send(buildErrorEnvelope('internal_error', 'Internal server error', String(req.id)));
    }

    return reply
      .status(statusCode)
      .send(buildErrorEnvelope('request_error', err instanceof Error ? err.message : 'Request failed', String(req.id)));
  });

  app.get('/api/v1/health', async () => {
    return {
      status: 'ok',
      service: 'sdlc-command-center-backend',
      demoDate: env.DEFAULT_DEMO_DATE,
      timestamp: new Date().toISOString(),
    };
  });

  app.get('/api/v1/health/db', async (_req, reply) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return {
        status: 'ok',
        db: 'connected',
        timestamp: new Date().toISOString(),
      };
    } catch {
      return reply.status(503).send({
        status: 'error',
        db: 'unreachable',
        timestamp: new Date().toISOString(),
      });
    }
  });

  const authenticate = async (req: FastifyRequest) => {
    if (deps.testIdentityResolver && process.env.NODE_ENV !== 'production') {
      const injected = await deps.testIdentityResolver(req);
      if (injected) {
        req.realIdentity = injected.realIdentity;
        req.effectiveIdentity = injected.effectiveIdentity;
        return;
      }
    }
    const token = extractBearerToken(req);
    const payload = await verifyJwt(token);
    const { realIdentity, effectiveIdentity } = await resolveIdentity({
      prisma: prisma as unknown as IdentityDbClient,
      payload,
      cache: allowlistCache,
      logWarn: (msg) => req.log.warn(msg),
      onNoAllowlist: ({ userId, email }) =>
        invitations.tryAutoAcceptForVerifiedUser({
          userId,
          email,
          requestId: String(req.id),
          ip: req.ip ?? null,
          userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : null,
        }),
    });
    req.realIdentity = realIdentity;
    req.effectiveIdentity = effectiveIdentity;
  };

  await registerMeRoutes(app, {
    db: prisma as unknown as MeRouteDb,
    authenticate,
    getDemoDate,
    rateLimitMax,
  });

  await registerReadsRoutes(app, {
    repo,
    authenticate,
  });

  await registerWritesRoutes(app, {
    writes,
    writes7b,
    reset,
    authenticate,
    writeRateLimitMax: deps.writeRateLimitMax,
  });

  await register7cRoutes(app, {
    notifications,
    search,
    audit,
    profile,
    authenticate,
  });

  await registerInvitationRoutes(app, {
    invitations,
    authenticate,
    writeRateLimitMax: deps.writeRateLimitMax,
    lookupRateLimitMax: deps.inviteLookupRateLimitMax,
    acceptRateLimitMax: deps.inviteAcceptRateLimitMax,
  });

  await registerOrgStructureRoutes(app, {
    org,
    authenticate,
    writeRateLimitMax: deps.writeRateLimitMax,
  });

  await registerPhaseCrudRoutes(app, {
    phaseCrud,
    authenticate,
    writeRateLimitMax: deps.writeRateLimitMax,
  });

  await registerFilesRoutes(app, {
    files,
    authenticate,
    uploadRateLimitMax: deps.uploadRateLimitMax,
    writeRateLimitMax: deps.writeRateLimitMax,
  });

  await registerTemplatesRoutes(app, {
    templates,
    authenticate,
    writeRateLimitMax: deps.writeRateLimitMax,
  });

  await registerMembersRoutes(app, {
    members,
    authenticate,
    writeRateLimitMax: deps.writeRateLimitMax,
  });

  registerRealtimeRouteHooks(app, prisma, broadcaster);

  app.setNotFoundHandler((req, reply) => {
    return reply
      .status(404)
      .send(buildErrorEnvelope('not_found', `Route ${req.method} ${req.url} not found`, String(req.id)));
  });

  if (ownsPrisma && typeof prisma.$disconnect === 'function') {
    app.addHook('onClose', async () => {
      await prisma.$disconnect();
    });
  }

  return app;
}
