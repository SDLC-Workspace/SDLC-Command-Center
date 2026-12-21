import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildApp } from '../src/app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outPath = path.resolve(__dirname, '..', 'openapi', 'openapi.json');

const app = await buildApp({
  logger: false,
  verifyJwt: async () => {
    throw new Error('OpenAPI generation only');
  },
  db: {} as Parameters<typeof buildApp>[0] extends undefined ? never : NonNullable<Parameters<typeof buildApp>[0]>['db'],
});

try {
  await app.ready();
  const spec = app.swagger();
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(spec, null, 2)}\n`, 'utf8');
  console.log(`OPENAPI WRITTEN: ${outPath} (${Object.keys(spec.paths ?? {}).length} paths)`);
} finally {
  await app.close();
}
