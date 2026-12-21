import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { createClient } from '@supabase/supabase-js';
import { maskEmail } from './mask.js';

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const databaseUrl = process.env.DATABASE_URL;

if (!supabaseUrl || !serviceRoleKey || !databaseUrl) {
  console.error('STOP: Missing SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, or DATABASE_URL in backend/.env.');
  process.exit(1);
}

const rawOrigins = process.env.FRONTEND_ORIGINS ?? process.env.CORS_ORIGIN ?? 'http://localhost:5173';
const firstOrigin = rawOrigins
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)[0]
  ?.replace(/\/+$/, '') ?? 'http://localhost:5173';
const redirectTo = `${firstOrigin}/set-password`;

const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const prisma = new PrismaClient();

async function findAllAuthEmails(): Promise<Set<string>> {
  const existing = new Set<string>();
  let page = 1;
  const perPage = 200;
  for (;;) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage });
    if (error) throw new Error(`listUsers failed: ${error.message}`);
    for (const u of data.users) {
      if (u.email) existing.add(u.email.toLowerCase());
    }
    if (data.users.length < perPage) break;
    page += 1;
  }
  return existing;
}

try {
  const activeRows = await prisma.accountAllowlist.findMany({
    where: { disabledAt: null },
    orderBy: { email: 'asc' },
    select: { email: true, isPlatformAdmin: true, canSwitchPersona: true },
  });

  if (activeRows.length === 0) {
    console.log('No active entries in account_allowlist. Run npm run accounts:load first.');
    process.exit(0);
  }

  const existingEmails = await findAllAuthEmails();
  let created = 0;
  let alreadyExisted = 0;

  console.log(`Provisioning ${activeRows.length} active allow-list account(s). Redirect: ${redirectTo}`);
  console.log('NOTE: One-time password setup links are printed to this console ONLY (never written to disk/logs).');

  for (const row of activeRows) {
    const email = row.email.toLowerCase();
    const masked = maskEmail(email);

    if (!existingEmails.has(email)) {
      const { error: createErr } = await supabaseAdmin.auth.admin.createUser({
        email,
        email_confirm: true,
      });
      if (createErr) {
        throw new Error(`createUser failed for ${masked}: ${createErr.message}`);
      }
      existingEmails.add(email);
      created += 1;
      console.log(`  CREATED ${masked}`);
    } else {
      alreadyExisted += 1;
      console.log(`  EXISTS  ${masked}`);
    }

    const { data: linkData, error: linkErr } = await supabaseAdmin.auth.admin.generateLink({
      type: 'recovery',
      email,
      options: { redirectTo },
    });
    if (linkErr || !linkData?.properties?.action_link) {
      throw new Error(`generateLink failed for ${masked}: ${linkErr?.message ?? 'missing action_link'}`);
    }
    // Print one-time recovery link to stdout only — never write to files or structured logger
    console.log(`  SETUP_LINK ${masked} -> ${linkData.properties.action_link}`);
  }

  console.log(`ACCOUNTS PROVISION OK: created=${created} existing=${alreadyExisted}`);
} finally {
  await prisma.$disconnect();
}
