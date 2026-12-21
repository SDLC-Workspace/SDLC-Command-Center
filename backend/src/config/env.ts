import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  FRONTEND_ORIGINS: z.string().optional(),
  CORS_ORIGIN: z.string().optional(),
  DEFAULT_DEMO_DATE: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).default('2026-12-11'),
  DATABASE_URL: z.string().optional(),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  SUPABASE_STORAGE_BUCKET: z.string().default('project-files'),
  SUPABASE_JWT_ISSUER: z.string().url().optional(),
  SUPABASE_JWKS_URL: z.string().url().optional(),
  GROQ_API_KEY: z.string().optional(),
  GROQ_MODEL: z.string().default('llama-3.3-70b-versatile'),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

const rawOrigins = parsed.data.FRONTEND_ORIGINS ?? parsed.data.CORS_ORIGIN ?? 'http://localhost:5173';
const frontendOrigins = rawOrigins
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

if (frontendOrigins.length === 0 || frontendOrigins.includes('*')) {
  console.error('Invalid FRONTEND_ORIGINS: wildcard "*" is forbidden and at least one explicit origin is required.');
  process.exit(1);
}

export const env = {
  ...parsed.data,
  frontendOrigins,
  supabaseJwtIssuer:
    parsed.data.SUPABASE_JWT_ISSUER ??
    (parsed.data.SUPABASE_URL ? `${parsed.data.SUPABASE_URL.replace(/\/+$/, '')}/auth/v1` : undefined),
  supabaseJwksUrl:
    parsed.data.SUPABASE_JWKS_URL ??
    (parsed.data.SUPABASE_URL ? `${parsed.data.SUPABASE_URL.replace(/\/+$/, '')}/auth/v1/.well-known/jwks.json` : undefined),
};
