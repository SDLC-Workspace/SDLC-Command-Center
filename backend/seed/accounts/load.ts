import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PrismaClient } from '@prisma/client';
import { maskEmail } from './mask.js';
import { accountsFileSchema } from './schema.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const localFilePath = path.resolve(process.env.ACCOUNTS_FILE_PATH ?? path.join(__dirname, '..', 'accounts.local.json'));

if (!process.env.DATABASE_URL) {
  console.error('STOP: Missing DATABASE_URL in backend/.env.');
  process.exit(1);
}

if (!fs.existsSync(localFilePath)) {
  console.error(
    `STOP: Missing ${localFilePath}. Copy backend/seed/accounts.example.json to backend/seed/accounts.local.json and fill in real accounts (git-ignored).`
  );
  process.exit(1);
}

const rawJson = JSON.parse(fs.readFileSync(localFilePath, 'utf8')) as unknown;
const parsed = accountsFileSchema.safeParse(rawJson);
if (!parsed.success) {
  console.error('STOP: Invalid accounts file:', JSON.stringify(parsed.error.flatten(), null, 2));
  process.exit(1);
}

const entries = parsed.data;
const prisma = new PrismaClient();

try {
  // Validate every non-null personCode exists in public.people
  const neededCodes = [...new Set(entries.map((e) => e.personCode).filter((c): c is string => Boolean(c)))];
  const peopleRows =
    neededCodes.length > 0
      ? await prisma.person.findMany({
          where: { code: { in: neededCodes } },
          select: { id: true, code: true },
        })
      : [];
  const personIdByCode = new Map(peopleRows.filter((p) => p.code).map((p) => [p.code!, p.id]));
  const missingCodes = neededCodes.filter((c) => !personIdByCode.has(c));
  if (missingCodes.length > 0) {
    console.error(`STOP: Unknown personCode(s): ${missingCodes.join(', ')}`);
    process.exit(1);
  }

  let upserted = 0;
  const activeEmails = new Set<string>();
  for (const entry of entries) {
    const email = entry.email.toLowerCase();
    activeEmails.add(email);
    const personId = entry.personCode ? personIdByCode.get(entry.personCode)! : null;

    const existing = await prisma.accountAllowlist.findFirst({ where: { email } });
    if (existing) {
      await prisma.accountAllowlist.update({
        where: { id: existing.id },
        data: {
          personId,
          isPlatformAdmin: entry.platformAdmin,
          canSwitchPersona: entry.canSwitchPersona,
          note: entry.note || null,
          disabledAt: null,
        },
      });
    } else {
      await prisma.accountAllowlist.create({
        data: {
          email,
          personId,
          isPlatformAdmin: entry.platformAdmin,
          canSwitchPersona: entry.canSwitchPersona,
          note: entry.note || null,
          disabledAt: null,
        },
      });
    }
    upserted += 1;
    console.log(
      `  UPSERT ${maskEmail(email)} persona=${entry.personCode ?? 'NONE'} admin=${entry.platformAdmin} switch=${entry.canSwitchPersona}`
    );
  }

  // Disable (never delete) previously active rows no longer in accounts.local.json
  const currentlyActive = await prisma.accountAllowlist.findMany({
    where: { disabledAt: null },
    select: { id: true, email: true },
  });
  let disabled = 0;
  for (const row of currentlyActive) {
    if (!activeEmails.has(row.email.toLowerCase())) {
      await prisma.accountAllowlist.update({
        where: { id: row.id },
        data: { disabledAt: new Date() },
      });
      disabled += 1;
      console.log(`  DISABLE ${maskEmail(row.email)}`);
    }
  }

  console.log(`ACCOUNTS LOAD OK: upserted=${upserted} disabled=${disabled}`);
} finally {
  await prisma.$disconnect();
}
