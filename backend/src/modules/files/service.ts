import type { Prisma, PrismaClient } from '@prisma/client';
import { AppError } from '../../lib/errors.js';
import type { EffectiveIdentity } from '../../plugins/auth.js';
import { can, type PhaseName } from '../identity-access/policy.js';
import { assertFoundOrNotFound, resolveAccessScope, type AccessScope } from '../identity-access/scoped.js';
import { chunkMarkdownByHeading } from '../seed/chunk.js';
import { invalidateApprovalsForNewVersion } from '../writes/invalidation.js';
import {
  getDemoDateInTx,
  isoDateToUtcMidnight,
  versionConflict,
  withWriteTx,
  workflowRuleViolation,
  writeActivityEvent,
  writeAuditLog,
  type RequestMeta,
  type WriteDb,
} from '../writes/tx.js';
import type {
  CompleteUploadBody,
  CreateFigmaLinkBody,
  RestoreVersionBody,
  SignUploadBody,
  UpsertEnvironmentBody,
} from './schemas.js';
import type { StorageProvider } from './storage.js';
import {
  buildRandomStorageKey,
  isAttachmentMime,
  MAX_UPLOAD_BYTES,
  sniffMatchesKind,
  validateDeclaredUpload,
  validateEnvironmentHttpsUrl,
  validateFigmaShareUrl,
} from './validation.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function deriveDocCode(prefix: string, existingCodes: ReadonlyArray<string | null>): string {
  let max = 0;
  const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`^${escaped}(\\d+)$`);
  for (const c of existingCodes) {
    const m = re.exec(c ?? '');
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `${prefix}${String(max + 1).padStart(2, '0')}`;
}

export class FilesService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly storage: StorageProvider
  ) {}

  private async resolvePhaseOrThrow(tx: WriteDb, scope: AccessScope, phaseIdOrCode: string) {
    const ph = assertFoundOrNotFound(
      await tx.phaseInstance.findFirst({
        where: UUID_RE.test(phaseIdOrCode) ? { id: phaseIdOrCode } : { code: phaseIdOrCode },
        include: {
          project: {
            select: {
              id: true,
              code: true,
              archivedAt: true,
              client: { select: { archivedAt: true } },
            },
          },
          module: { select: { id: true, code: true, name: true, archivedAt: true } },
        },
      }),
      'Phase not found.'
    );
    scope.assertProject(ph.projectId);
    const modAllowed = ph.moduleId ? scope.canViewModule(ph.projectId, ph.moduleId) : !scope.allowedModulesFor(ph.projectId);
    if (!modAllowed) throw new AppError(404, 'not_found', 'Phase not found.');
    if (ph.project.archivedAt || ph.project.client.archivedAt || ph.module?.archivedAt) {
      throw workflowRuleViolation('archived_read_only', 'Archived items are read-only. Restore first.');
    }
    return ph;
  }

  private async resolveArtifactOrThrow(tx: WriteDb, scope: AccessScope, artifactIdOrCode: string) {
    const art = assertFoundOrNotFound(
      await tx.artifact.findFirst({
        where: UUID_RE.test(artifactIdOrCode)
          ? { id: artifactIdOrCode, archivedAt: null }
          : { code: artifactIdOrCode, archivedAt: null },
        include: {
          project: { select: { id: true, code: true, archivedAt: true, client: { select: { archivedAt: true } } } },
          module: { select: { id: true, code: true, archivedAt: true } },
          phaseInstance: { select: { id: true, code: true, phase: true, phaseNo: true } },
          versions: { orderBy: { versionNo: 'desc' }, take: 1 },
        },
      }),
      'Artifact not found.'
    );
    scope.assertProject(art.projectId);
    if (scope.isClientFor(art.projectId) && art.visibility !== 'shared') {
      throw new AppError(404, 'not_found', 'Artifact not found.');
    }
    const modAllowed = art.moduleId ? scope.canViewModule(art.projectId, art.moduleId) : !scope.allowedModulesFor(art.projectId);
    if (!modAllowed) throw new AppError(404, 'not_found', 'Artifact not found.');
    if (art.project.archivedAt || art.project.client.archivedAt || art.module?.archivedAt) {
      throw workflowRuleViolation('archived_read_only', 'Archived items are read-only. Restore first.');
    }
    return art;
  }

  private assertCanUploadToContext(
    identity: EffectiveIdentity,
    scope: AccessScope,
    projectId: string,
    phase: PhaseName | undefined,
    requestedVisibility: 'internal' | 'shared' | undefined,
    existingVisibility?: string
  ) {
    const role = scope.roleFor(projectId);
    const extraOwnPhases = scope.extraOwnPhasesFor(projectId);
    if (!can(identity, 'task.update', { projectRole: role, phase, extraOwnPhases })) {
      throw new AppError(403, 'forbidden', 'You do not have permission to upload files here.');
    }
    if (
      requestedVisibility === 'shared' &&
      existingVisibility !== 'shared' &&
      !can(identity, 'alert.share', { projectRole: role })
    ) {
      throw new AppError(403, 'forbidden', 'Only Project Managers and Platform Admin can share files with clients.');
    }
  }

  // ===== POST /api/v1/uploads/sign =====
  async signUpload(identity: EffectiveIdentity, body: SignUploadBody) {
    const scope = await resolveAccessScope(this.prisma, identity);
    const { spec, sanitizedFileName } = validateDeclaredUpload({
      fileName: body.fileName,
      mime: body.mime,
      size: body.size,
    });

    let projectId: string;
    if (body.phaseId) {
      const ph = await this.resolvePhaseOrThrow(this.prisma, scope, body.phaseId);
      this.assertCanUploadToContext(
        identity,
        scope,
        ph.projectId,
        ph.phase as PhaseName,
        body.visibility
      );
      projectId = ph.projectId;
    } else {
      const art = await this.resolveArtifactOrThrow(this.prisma, scope, body.artifactId!);
      this.assertCanUploadToContext(
        identity,
        scope,
        art.projectId,
        art.phaseInstance?.phase as PhaseName | undefined,
        body.visibility,
        art.visibility
      );
      projectId = art.projectId;
    }

    const storageKey = buildRandomStorageKey(projectId, spec.canonicalExt);
    const signed = await this.storage.createSignedUploadUrl(storageKey);

    return {
      storageKey: signed.storageKey,
      signedUrl: signed.signedUrl,
      token: signed.token,
      expiresIn: 300,
      sanitizedFileName,
      normalizedMime: spec.canonicalMime,
      maxBytes: MAX_UPLOAD_BYTES,
    };
  }

  // ===== POST /api/v1/uploads/complete =====
  async completeUpload(
    identity: EffectiveIdentity,
    body: CompleteUploadBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    const { spec, sanitizedFileName } = validateDeclaredUpload({
      fileName: body.fileName,
      mime: body.mime,
      size: body.size,
    });

    // Resolve project & authorize BEFORE inspecting the storage object
    const preScope = await resolveAccessScope(this.prisma, identity);
    let projectId: string;
    if (body.phaseId) {
      const ph = await this.resolvePhaseOrThrow(this.prisma, preScope, body.phaseId);
      this.assertCanUploadToContext(identity, preScope, ph.projectId, ph.phase as PhaseName, body.visibility);
      projectId = ph.projectId;
    } else {
      const art = await this.resolveArtifactOrThrow(this.prisma, preScope, body.artifactId!);
      this.assertCanUploadToContext(
        identity,
        preScope,
        art.projectId,
        art.phaseInstance?.phase as PhaseName | undefined,
        body.visibility,
        art.visibility
      );
      projectId = art.projectId;
    }

    // Strict storage key prefix binding prevents cross-project object hijacking
    if (!body.storageKey.startsWith(`${projectId}/`) || body.storageKey.includes('..')) {
      throw new AppError(400, 'invalid_storage_key', 'Storage key does not match the target project.');
    }

    // Stream object from private Storage to verify existence, real size, magic bytes, and SHA-256
    let info;
    try {
      info = await this.storage.inspectObject(body.storageKey, MAX_UPLOAD_BYTES);
    } catch (err) {
      if (err instanceof AppError && err.statusCode === 413) {
        await this.storage.deleteObjects([body.storageKey]).catch(() => undefined);
      }
      throw err;
    }

    if (!sniffMatchesKind(spec.kind, info.headBytes)) {
      await this.storage.deleteObjects([body.storageKey]).catch(() => undefined);
      throw new AppError(
        422,
        'file_type_mismatch',
        'File contents do not match the declared file type (SVG and spoofed files are rejected).'
      );
    }

    // For Markdown uploads, read UTF-8 text so viewer, diff, and FTS chunk indexing all work immediately.
    let markdownContent: string | null = null;
    if (spec.kind === 'markdown') {
      const dlUrl = await this.storage.createSignedDownloadUrl(body.storageKey, 60);
      const res = await fetch(dlUrl);
      if (res.ok) {
        markdownContent = await res.text();
      }
    }

    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);

      let art: {
        id: string;
        code: string | null;
        key: string;
        type: string;
        title: string;
        visibility: string;
        projectId: string;
        projectCode: string;
        moduleId: string | null;
        moduleCode: string | null;
        phaseInstanceId: string | null;
        phaseName: string | null;
        prevVersionId: string | null;
        prevVersionNo: number;
      };

      const isNewArtifact = Boolean(body.phaseId);
      if (body.phaseId) {
        const ph = await this.resolvePhaseOrThrow(tx, scope, body.phaseId);
        const type =
          body.artifactType ??
          (spec.kind === 'png' || spec.kind === 'jpeg' || spec.kind === 'webp'
            ? ph.phase === 'design'
              ? 'design_file'
              : 'file'
            : spec.kind === 'markdown' || spec.kind === 'pdf' || spec.kind === 'docx'
              ? 'document'
              : 'file');
        const visibility = (body.visibility ?? 'internal') as 'internal' | 'shared';
        const stem = type === 'design_file' ? `DES-${ph.module?.code ?? 'PRJ'}-` : `DOC-${ph.module?.code ?? 'PRJ'}-P${ph.phaseNo}-`;
        const existing = await tx.artifact.findMany({
          where: { projectId: ph.projectId, code: { startsWith: stem } },
          select: { code: true },
        });
        const code = deriveDocCode(stem, existing.map((e) => e.code));
        const defaultTitle = body.title?.trim() || sanitizedFileName;

        const created = await tx.artifact.create({
          data: {
            projectId: ph.projectId,
            moduleId: ph.moduleId,
            phaseInstanceId: ph.id,
            code,
            key: code,
            type,
            title: defaultTitle,
            status: 'Draft',
            visibility,
            origin: 'uploaded',
            ownerId: identity.persona?.id ?? null,
            createdBy: identity.persona?.id ?? null,
          },
        });
        art = {
          id: created.id,
          code: created.code,
          key: created.key,
          type: created.type,
          title: created.title,
          visibility: created.visibility,
          projectId: ph.projectId,
          projectCode: ph.project.code,
          moduleId: ph.moduleId,
          moduleCode: ph.module?.code ?? null,
          phaseInstanceId: ph.id,
          phaseName: ph.phase,
          prevVersionId: null,
          prevVersionNo: 0,
        };
      } else {
        const existing = await this.resolveArtifactOrThrow(tx, scope, body.artifactId!);
        if (body.version !== undefined && existing.version !== body.version) {
          throw versionConflict(existing.version);
        }
        const prev = existing.versions[0];
        art = {
          id: existing.id,
          code: existing.code,
          key: existing.key,
          type: existing.type,
          title: existing.title,
          visibility: body.visibility ?? existing.visibility,
          projectId: existing.projectId,
          projectCode: existing.project.code,
          moduleId: existing.moduleId,
          moduleCode: existing.module?.code ?? null,
          phaseInstanceId: existing.phaseInstanceId,
          phaseName: existing.phaseInstance?.phase ?? null,
          prevVersionId: prev?.id ?? null,
          prevVersionNo: prev?.versionNo ?? 0,
        };
      }

      const nextVersionNo = art.prevVersionNo + 1;
      const nextLabel = `v${nextVersionNo}`;
      const noteText = body.changeNote?.trim() || (isNewArtifact ? `Uploaded ${sanitizedFileName}` : `Uploaded new version: ${sanitizedFileName}`);

      const newVer = await tx.artifactVersion.create({
        data: {
          artifactId: art.id,
          projectId: art.projectId,
          versionNo: nextVersionNo,
          versionLabel: nextLabel,
          kind: 'uploaded_file',
          storageKey: body.storageKey,
          mimeType: spec.canonicalMime,
          sizeBytes: BigInt(info.sizeBytes),
          checksum: info.sha256Hex,
          contentMarkdown: markdownContent,
          changeNote: noteText,
          note: sanitizedFileName,
          effectiveDate: demoUtc,
          createdBy: identity.persona?.id ?? null,
        },
      });

      await tx.artifact.update({
        where: { id: art.id },
        data: {
          currentVersionId: newVer.id,
          ...(body.visibility && !isNewArtifact ? { visibility: body.visibility } : {}),
        },
      });

      if (markdownContent) {
        const chunks = chunkMarkdownByHeading(markdownContent, art.title);
        if (chunks.length > 0) {
          await tx.documentChunk.createMany({
            data: chunks.map((ch, idx) => ({
              artifactVersionId: newVer.id,
              projectId: art.projectId,
              moduleId: art.moduleId,
              headingPath: ch.headingPath,
              chunkIndex: idx,
              text: ch.text,
              visibility: art.visibility,
            })),
            skipDuplicates: true,
          });
        }
      }

      const inv = !isNewArtifact
        ? await invalidateApprovalsForNewVersion(tx, {
            identity,
            projectId: art.projectId,
            projectCode: art.projectCode,
            moduleId: art.moduleId,
            moduleCode: art.moduleCode,
            phaseInstanceId: art.phaseInstanceId,
            phaseName: art.phaseName,
            artifactId: art.id,
            artifactCode: art.code,
            artifactTitle: art.title,
            artifactVisibility: art.visibility as 'internal' | 'shared',
            prevVersionId: art.prevVersionId,
            prevVersionNo: Math.max(1, art.prevVersionNo),
            newVersionId: newVer.id,
            newVersionNo: nextVersionNo,
            changeNote: noteText,
            demoDate,
          })
        : { reason: '', invalidatedApprovals: [], phaseMovedToUnderReview: false };

      await writeActivityEvent(tx, {
        projectId: art.projectId,
        moduleId: art.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: isNewArtifact ? 'uploaded' : 'uploaded_version',
        targetType: 'artifact',
        targetRef: art.code ?? art.key,
        targetId: art.id,
        summary: `${isNewArtifact ? 'Uploaded' : 'Updated'} ${art.code ?? art.title} (${nextLabel}, ${sanitizedFileName})`,
        visibility: art.visibility as 'internal' | 'shared',
      });

      await writeAuditLog(tx, {
        projectId: art.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: isNewArtifact ? 'artifact.upload' : 'artifact.new_version',
        entityType: 'artifact',
        entityId: art.id,
        before: isNewArtifact ? null : { versionNo: art.prevVersionNo },
        after: {
          versionNo: nextVersionNo,
          fileName: sanitizedFileName,
          mimeType: spec.canonicalMime,
          sizeBytes: info.sizeBytes,
          checksum: info.sha256Hex,
          visibility: art.visibility,
          invalidatedCount: inv.invalidatedApprovals.length,
        },
        reason: noteText,
        meta,
      });

      return {
        artifactId: art.id,
        artifactCode: art.code,
        artifactKey: art.key,
        artifactType: art.type,
        title: art.title,
        versionId: newVer.id,
        versionNo: nextVersionNo,
        versionLabel: nextLabel,
        mimeType: spec.canonicalMime,
        sizeBytes: info.sizeBytes,
        checksum: info.sha256Hex,
        fileName: sanitizedFileName,
        visibility: art.visibility as 'internal' | 'shared',
        invalidatedApprovals: inv.invalidatedApprovals,
        phaseMovedToUnderReview: inv.phaseMovedToUnderReview,
      };
    });
  }

  // ===== GET /api/v1/files/:versionId/url =====
  async getSignedFileUrl(identity: EffectiveIdentity, versionId: string, download?: boolean) {
    const scope = await resolveAccessScope(this.prisma, identity);
    const ver = assertFoundOrNotFound(
      await this.prisma.artifactVersion.findUnique({
        where: { id: versionId },
        include: {
          artifact: {
            select: {
              id: true,
              projectId: true,
              moduleId: true,
              visibility: true,
              archivedAt: true,
              title: true,
            },
          },
        },
      }),
      'File version not found.'
    );
    scope.assertProject(ver.artifact.projectId);
    if (ver.artifact.archivedAt) {
      throw new AppError(404, 'not_found', 'File version not found.');
    }
    if (scope.isClientFor(ver.artifact.projectId) && ver.artifact.visibility !== 'shared') {
      throw new AppError(404, 'not_found', 'File version not found.');
    }
    if (ver.artifact.moduleId && !scope.canViewModule(ver.artifact.projectId, ver.artifact.moduleId)) {
      throw new AppError(404, 'not_found', 'File version not found.');
    }
    if (!ver.artifact.moduleId && scope.allowedModulesFor(ver.artifact.projectId)) {
      throw new AppError(404, 'not_found', 'File version not found.');
    }
    if (!ver.storageKey) {
      throw new AppError(404, 'not_found', 'This version does not have an uploaded file.');
    }

    const fileName = ver.note || ver.storageKey.split('/').pop() || ver.artifact.title;
    const forceAttachment = Boolean(download) || isAttachmentMime(ver.mimeType);
    const url = await this.storage.createSignedDownloadUrl(
      ver.storageKey,
      60,
      forceAttachment ? fileName : undefined
    );

    return {
      url,
      expiresIn: 60,
      fileName,
      mimeType: ver.mimeType ?? 'application/octet-stream',
      disposition: forceAttachment ? ('attachment' as const) : ('inline' as const),
    };
  }

  // ===== POST /api/v1/artifacts/:id/versions/:versionNo/restore =====
  async restoreArtifactVersion(
    identity: EffectiveIdentity,
    artifactIdOrCode: string,
    targetVersionNo: number,
    body: RestoreVersionBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const art = await this.resolveArtifactOrThrow(tx, scope, artifactIdOrCode);
      const role = scope.roleFor(art.projectId);
      const extraOwnPhases = scope.extraOwnPhasesFor(art.projectId);

      if (!can(identity, 'task.update', { projectRole: role, phase: art.phaseInstance?.phase as PhaseName | undefined, extraOwnPhases })) {
        throw new AppError(403, 'forbidden', 'You do not have permission to restore versions on this artifact.');
      }
      if (art.version !== body.version) {
        throw versionConflict(art.version);
      }

      const sourceVer = assertFoundOrNotFound(
        await tx.artifactVersion.findFirst({
          where: { artifactId: art.id, versionNo: targetVersionNo },
        }),
        'Target version not found.'
      );

      const prevVer = art.versions[0];
      const nextVersionNo = (prevVer?.versionNo ?? 0) + 1;
      const nextLabel = `v${nextVersionNo}`;
      const noteText = body.changeNote?.trim() || `Restored from v${targetVersionNo}`;
      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);

      const newVer = await tx.artifactVersion.create({
        data: {
          artifactId: art.id,
          projectId: art.projectId,
          versionNo: nextVersionNo,
          versionLabel: nextLabel,
          kind: sourceVer.kind,
          storageKey: sourceVer.storageKey,
          mimeType: sourceVer.mimeType,
          sizeBytes: sourceVer.sizeBytes,
          checksum: sourceVer.checksum,
          contentMarkdown: sourceVer.contentMarkdown,
          url: sourceVer.url,
          changeNote: noteText,
          note: sourceVer.note,
          effectiveDate: demoUtc,
          createdBy: identity.persona?.id ?? null,
        },
      });

      await tx.artifact.update({
        where: { id: art.id },
        data: { currentVersionId: newVer.id },
      });

      if (sourceVer.contentMarkdown) {
        const chunks = chunkMarkdownByHeading(sourceVer.contentMarkdown, art.title);
        if (chunks.length > 0) {
          await tx.documentChunk.createMany({
            data: chunks.map((ch, idx) => ({
              artifactVersionId: newVer.id,
              projectId: art.projectId,
              moduleId: art.moduleId,
              headingPath: ch.headingPath,
              chunkIndex: idx,
              text: ch.text,
              visibility: art.visibility,
            })),
            skipDuplicates: true,
          });
        }
      }

      const inv = await invalidateApprovalsForNewVersion(tx, {
        identity,
        projectId: art.projectId,
        projectCode: art.project.code,
        moduleId: art.moduleId,
        moduleCode: art.module?.code ?? null,
        phaseInstanceId: art.phaseInstanceId,
        phaseName: art.phaseInstance?.phase ?? null,
        artifactId: art.id,
        artifactCode: art.code,
        artifactTitle: art.title,
        artifactVisibility: art.visibility as 'internal' | 'shared',
        prevVersionId: prevVer?.id ?? null,
        prevVersionNo: prevVer?.versionNo ?? 1,
        newVersionId: newVer.id,
        newVersionNo: nextVersionNo,
        changeNote: noteText,
        demoDate,
      });

      await writeActivityEvent(tx, {
        projectId: art.projectId,
        moduleId: art.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'restored_version',
        targetType: 'artifact',
        targetRef: art.code ?? art.key,
        targetId: art.id,
        summary: `Restored ${art.code ?? art.title} from v${targetVersionNo} as ${nextLabel}`,
        visibility: art.visibility as 'internal' | 'shared',
      });

      await writeAuditLog(tx, {
        projectId: art.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'artifact.restore_version',
        entityType: 'artifact',
        entityId: art.id,
        before: { versionNo: prevVer?.versionNo ?? null },
        after: { versionNo: nextVersionNo, restoredFromVersionNo: targetVersionNo, invalidatedCount: inv.invalidatedApprovals.length },
        reason: noteText,
        meta,
      });

      return {
        artifactId: art.id,
        artifactCode: art.code,
        versionId: newVer.id,
        versionNo: nextVersionNo,
        versionLabel: nextLabel,
        restoredFromVersionNo: targetVersionNo,
        kind: newVer.kind,
        invalidatedApprovals: inv.invalidatedApprovals,
        phaseMovedToUnderReview: inv.phaseMovedToUnderReview,
      };
    });
  }

  // ===== POST /api/v1/phases/:id/links/figma =====
  async saveFigmaLink(
    identity: EffectiveIdentity,
    phaseIdOrCode: string,
    body: CreateFigmaLinkBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    const { normalizedUrl, embedUrl } = validateFigmaShareUrl(body.url);

    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const ph = await this.resolvePhaseOrThrow(tx, scope, phaseIdOrCode);
      this.assertCanUploadToContext(identity, scope, ph.projectId, ph.phase as PhaseName, body.visibility);

      const demoDate = await getDemoDateInTx(tx);
      const demoUtc = isoDateToUtcMidnight(demoDate);
      const isNew = !body.artifactId;
      let artId: string;
      let artCode: string | null;
      let artKey: string;
      let prevVerId: string | null = null;
      let prevVerNo = 0;
      let visibility = (body.visibility ?? 'internal') as 'internal' | 'shared';

      if (body.artifactId) {
        const existing = await this.resolveArtifactOrThrow(tx, scope, body.artifactId);
        if (body.version !== undefined && existing.version !== body.version) {
          throw versionConflict(existing.version);
        }
        artId = existing.id;
        artCode = existing.code;
        artKey = existing.key;
        prevVerId = existing.versions[0]?.id ?? null;
        prevVerNo = existing.versions[0]?.versionNo ?? 0;
        visibility = (body.visibility ?? existing.visibility) as 'internal' | 'shared';
      } else {
        const stem = `FIG-${ph.module?.code ?? 'PRJ'}-`;
        const existing = await tx.artifact.findMany({
          where: { projectId: ph.projectId, code: { startsWith: stem } },
          select: { code: true },
        });
        artCode = deriveDocCode(stem, existing.map((e) => e.code));
        artKey = artCode;
        const created = await tx.artifact.create({
          data: {
            projectId: ph.projectId,
            moduleId: ph.moduleId,
            phaseInstanceId: ph.id,
            code: artCode,
            key: artKey,
            type: 'design_file',
            title: body.title,
            status: 'Draft',
            visibility,
            origin: 'manual',
            ownerId: identity.persona?.id ?? null,
            createdBy: identity.persona?.id ?? null,
            data: { url: normalizedUrl, embed_url: embedUrl },
          },
        });
        artId = created.id;
      }

      const nextVersionNo = prevVerNo + 1;
      const nextLabel = `v${nextVersionNo}`;
      const noteText = body.changeNote?.trim() || (isNew ? 'Linked Figma share URL' : 'Updated Figma share URL');

      const newVer = await tx.artifactVersion.create({
        data: {
          artifactId: artId,
          projectId: ph.projectId,
          versionNo: nextVersionNo,
          versionLabel: nextLabel,
          kind: 'figma_link',
          url: normalizedUrl,
          changeNote: noteText,
          effectiveDate: demoUtc,
          createdBy: identity.persona?.id ?? null,
        },
      });

      await tx.artifact.update({
        where: { id: artId },
        data: {
          title: body.title,
          visibility,
          currentVersionId: newVer.id,
          data: { url: normalizedUrl, embed_url: embedUrl },
        },
      });

      const inv = !isNew
        ? await invalidateApprovalsForNewVersion(tx, {
            identity,
            projectId: ph.projectId,
            projectCode: ph.project.code,
            moduleId: ph.moduleId,
            moduleCode: ph.module?.code ?? null,
            phaseInstanceId: ph.id,
            phaseName: ph.phase,
            artifactId: artId,
            artifactCode: artCode,
            artifactTitle: body.title,
            artifactVisibility: visibility,
            prevVersionId: prevVerId,
            prevVersionNo: Math.max(1, prevVerNo),
            newVersionId: newVer.id,
            newVersionNo: nextVersionNo,
            changeNote: noteText,
            demoDate,
          })
        : { reason: '', invalidatedApprovals: [], phaseMovedToUnderReview: false };

      await writeActivityEvent(tx, {
        projectId: ph.projectId,
        moduleId: ph.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: isNew ? 'linked' : 'updated_link',
        targetType: 'artifact',
        targetRef: artCode,
        targetId: artId,
        summary: `${isNew ? 'Added' : 'Updated'} Figma link ${artCode}: ${body.title}`,
        visibility,
      });

      await writeAuditLog(tx, {
        projectId: ph.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: isNew ? 'artifact.figma_link' : 'artifact.new_version',
        entityType: 'artifact',
        entityId: artId,
        before: isNew ? null : { versionNo: prevVerNo },
        after: { versionNo: nextVersionNo, title: body.title, url: normalizedUrl, visibility },
        reason: noteText,
        meta,
      });

      return {
        artifactId: artId,
        artifactCode: artCode,
        artifactKey: artKey,
        title: body.title,
        url: normalizedUrl,
        embedUrl,
        versionId: newVer.id,
        versionNo: nextVersionNo,
        versionLabel: nextLabel,
        visibility,
        invalidatedApprovals: inv.invalidatedApprovals,
        phaseMovedToUnderReview: inv.phaseMovedToUnderReview,
      };
    });
  }

  // ===== PUT /api/v1/phases/:id/environments & DELETE /api/v1/environments/:id =====
  private assertCanEditEnvironment(scope: AccessScope, projectId: string) {
    const role = scope.roleFor(projectId);
    const allowed =
      scope.isAdminNoPersona || role === 'project_manager' || role === 'developer';
    if (!allowed) {
      throw new AppError(403, 'forbidden', 'Only Platform Admin, Project Managers, and Developers can edit environments.');
    }
  }

  async upsertEnvironment(
    identity: EffectiveIdentity,
    phaseIdOrCode: string,
    body: UpsertEnvironmentBody,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    const safeUrl = validateEnvironmentHttpsUrl(body.url);

    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const ph = await this.resolvePhaseOrThrow(tx, scope, phaseIdOrCode);
      this.assertCanEditEnvironment(scope, ph.projectId);

      const existing = await tx.environment.findFirst({
        where: {
          projectId: ph.projectId,
          moduleId: ph.moduleId,
          kind: body.kind,
        },
      });

      const saved = existing
        ? await tx.environment.update({
            where: { id: existing.id },
            data: {
              url: safeUrl,
              notes: body.notes ?? null,
              embeddable: false,
            },
          })
        : await tx.environment.create({
            data: {
              projectId: ph.projectId,
              moduleId: ph.moduleId,
              kind: body.kind,
              url: safeUrl,
              notes: body.notes ?? null,
              embeddable: false,
              createdBy: identity.persona?.id ?? null,
            },
          });

      const demoDate = await getDemoDateInTx(tx);
      await writeActivityEvent(tx, {
        projectId: ph.projectId,
        moduleId: ph.moduleId,
        demoDate,
        actorId: identity.persona?.id ?? null,
        verb: 'updated',
        targetType: 'environment',
        targetRef: body.kind,
        targetId: saved.id,
        summary: `Updated ${body.kind.toUpperCase()} environment URL`,
        visibility: 'internal',
      });

      await writeAuditLog(tx, {
        projectId: ph.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'environment.upsert',
        entityType: 'environment',
        entityId: saved.id,
        before: existing ? { kind: existing.kind, url: existing.url, notes: existing.notes } : null,
        after: { kind: saved.kind, url: saved.url, notes: saved.notes },
        meta,
      });

      return {
        id: saved.id,
        projectId: saved.projectId,
        moduleId: saved.moduleId,
        kind: saved.kind as 'dev' | 'staging' | 'prod',
        url: saved.url,
        notes: saved.notes,
        embeddable: saved.embeddable,
      };
    });
  }

  async deleteEnvironment(
    identity: EffectiveIdentity,
    environmentId: string,
    meta: RequestMeta,
    injectedTx?: Prisma.TransactionClient
  ) {
    return withWriteTx(this.prisma, injectedTx, async (tx) => {
      const scope = await resolveAccessScope(tx as PrismaClient, identity);
      const envRow = assertFoundOrNotFound(
        await tx.environment.findUnique({ where: { id: environmentId } }),
        'Environment not found.'
      );
      scope.assertProject(envRow.projectId);
      if (envRow.moduleId && !scope.canViewModule(envRow.projectId, envRow.moduleId)) {
        throw new AppError(404, 'not_found', 'Environment not found.');
      }
      this.assertCanEditEnvironment(scope, envRow.projectId);

      await tx.environment.delete({ where: { id: envRow.id } });
      await writeAuditLog(tx, {
        projectId: envRow.projectId,
        actorUserId: identity.userId,
        actingPersonId: identity.persona?.id ?? null,
        action: 'environment.delete',
        entityType: 'environment',
        entityId: envRow.id,
        before: { kind: envRow.kind, url: envRow.url },
        after: null,
        meta,
      });
      return { deletedId: envRow.id };
    });
  }
}
