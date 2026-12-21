import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MODULES_DIR = path.resolve(__dirname, '..');

function findRouteFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...findRouteFiles(full));
    else if (entry.name.endsWith('.routes.ts')) out.push(full);
  }
  return out;
}

describe('Architecture boundary: route handlers never import Prisma directly', () => {
  it('all *.routes.ts files stay free of @prisma/client imports', () => {
    const routeFiles = findRouteFiles(MODULES_DIR);
    expect(routeFiles.length).toBeGreaterThan(0);
    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, file).not.toMatch(/from\s+['"]@prisma\/client['"]/);
      expect(content, file).not.toMatch(/new\s+PrismaClient\s*\(/);
    }
  });
});
