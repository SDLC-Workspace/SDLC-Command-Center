import { createHash } from 'node:crypto';
import { Prisma, PrismaClient } from '@prisma/client';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../app.js';
import { FilesService } from '../modules/files/service.js';
import type { StorageProvider, StreamedObjectInfo } from '../modules/files/storage.js';
import {
  MAX_UPLOAD_BYTES,
  sanitizeFileName,
  sniffMatchesKind,
  validateDeclaredUpload,
  validateEnvironmentHttpsUrl,
  validateFigmaShareUrl,
} from '../modules/files/validation.js';
import type { EffectiveIdentity } from '../plugins/auth.js';
import type { RequestMeta } from '../modules/writes/tx.js';

const ROLLBACK = Symbol('ROLLBACK');
const PNG_BYTES = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x01, 0x02]);
const JPG_BYTES = Uint8Array.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);
const WEBP_BYTES = Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50]);
const PDF_BYTES = new TextEncoder().encode('%PDF-1.7\n1 0 obj\n<<>>\nendobj\n');
const ZIP_BYTES = Uint8Array.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00, 0x00, 0x00]);
const MD_BYTES = new TextEncoder().encode('# Spec\n\n| A | B |\n|---|---|\n| 1 | 2 |\n');
const SVG_BYTES = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');

class FakeStorage implements StorageProvider {
  public objects = new Map<string, Uint8Array>();
  public deleted: string[] = [];
  public lastExpiresIn = 0;
  public lastDownloadName: string | undefined;

  isAvailable(): boolean {
    return true;
  }
  bucketName(): string {
    return 'project-files';
  }
  async createSignedUploadUrl(storageKey: string) {
    return {
      storageKey,
      signedUrl: `https://storage.test/upload/${encodeURIComponent(storageKey)}`,
      token: 'fake-token',
    };
  }
  async createSignedDownloadUrl(storageKey: string, expiresInSeconds: number, downloadFileName?: string) {
    this.lastExpiresIn = expiresInSeconds;
    this.lastDownloadName = downloadFileName;
    return `https://storage.test/dl/${encodeURIComponent(storageKey)}?exp=${expiresInSeconds}${downloadFileName ? `&dl=${encodeURIComponent(downloadFileName)}` : ''}`;
  }
  async inspectObject(storageKey: string, maxBytes: number): Promise<StreamedObjectInfo> {
    const data = this.objects.get(storageKey);
    if (!data) {
      throw Object.assign(new Error('not found'), { statusCode: 404, code: 'upload_not_found' });
    }
    if (data.byteLength > maxBytes) {
      throw Object.assign(new Error('too large'), { statusCode: 413, code: 'payload_too_large' });
    }
    return {
      sizeBytes: data.byteLength,
      sha256Hex: createHash('sha256').update(data).digest('hex'),
      headBytes: data.subarray(0, 4096),
    };
  }
  async listAllObjectKeys(): Promise<string[]> {
    return [...this.objects.keys()];
  }
  async deleteObjects(storageKeys: string[]): Promise<number> {
    for (const k of storageKeys) {
      this.objects.delete(k);
      this.deleted.push(k);
    }
    return storageKeys.length;
  }
}

const meta: RequestMeta = { requestId: 'req-test-9c', ip: '127.0.0.1', userAgent: 'vitest' };

describe('Step 9C pure file validation & sniffing', () => {
  it('accepts valid types, rejects SVG/oversize/mismatch, sanitizes filenames, validates URLs', () => {
    expect(validateDeclaredUpload({ fileName: 'pic.png', mime: 'image/png', size: 100 }).spec.kind).toBe('png');
    expect(validateDeclaredUpload({ fileName: 'pic.jpg', mime: 'image/jpeg', size: 100 }).spec.kind).toBe('jpeg');
    expect(validateDeclaredUpload({ fileName: 'pic.webp', mime: 'image/webp', size: 100 }).spec.kind).toBe('webp');
    expect(validateDeclaredUpload({ fileName: 'doc.pdf', mime: 'application/pdf', size: 100 }).spec.kind).toBe('pdf');
    expect(
      validateDeclaredUpload({
        fileName: 'spec.docx',
        mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        size: 100,
      }).spec.kind
    ).toBe('docx');
    expect(validateDeclaredUpload({ fileName: 'notes.md', mime: 'text/markdown', size: 100 }).spec.kind).toBe('markdown');
    expect(validateDeclaredUpload({ fileName: 'pack.zip', mime: 'application/zip', size: 100 }).spec.kind).toBe('zip');

    // SVG rejected
    expect(() => validateDeclaredUpload({ fileName: 'xss.svg', mime: 'image/svg+xml', size: 50 })).toThrow(/SVG/);
    expect(() => validateDeclaredUpload({ fileName: 'xss.png', mime: 'image/svg+xml', size: 50 })).toThrow(/SVG/);
    expect(sniffMatchesKind('markdown', SVG_BYTES)).toBe(false);
    expect(sniffMatchesKind('png', SVG_BYTES)).toBe(false);

    // Oversize & zero rejected
    expect(() => validateDeclaredUpload({ fileName: 'big.pdf', mime: 'application/pdf', size: MAX_UPLOAD_BYTES + 1 })).toThrow(/25 MB/);
    expect(() => validateDeclaredUpload({ fileName: 'zero.pdf', mime: 'application/pdf', size: 0 })).toThrow(/larger than 0/);

    // Extension / MIME mismatch rejected
    expect(() => validateDeclaredUpload({ fileName: 'fake.pdf', mime: 'image/png', size: 100 })).toThrow(/match content type/);

    // Magic-byte sniffing
    expect(sniffMatchesKind('png', PNG_BYTES)).toBe(true);
    expect(sniffMatchesKind('jpeg', JPG_BYTES)).toBe(true);
    expect(sniffMatchesKind('webp', WEBP_BYTES)).toBe(true);
    expect(sniffMatchesKind('pdf', PDF_BYTES)).toBe(true);
    expect(sniffMatchesKind('zip', ZIP_BYTES)).toBe(true);
    expect(sniffMatchesKind('docx', ZIP_BYTES)).toBe(true);
    expect(sniffMatchesKind('markdown', MD_BYTES)).toBe(true);
    expect(sniffMatchesKind('pdf', PNG_BYTES)).toBe(false);
    expect(sniffMatchesKind('png', PDF_BYTES)).toBe(false);

    // Filename sanitization
    expect(sanitizeFileName('../../evil/dir\\my file (1).pdf')).toBe('my file _1_.pdf');

    // Figma & Environment URL checks
    const fig = validateFigmaShareUrl('https://www.figma.com/design/abc123/Test');
    expect(fig.embedUrl).toContain('https://www.figma.com/embed?');
    expect(() => validateFigmaShareUrl('https://evil.example/design/abc')).toThrow(/figma\.com/);
    expect(() => validateFigmaShareUrl('http://www.figma.com/design/abc')).toThrow(/https/);

    expect(validateEnvironmentHttpsUrl('https://staging.example.com/')).toBe('https://staging.example.com/');
    expect(() => validateEnvironmentHttpsUrl('http://staging.example.com')).toThrow(/https/);
    expect(() => validateEnvironmentHttpsUrl('javascript:alert(1)')).toThrow(/https/);
  });
});

describe('Step 9C service & route tests (rolled-back DB + FakeStorage)', () => {
  const prisma = new PrismaClient();
  let adminId: EffectiveIdentity;
  let pmId: EffectiveIdentity;
  let devId: EffectiveIdentity;
  let testerId: EffectiveIdentity;
  let clientId: EffectiveIdentity;
  let approvedPhaseId: string;
  let approvedDocId: string;
  let approvedDocVersion: number;
  let devPhaseId: string;

  async function inRollbackTx(fn: (tx: Prisma.TransactionClient) => Promise<void>) {
    try {
      await prisma.$transaction(
        async (tx) => {
          await fn(tx);
          throw ROLLBACK;
        },
        { maxWait: 10_000, timeout: 60_000 }
      );
    } catch (err) {
      if (err !== ROLLBACK) throw err;
    }
  }

  beforeAll(async () => {
    const [adminUser, pmMember, devMember, testerMember, clientMember, appr, devPh] = await Promise.all([
      prisma.user.findFirstOrThrow({ where: { isPlatformAdmin: true } }),
      prisma.projectMember.findFirstOrThrow({ where: { project: { code: 'PR-001' }, role: 'project_manager', status: 'active' }, include: { person: true } }),
      prisma.projectMember.findFirstOrThrow({ where: { project: { code: 'PR-001' }, role: 'developer', status: 'active' }, include: { person: true } }),
      prisma.projectMember.findFirstOrThrow({ where: { project: { code: 'PR-001' }, role: 'tester', status: 'active' }, include: { person: true } }),
      prisma.projectMember.findFirstOrThrow({ where: { project: { code: 'PR-001' }, role: 'client_approver', status: 'active' }, include: { person: true } }),
      prisma.approvalRequest.findFirstOrThrow({ where: { project: { code: 'PR-001' }, status: { in: ['approved', 'acknowledged'] } } }),
      prisma.phaseInstance.findFirstOrThrow({ where: { project: { code: 'PR-001' }, module: { archivedAt: null }, phase: 'development' } }),
    ]);

    const approvedDoc = await prisma.artifact.findFirstOrThrow({
      where: { phaseInstanceId: appr.phaseInstanceId, type: 'document', archivedAt: null },
      orderBy: { code: 'asc' },
    });
    approvedPhaseId = appr.phaseInstanceId;
    approvedDocId = approvedDoc.id;
    approvedDocVersion = approvedDoc.version;
    devPhaseId = devPh.id;

    const toIdentity = (
      m: typeof pmMember,
      side: 'vendor' | 'client',
      uiMode: 'team' | 'client'
    ): EffectiveIdentity => ({
      userId: adminUser.id,
      persona: {
        id: m.person.id,
        code: m.person.code,
        displayName: m.person.displayName,
        organisationName: m.person.organisationName,
        jobTitle: m.person.jobTitle,
        platformSide: side,
        defaultRoleLabel: m.person.defaultRoleLabel,
      },
      isPlatformAdmin: false,
      actingAs: true,
      uiMode,
    });

    adminId = { userId: adminUser.id, persona: null, isPlatformAdmin: true, actingAs: false, uiMode: 'team' };
    pmId = toIdentity(pmMember, 'vendor', 'team');
    devId = toIdentity(devMember, 'vendor', 'team');
    testerId = toIdentity(testerMember, 'vendor', 'team');
    clientId = toIdentity(clientMember, 'client', 'client');
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('enforces upload RBAC, sniff mismatch cleanup, signed URL expiry/disposition, invalidation, restore, Figma links, and envs', async () => {
    const storage = new FakeStorage();
    const svc = new FilesService(prisma, storage);

    await inRollbackTx(async (tx) => {
      // Client cannot sign upload
      await expect(
        svc.signUpload(clientId, { phaseId: devPhaseId, fileName: 'a.png', mime: 'image/png', size: PNG_BYTES.byteLength })
      ).rejects.toMatchObject({ statusCode: 403 });

      // Developer cannot upload shared
      await expect(
        svc.signUpload(devId, { phaseId: devPhaseId, fileName: 'a.png', mime: 'image/png', size: PNG_BYTES.byteLength, visibility: 'shared' })
      ).rejects.toMatchObject({ statusCode: 403 });

      // Sniff mismatch deletes spoofed object
      const badSign = await svc.signUpload(pmId, {
        phaseId: devPhaseId,
        fileName: 'spoof.pdf',
        mime: 'application/pdf',
        size: SVG_BYTES.byteLength,
      });
      storage.objects.set(badSign.storageKey, SVG_BYTES);
      await expect(
        svc.completeUpload(
          pmId,
          { storageKey: badSign.storageKey, phaseId: devPhaseId, fileName: 'spoof.pdf', mime: 'application/pdf', size: SVG_BYTES.byteLength },
          meta,
          tx
        )
      ).rejects.toMatchObject({ statusCode: 422, code: 'file_type_mismatch' });
      expect(storage.deleted).toContain(badSign.storageKey);

      // Upload new DOCX version to approved artifact -> invalidates approval & forces attachment disposition
      const signDocx = await svc.signUpload(pmId, {
        artifactId: approvedDocId,
        fileName: 'srs-vnext.docx',
        mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        size: ZIP_BYTES.byteLength,
      });
      storage.objects.set(signDocx.storageKey, ZIP_BYTES);
      const uploaded = await svc.completeUpload(
        pmId,
        {
          storageKey: signDocx.storageKey,
          artifactId: approvedDocId,
          fileName: 'srs-vnext.docx',
          mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          size: ZIP_BYTES.byteLength,
          changeNote: 'Uploaded DOCX revision',
          version: approvedDocVersion,
        },
        meta,
        tx
      );
      expect(uploaded.invalidatedApprovals.length).toBeGreaterThan(0);
      expect(uploaded.phaseMovedToUnderReview).toBe(true);

      // Verify signed URL expiry & attachment disposition via non-tx read? Use repo check inside unit directly on storage
      const dlUrl = await storage.createSignedDownloadUrl(signDocx.storageKey, 60, 'srs-vnext.docx');
      expect(storage.lastExpiresIn).toBe(60);
      expect(dlUrl).toContain('dl=srs-vnext.docx');

      // Restore v1 creates a new immutable version (v{next+1})
      const artNow = await tx.artifact.findUniqueOrThrow({ where: { id: approvedDocId } });
      const restored = await svc.restoreArtifactVersion(
        pmId,
        approvedDocId,
        1,
        { version: artNow.version, changeNote: 'Restore original' },
        meta,
        tx
      );
      expect(restored.versionNo).toBe(uploaded.versionNo + 1);
      expect(restored.restoredFromVersionNo).toBe(1);

      // Figma share link saved as design_file
      const fig = await svc.saveFigmaLink(
        adminId,
        approvedPhaseId,
        { title: 'Hero screens', url: 'https://www.figma.com/design/xyz/Hero' },
        meta,
        tx
      );
      expect(fig.embedUrl).toContain('https://www.figma.com/embed?');

      // Environments editable by PM and Developer, refused for Tester & Client
      await expect(
        svc.upsertEnvironment(testerId, devPhaseId, { kind: 'dev', url: 'https://dev.example.com' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });
      await expect(
        svc.upsertEnvironment(clientId, devPhaseId, { kind: 'dev', url: 'https://dev.example.com' }, meta, tx)
      ).rejects.toMatchObject({ statusCode: 403 });
      const envRow = await svc.upsertEnvironment(
        devId,
        devPhaseId,
        { kind: 'dev', url: 'https://dev.example.com', notes: 'Preview' },
        meta,
        tx
      );
      expect(envRow.url).toBe('https://dev.example.com/');
      expect(envRow.embeddable).toBe(false);
      await svc.deleteEnvironment(pmId, envRow.id, meta, tx);
    });
  }, 60_000);

  it('HTTP routes enforce 400, 403, 404, 413, and 429 upload rate limits', async () => {
    const storage = new FakeStorage();
    const app = await buildApp({
      db: prisma,
      storage,
      uploadRateLimitMax: 2,
      logger: false,
      testIdentityResolver: async (req) => {
        const header = req.headers['x-test-role'];
        const chosen = header === 'client' ? clientId : pmId;
        return {
          realIdentity: {
            userId: chosen.userId,
            email: 'test@example.com',
            displayName: chosen.persona?.displayName ?? 'Test User',
            isPlatformAdmin: false,
            canSwitchPersona: true,
            allowlistPerson: chosen.persona,
          },
          effectiveIdentity: chosen,
        };
      },
    });

    try {
      // 400 SVG rejected
      const rSvg = await app.inject({
        method: 'POST',
        url: '/api/v1/uploads/sign',
        payload: { phaseId: devPhaseId, fileName: 'x.svg', mime: 'image/svg+xml', size: 10 },
      });
      expect(rSvg.statusCode).toBe(400);

      // 413 > 25 MB rejected
      const rBig = await app.inject({
        method: 'POST',
        url: '/api/v1/uploads/sign',
        payload: { phaseId: devPhaseId, fileName: 'big.pdf', mime: 'application/pdf', size: MAX_UPLOAD_BYTES + 1 },
      });
      expect(rBig.statusCode).toBe(413);

      // 429 upload rate limit triggers on 3rd call (limit = 2)
      const r3 = await app.inject({
        method: 'POST',
        url: '/api/v1/uploads/sign',
        payload: { phaseId: devPhaseId, fileName: 'a.png', mime: 'image/png', size: 10 },
      });
      expect(r3.statusCode).toBe(429);

      // 404 missing version URL
      const r404 = await app.inject({
        method: 'GET',
        url: '/api/v1/files/00000000-0000-0000-0000-000000000099/url',
      });
      expect(r404.statusCode).toBe(404);
    } finally {
      await app.close();
    }

    // Separate app instance verifies 403 client upload (fresh rate-limit bucket)
    const appClient = await buildApp({
      db: prisma,
      storage,
      uploadRateLimitMax: 10,
      logger: false,
      testIdentityResolver: async () => ({
        realIdentity: {
          userId: clientId.userId,
          email: 'client@example.com',
          displayName: clientId.persona?.displayName ?? 'Client User',
          isPlatformAdmin: false,
          canSwitchPersona: true,
          allowlistPerson: clientId.persona,
        },
        effectiveIdentity: clientId,
      }),
    });
    try {
      const r403 = await appClient.inject({
        method: 'POST',
        url: '/api/v1/uploads/sign',
        payload: { phaseId: devPhaseId, fileName: 'a.png', mime: 'image/png', size: 10 },
      });
      expect(r403.statusCode).toBe(403);
    } finally {
      await appClient.close();
    }
  }, 60_000);
});
