import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PrismaClient } from '@prisma/client';
import { loadSeedBundle } from '../src/seed/loader.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const bundlePath = path.resolve(process.env.SEED_BUNDLE_PATH ?? path.join(__dirname, 'bundle', 'seed-bundle.json'));
const parseReportPath = path.join(__dirname, 'bundle', 'parse-report.json');

if (!process.env.DATABASE_URL) {
  console.error('STOP: Missing DATABASE_URL in backend/.env. Add your Supabase Session pooler connection string (never paste in chat).');
  process.exit(1);
}

const prisma = new PrismaClient();
try {
  const result = await loadSeedBundle({
    prisma,
    bundlePath,
    parseReportPath,
    resetDemoData: process.argv.includes('--reset'),
  });
  console.log('SEED LOAD OK:', JSON.stringify({
    seedRunId: result.seedRunId,
    sha256: result.sha256,
    businessChecksum: result.businessChecksum,
    insertedCounts: result.insertedCounts,
    tableCounts: result.tableCounts,
  }, null, 2));
} finally {
  await prisma.$disconnect();
}
