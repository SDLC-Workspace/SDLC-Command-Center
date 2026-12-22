import { PrismaClient } from '@prisma/client';
import { buildApp } from './app.js';
import { env } from './config/env.js';
import { runScheduledAlertEvaluation } from './modules/alerts/engine.js';

const prisma = new PrismaClient();
const app = await buildApp({ db: prisma });

// 15-minute in-process alert rules engine timer guarded by Postgres advisory lock (Step 7B Part 5).
// Lives strictly in server.ts so tests calling buildApp() never leave open handles.
const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;
const evalTimer = setInterval(() => {
  void runScheduledAlertEvaluation(prisma, (msg, err) => {
    app.log.error({ err }, msg);
  });
}, FIFTEEN_MINUTES_MS);
evalTimer.unref();

app.addHook('onClose', async () => {
  clearInterval(evalTimer);
  await prisma.$disconnect();
});

try {
  await app.listen({ port: env.PORT, host: '0.0.0.0' });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
