import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { reconcileSeededData } from '../src/modules/seed/reconcile.js';

if (!process.env.DATABASE_URL) {
  console.error('STOP: Missing DATABASE_URL in backend/.env');
  process.exit(1);
}

const prisma = new PrismaClient();
try {
  const mode = process.argv.includes('--reset') ? 'reset' : 'seed';
  const result = await reconcileSeededData(prisma, { mode });
  console.log(JSON.stringify(result, null, 2));
  if (result.failed > 0) {
    process.exitCode = 1;
  }
} finally {
  await prisma.$disconnect();
}
