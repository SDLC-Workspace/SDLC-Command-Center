import { randomUUID } from 'node:crypto';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import { env } from './config/env.js';

const app = Fastify({
  logger: env.NODE_ENV === 'production' ? true : { level: 'info' },
  genReqId: (req) => (req.headers['x-request-id'] as string | undefined) ?? randomUUID(),
});

await app.register(cors, {
  origin: env.CORS_ORIGIN.split(',').map((o) => o.trim()),
  credentials: false,
});

// Standard error envelope per ARCHITECTURE.md §26.1
app.setErrorHandler((err, req, reply) => {
  const statusCode =
    typeof err === 'object' && err !== null && 'statusCode' in err && typeof err.statusCode === 'number'
      ? err.statusCode
      : 500;
  const message =
    statusCode >= 500
      ? 'Internal server error'
      : err instanceof Error
        ? err.message
        : 'Request failed';
  req.log.error({ err }, 'Request error');
  reply.status(statusCode).send({
    error: {
      code: statusCode >= 500 ? 'INTERNAL_ERROR' : 'REQUEST_ERROR',
      message,
      requestId: req.id,
    },
  });
});

app.get('/api/v1/health', async () => {
  return {
    status: 'ok',
    service: 'sdlc-command-center-backend',
    demoDate: env.DEFAULT_DEMO_DATE,
    timestamp: new Date().toISOString(),
  };
});

app.setNotFoundHandler((req, reply) => {
  reply.status(404).send({
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.url} not found`,
      requestId: req.id,
    },
  });
});

try {
  await app.listen({ port: env.PORT, host: '0.0.0.0' });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
