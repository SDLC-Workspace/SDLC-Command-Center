import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Prisma, PrismaClient } from '@prisma/client';
import { seedBundleSchema, type SeedBundle } from './schema.js';
import { dateToUtcStartIso } from '../modules/seed/normalize.js';
import { createSupabaseStorageAdapter, type StorageProvider } from '../modules/files/storage.js';
import { SYSTEM_DOCUMENT_TEMPLATES, SYSTEM_STRUCTURE_TEMPLATES } from './systemTemplates.js';

export interface LoadSeedOptions {
  prisma: PrismaClient;
  bundlePath: string;
  parseReportPath?: string;
  resetDemoData?: boolean;
  storage?: StorageProvider;
}

export interface LoadSeedResult {
  seedRunId: string;
  sha256: string;
  insertedCounts: Record<string, number>;
  tableCounts: Record<string, number>;
  businessChecksum: string;
}

function toDate(dateStr: string | null | undefined): Date | null {
  if (!dateStr) return null;
  return new Date(dateToUtcStartIso(dateStr));
}

function extractModuleAndPhase(
  ref: string,
  moduleByCode: Map<string, string>,
  phaseByCode: Map<string, string>
): { targetType: string; targetId: string | null } {
  const m = ref.match(/^([A-Z]+)-P(\d+)$/);
  if (m) {
    const pid = phaseByCode.get(ref);
    if (pid) return { targetType: 'phase_instance', targetId: pid };
  }
  const modId = moduleByCode.get(ref);
  if (modId) return { targetType: 'module', targetId: modId };
  return { targetType: 'phase_instance', targetId: null };
}

/**
 * Computes a deterministic checksum over core business rows/columns so two consecutive
 * runs of loadSeedBundle() prove zero data drift.
 */
async function computeBusinessChecksum(prisma: PrismaClient): Promise<string> {
  const rows = await prisma.$queryRaw<Array<{ chk: string }>>`
    SELECT encode(sha256(convert_to(
      concat_ws('|',
        (SELECT COALESCE(string_agg(concat_ws(':', code, status, coalesce(due_date::text,''), coalesce(completed_at::text,'')), ',' ORDER BY code), '') FROM public.tasks),
        (SELECT COALESCE(string_agg(concat_ws(':', code, status, coalesce(planned_end::text,'')), ',' ORDER BY code), '') FROM public.phase_instances),
        (SELECT COALESCE(string_agg(concat_ws(':', code, is_met::text), ',' ORDER BY code), '') FROM public.exit_criteria),
        (SELECT COALESCE(string_agg(concat_ws(':', code, status), ',' ORDER BY code), '') FROM public.approval_requests),
        (SELECT COALESCE(string_agg(concat_ws(':', code, status, severity, shared_with_client::text), ',' ORDER BY code), '') FROM public.alerts),
        (SELECT COALESCE(string_agg(concat_ws(':', code, visibility), ',' ORDER BY code), '') FROM public.comments),
        (SELECT COALESCE(string_agg(concat_ws(':', code, type, status, visibility), ',' ORDER BY code), '') FROM public.artifacts),
        (SELECT count(*)::text FROM public.activity_events),
        (SELECT count(*)::text FROM public.phase_events),
        (SELECT count(*)::text FROM public.task_events),
        (SELECT count(*)::text FROM public.alert_events),
        (SELECT count(*)::text FROM public.document_chunks)
      ),
      'UTF8'
    )), 'hex') AS chk
  `;
  return rows[0].chk;
}

export async function getAllPublicTableCounts(prisma: PrismaClient): Promise<Record<string, number>> {
  const rows = await prisma.$queryRaw<Array<{ table_name: string; row_count: number }>>`
    SELECT
      t.tablename AS table_name,
      (xpath('/row/cnt/text()', query_to_xml(format('SELECT count(*) AS cnt FROM public.%I', t.tablename), false, true, '')))[1]::text::int AS row_count
    FROM pg_tables t
    WHERE t.schemaname = 'public'
    ORDER BY t.tablename
  `;
  return Object.fromEntries(rows.map((r) => [r.table_name, r.row_count]));
}

async function createManyChunked<T>(
  rows: T[],
  batchSize: number,
  fn: (chunk: T[]) => Promise<{ count: number }>
): Promise<number> {
  let total = 0;
  for (let i = 0; i < rows.length; i += batchSize) {
    const res = await fn(rows.slice(i, i + batchSize));
    total += res.count;
  }
  return total;
}

/**
 * Idempotent, batched seed loader that reads ONLY the committed seed-bundle.json.
 * Never touches docs/kb. Safe for deployed Render runtime and Step 7 Reset demo data.
 */
export async function loadSeedBundle(options: LoadSeedOptions): Promise<LoadSeedResult> {
  const { prisma, bundlePath, parseReportPath, resetDemoData = false } = options;

  const rawBundleText = fs.readFileSync(bundlePath, 'utf8');
  const sha256 = createHash('sha256').update(rawBundleText, 'utf8').digest('hex');
  const bundle: SeedBundle = seedBundleSchema.parse(JSON.parse(rawBundleText));

  let unparsedRows: unknown = [];
  if (parseReportPath && fs.existsSync(parseReportPath)) {
    const pr = JSON.parse(fs.readFileSync(parseReportPath, 'utf8')) as {
      report?: Array<{ rejected: number; file: string; notes: string[] }>;
    };
    unparsedRows = (pr.report ?? []).filter((r) => r.rejected > 0);
  }

  const seedRun = await prisma.seedRun.create({
    data: {
      status: 'running',
      stats: { bundleSha256: sha256, mode: resetDemoData ? 'reset' : 'upsert' },
      unparsedRows: unparsedRows as Prisma.InputJsonValue,
    },
  });

  const inserted: Record<string, number> = {};
  const record = (k: string, n: number) => {
    if (n > 0) inserted[k] = (inserted[k] ?? 0) + n;
  };

  try {
    const runPopulate = async (db: PrismaClient | Prisma.TransactionClient) => {
    // 1. Ensure demo_date setting exists
    await db.$executeRaw`
      INSERT INTO public.app_settings (key, value)
      VALUES ('demo_date', ${JSON.stringify(bundle.demoDate)}::jsonb)
      ON CONFLICT (key) DO NOTHING
    `;

    // 2. People (never create users rows; leave auth_user_id untouched)
    record(
      'people',
      (
        await db.person.createMany({
          data: bundle.people.map((p) => ({
            code: p.code,
            displayName: p.displayName,
            email: p.email,
            organisationName: p.organisationName,
            jobTitle: p.jobTitle,
            defaultRoleLabel: p.defaultRoleLabel,
            platformSide: p.platformSide,
          })),
          skipDuplicates: true,
        })
      ).count
    );
    const peopleRows = await db.person.findMany({ select: { id: true, code: true, displayName: true } });
    const personIdByCode = new Map<string, string>();
    const personIdByName = new Map<string, string>();
    for (const p of peopleRows) {
      if (p.code) personIdByCode.set(p.code, p.id);
      personIdByName.set(p.displayName, p.id);
    }
    const pId = (name: string | null | undefined): string | null => {
      if (!name) return null;
      const found = personIdByName.get(name);
      if (!found) throw new Error(`Missing person id for name "${name}"`);
      return found;
    };

    // 3. Clients
    record(
      'clients',
      (
        await db.client.createMany({
          data: bundle.clients.map((c) => ({
            code: c.code,
            name: c.name,
            slug: c.slug,
            industry: c.industry,
            status: c.status,
            relationshipOwnerId: pId(c.relationshipOwnerName),
            notes: c.notes,
            isStub: c.isStub,
          })),
          skipDuplicates: true,
        })
      ).count
    );
    const clientRows = await db.client.findMany({ select: { id: true, code: true } });
    const clientIdByCode = new Map<string, string>();
    for (const c of clientRows) if (c.code) clientIdByCode.set(c.code, c.id);

    // 4. Projects
    record(
      'projects',
      (
        await db.project.createMany({
          data: bundle.projects.map((pr) => {
            const clientId = clientIdByCode.get(pr.clientCode);
            if (!clientId) throw new Error(`Missing client id for "${pr.clientCode}"`);
            return {
              code: pr.code,
              clientId,
              name: pr.name,
              vendorName: pr.vendorName,
              status: pr.status,
              startDate: toDate(pr.startDate),
              targetEndDate: toDate(pr.targetEndDate),
              hypercareEndDate: toDate(pr.hypercareEndDate),
              closureReportDate: toDate(pr.closureReportDate),
              vendorSponsorId: pId(pr.vendorSponsorName),
              clientSponsorId: pId(pr.clientSponsorName),
              projectManagerId: pId(pr.projectManagerName),
              contractSummary: pr.contractSummary,
              budgetTotalUsd: pr.budgetTotalUsd !== null ? new Prisma.Decimal(pr.budgetTotalUsd) : null,
              isStub: pr.isStub,
              isSampleData: true,
              settings: pr.settings as Prisma.InputJsonValue,
            };
          }),
          skipDuplicates: true,
        })
      ).count
    );
    const projectRows = await db.project.findMany({ select: { id: true, code: true } });
    const projectIdByCode = new Map(projectRows.map((r) => [r.code, r.id]));
    const prId = (code: string): string => {
      const id = projectIdByCode.get(code);
      if (!id) throw new Error(`Missing project id for "${code}"`);
      return id;
    };

    // 5. Project members
    record(
      'project_members',
      (
        await db.projectMember.createMany({
          data: bundle.projectMembers.map((pm) => {
            const personId = personIdByCode.get(pm.personCode);
            if (!personId) throw new Error(`Missing person id for member "${pm.personCode}"`);
            return { projectId: prId(pm.projectCode), personId, role: pm.role, status: 'active' };
          }),
          skipDuplicates: true,
        })
      ).count
    );

    // 6. Categories
    record(
      'categories',
      (
        await db.category.createMany({
          data: bundle.categories.map((cat) => ({
            projectId: prId(cat.projectCode),
            code: cat.code,
            name: cat.name,
            sortOrder: cat.sortOrder,
          })),
          skipDuplicates: true,
        })
      ).count
    );
    const categoryRows = await db.category.findMany({ select: { id: true, code: true } });
    const categoryIdByCode = new Map<string, string>();
    for (const c of categoryRows) if (c.code) categoryIdByCode.set(c.code, c.id);

    // 7. Modules
    record(
      'modules',
      (
        await db.module.createMany({
          data: bundle.modules.map((m) => ({
            projectId: prId(m.projectCode),
            categoryId: categoryIdByCode.get(m.categoryCode) ?? null,
            code: m.code,
            name: m.name,
            priority: m.priority,
            targetReleaseCode: m.targetReleaseCode,
            ownerId: pId(m.ownerName),
            health: m.health,
            sortOrder: m.sortOrder,
          })),
          skipDuplicates: true,
        })
      ).count
    );
    const moduleRows = await db.module.findMany({ select: { id: true, code: true } });
    const moduleIdByCode = new Map<string, string>();
    for (const m of moduleRows) if (m.code) moduleIdByCode.set(m.code, m.id);

    // 8. Module dependencies
    record(
      'module_dependencies',
      (
        await db.moduleDependency.createMany({
          data: bundle.moduleDependencies.map((md) => {
            const fromModuleId = moduleIdByCode.get(md.fromModuleCode);
            const toModuleId = moduleIdByCode.get(md.toModuleCode);
            if (!fromModuleId || !toModuleId) throw new Error(`Missing module dep ${md.fromModuleCode} -> ${md.toModuleCode}`);
            return { projectId: prId(md.projectCode), fromModuleId, toModuleId, kind: 'depends_on' };
          }),
          skipDuplicates: true,
        })
      ).count
    );

    // 9. Exit criteria templates (system scope, idempotent lookup by phase+sort_order)
    const existingTpls = await db.exitCriteriaTemplate.findMany({
      where: { scope: 'system', projectId: null },
      select: { phase: true, sortOrder: true },
    });
    const tplKeySet = new Set(existingTpls.map((t) => `${t.phase}:${t.sortOrder}`));
    const missingTpls = bundle.exitCriteriaTemplates
      .filter((t) => !tplKeySet.has(`${t.phase}:${t.sortOrder}`))
      .map((t) => ({
        scope: 'system',
        projectId: null,
        phase: t.phase,
        title: t.title,
        kind: 'manual',
        required: t.required,
        sortOrder: t.sortOrder,
      }));
    if (missingTpls.length > 0) {
      record('exit_criteria_templates', (await db.exitCriteriaTemplate.createMany({ data: missingTpls })).count);
    }

    // 9b. System structure templates (idempotent by scope='system' + name)
    const existingStructTpls = await db.structureTemplate.findMany({
      where: { scope: 'system' },
      select: { name: true },
    });
    const structTplNames = new Set(existingStructTpls.map((t) => t.name.toLowerCase()));
    const missingStructTpls = SYSTEM_STRUCTURE_TEMPLATES
      .filter((t) => !structTplNames.has(t.name.toLowerCase()))
      .map((t) => ({
        name: t.name,
        description: t.description,
        scope: 'system',
        structure: { categories: t.categories } as unknown as Prisma.InputJsonValue,
      }));
    if (missingStructTpls.length > 0) {
      record('structure_templates', (await db.structureTemplate.createMany({ data: missingStructTpls })).count);
    }

    // 9c. System document templates (idempotent by scope='system' + docType)
    const existingDocTpls = await db.documentTemplate.findMany({
      where: { scope: 'system', projectId: null },
      select: { docType: true },
    });
    const docTplTypes = new Set(existingDocTpls.map((t) => t.docType));
    const missingDocTpls = SYSTEM_DOCUMENT_TEMPLATES
      .filter((t) => !docTplTypes.has(t.docType))
      .map((t) => ({
        projectId: null,
        code: t.code,
        docType: t.docType,
        name: t.name,
        scope: 'system',
        structure: {
          usedFor: t.usedFor,
          description: t.description,
          markdown: t.markdown,
        } as Prisma.InputJsonValue,
        templateVersion: 1,
      }));
    if (missingDocTpls.length > 0) {
      record('document_templates', (await db.documentTemplate.createMany({ data: missingDocTpls })).count);
    }

    // 10. Phase instances (70 module + 1 project-level Planning)
    record(
      'phase_instances',
      (
        await db.phaseInstance.createMany({
          data: bundle.phaseInstances.map((ph) => ({
            projectId: prId(ph.projectCode),
            moduleId: ph.moduleCode ? moduleIdByCode.get(ph.moduleCode) ?? null : null,
            code: ph.code,
            phase: ph.phase,
            phaseNo: ph.phaseNo,
            iteration: ph.iteration,
            status: ph.status,
            plannedStart: toDate(ph.plannedStart),
            plannedEnd: toDate(ph.plannedEnd),
            actualStart: toDate(ph.actualStart),
            actualEnd: toDate(ph.actualEnd),
            note: ph.note,
          })),
          skipDuplicates: true,
        })
      ).count
    );
    const phaseRows = await db.phaseInstance.findMany({ select: { id: true, code: true } });
    const phaseIdByCode = new Map<string, string>();
    for (const ph of phaseRows) if (ph.code) phaseIdByCode.set(ph.code, ph.id);

    // 11. Exit criteria
    record(
      'exit_criteria',
      await createManyChunked(
        bundle.exitCriteria.map((ec) => {
          const phaseInstanceId = phaseIdByCode.get(ec.phaseCode);
          if (!phaseInstanceId) throw new Error(`Missing phase for criterion ${ec.code}`);
          return {
            projectId: prId(ec.projectCode),
            phaseInstanceId,
            code: ec.code,
            position: ec.position,
            text: ec.text,
            isMet: ec.isMet,
            metSource: ec.metSource,
            metAt: ec.metAtIso ? new Date(ec.metAtIso) : null,
            sortOrder: ec.position,
          };
        }),
        200,
        (chunk) => db.exitCriterion.createMany({ data: chunk, skipDuplicates: true })
      )
    );

    // 12. Phase events
    const existingPhaseEvents = await db.phaseEvent.findMany({
      select: { phaseInstanceId: true, eventDate: true, status: true, note: true },
    });
    const peKeys = new Set(
      existingPhaseEvents.map((e) => `${e.phaseInstanceId}|${e.eventDate.toISOString().slice(0, 10)}|${e.status ?? ''}|${e.note ?? ''}`)
    );
    const missingPhaseEvents: Prisma.PhaseEventCreateManyInput[] = [];
    for (const ev of bundle.phaseEvents) {
      const phaseInstanceId = phaseIdByCode.get(ev.phaseCode)!;
      const k = `${phaseInstanceId}|${ev.eventDate}|${ev.status ?? ''}|${ev.note ?? ''}`;
      if (!peKeys.has(k)) {
        missingPhaseEvents.push({
          projectId: prId(ev.projectCode),
          phaseInstanceId,
          eventDate: toDate(ev.eventDate)!,
          status: ev.status,
          note: ev.note,
        });
        peKeys.add(k);
      }
    }
    if (missingPhaseEvents.length > 0) {
      record(
        'phase_events',
        await createManyChunked(missingPhaseEvents, 200, (chunk) => db.phaseEvent.createMany({ data: chunk }))
      );
    }

    // 13. Artifacts (351 rows across 12 types)
    record(
      'artifacts',
      await createManyChunked(
        bundle.artifacts.map((a) => ({
          projectId: prId(a.projectCode),
          moduleId: a.moduleCode ? moduleIdByCode.get(a.moduleCode) ?? null : null,
          phaseInstanceId: a.phaseCode ? phaseIdByCode.get(a.phaseCode) ?? null : null,
          code: a.code,
          type: a.type,
          key: a.key,
          title: a.title,
          status: a.status,
          priority: a.priority,
          severity: a.severity,
          ownerId: pId(a.ownerName),
          visibility: a.visibility,
          origin: a.origin,
          data: a.data as Prisma.InputJsonValue,
        })),
        200,
        (chunk) => db.artifact.createMany({ data: chunk, skipDuplicates: true })
      )
    );
    const artRows = await db.artifact.findMany({ select: { id: true, code: true, currentVersionId: true } });
    const artifactIdByCode = new Map<string, string>();
    const currentVerByArtifactId = new Map<string, string | null>();
    for (const a of artRows) {
      if (a.code) artifactIdByCode.set(a.code, a.id);
      currentVerByArtifactId.set(a.id, a.currentVersionId);
    }

    // 14. Artifact versions (immutable) & batch-set current_version_id where null
    record(
      'artifact_versions',
      await createManyChunked(
        bundle.artifactVersions.map((av) => {
          const artifactId = artifactIdByCode.get(av.artifactCode);
          if (!artifactId) throw new Error(`Missing artifact for version ${av.artifactCode} v${av.versionNo}`);
          return {
            artifactId,
            projectId: prId(av.projectCode),
            versionNo: av.versionNo,
            versionLabel: av.versionLabel,
            kind: av.kind,
            contentMarkdown: av.contentMarkdown,
            changeNote: av.changeNote,
            effectiveDate: toDate(av.effectiveDate),
            createdBy: pId(av.createdByName),
          };
        }),
        50,
        (chunk) => db.artifactVersion.createMany({ data: chunk, skipDuplicates: true })
      )
    );
    const verRows = await db.artifactVersion.findMany({ select: { id: true, artifactId: true, versionNo: true } });
    const versionIdByArtAndNo = new Map<string, string>();
    for (const v of verRows) versionIdByArtAndNo.set(`${v.artifactId}:${v.versionNo}`, v.id);

    const pendingCurrentUpdates: Array<{ artifactId: string; versionId: string }> = [];
    for (const av of bundle.artifactVersions) {
      if (!av.isCurrent) continue;
      const artifactId = artifactIdByCode.get(av.artifactCode)!;
      if (!currentVerByArtifactId.get(artifactId)) {
        const versionId = versionIdByArtAndNo.get(`${artifactId}:${av.versionNo}`)!;
        pendingCurrentUpdates.push({ artifactId, versionId });
        currentVerByArtifactId.set(artifactId, versionId);
      }
    }
    if (pendingCurrentUpdates.length > 0) {
      const valueTuples = pendingCurrentUpdates.map((u) => Prisma.sql`(${u.artifactId}::uuid, ${u.versionId}::uuid)`);
      await db.$executeRaw(Prisma.sql`
        UPDATE public.artifacts AS a
        SET current_version_id = v.version_id
        FROM (VALUES ${Prisma.join(valueTuples)}) AS v(artifact_id, version_id)
        WHERE a.id = v.artifact_id AND a.current_version_id IS NULL
      `);
    }

    // 15. Document chunks (514 heading chunks for Postgres FTS)
    record(
      'document_chunks',
      await createManyChunked(
        bundle.documentChunks.map((ch) => {
          const artifactId = artifactIdByCode.get(ch.artifactCode)!;
          const artifactVersionId = versionIdByArtAndNo.get(`${artifactId}:${ch.versionNo}`)!;
          return {
            artifactVersionId,
            projectId: prId(ch.projectCode),
            moduleId: ch.moduleCode ? moduleIdByCode.get(ch.moduleCode) ?? null : null,
            headingPath: ch.headingPath,
            chunkIndex: ch.chunkIndex,
            text: ch.text,
            visibility: ch.visibility,
          };
        }),
        150,
        (chunk) => db.documentChunk.createMany({ data: chunk, skipDuplicates: true })
      )
    );

    // 16. Artifact links
    record(
      'artifact_links',
      await createManyChunked(
        bundle.artifactLinks.map((al) => {
          const fromArtifactId = artifactIdByCode.get(al.fromArtifactCode);
          const toArtifactId = artifactIdByCode.get(al.toArtifactCode);
          if (!fromArtifactId || !toArtifactId) {
            throw new Error(`Missing artifact link endpoint: ${al.fromArtifactCode} -> ${al.toArtifactCode}`);
          }
          return { projectId: prId(al.projectCode), fromArtifactId, toArtifactId, linkType: al.linkType };
        }),
        200,
        (chunk) => db.artifactLink.createMany({ data: chunk, skipDuplicates: true })
      )
    );

    // 17. Tasks
    record(
      'tasks',
      await createManyChunked(
        bundle.tasks.map((t) => {
          const phaseInstanceId = phaseIdByCode.get(t.phaseCode);
          if (!phaseInstanceId) throw new Error(`Missing phase for task ${t.code}`);
          return {
            projectId: prId(t.projectCode),
            moduleId: t.moduleCode ? moduleIdByCode.get(t.moduleCode) ?? null : null,
            phaseInstanceId,
            code: t.code,
            title: t.title,
            description: t.description,
            assigneeId: pId(t.assigneeName),
            reviewerId: pId(t.reviewerName),
            priority: t.priority,
            status: t.status,
            startDate: toDate(t.startDate),
            dueDate: toDate(t.dueDate),
            completedAt: toDate(t.completedAt),
            estHours: t.estHours !== null ? new Prisma.Decimal(t.estHours) : null,
            actHours: t.actHours !== null ? new Prisma.Decimal(t.actHours) : null,
            acceptance: t.acceptance,
            deliverables: t.deliverables,
            note: t.note,
            visibility: t.visibility,
            sortOrder: t.sortOrder,
          };
        }),
        200,
        (chunk) => db.task.createMany({ data: chunk, skipDuplicates: true })
      )
    );
    const taskRows = await db.task.findMany({ select: { id: true, code: true } });
    const taskIdByCode = new Map<string, string>();
    for (const t of taskRows) if (t.code) taskIdByCode.set(t.code, t.id);

    // 18. Task dependencies & task->requirement links
    record(
      'task_dependencies',
      (
        await db.taskDependency.createMany({
          data: bundle.taskDependencies.map((td) => {
            const taskId = taskIdByCode.get(td.taskCode);
            const dependsOnTaskId = taskIdByCode.get(td.dependsOnTaskCode);
            if (!taskId || !dependsOnTaskId) throw new Error(`Missing task dep ${td.taskCode} -> ${td.dependsOnTaskCode}`);
            return { projectId: prId(td.projectCode), taskId, dependsOnTaskId };
          }),
          skipDuplicates: true,
        })
      ).count
    );
    record(
      'task_artifact_links',
      (
        await db.taskArtifactLink.createMany({
          data: bundle.taskArtifactLinks.map((tal) => {
            const taskId = taskIdByCode.get(tal.taskCode);
            const artifactId = artifactIdByCode.get(tal.artifactCode);
            if (!taskId || !artifactId) throw new Error(`Missing task_artifact_link ${tal.taskCode} -> ${tal.artifactCode}`);
            return { projectId: prId(tal.projectCode), taskId, artifactId, linkType: tal.linkType };
          }),
          skipDuplicates: true,
        })
      ).count
    );

    // 19. Task events
    const existingTaskEvents = await db.taskEvent.findMany({
      select: { taskId: true, eventDate: true, eventType: true, note: true },
    });
    const teKeys = new Set(
      existingTaskEvents.map((e) => `${e.taskId}|${e.eventDate.toISOString().slice(0, 10)}|${e.eventType}|${e.note ?? ''}`)
    );
    const missingTaskEvents: Prisma.TaskEventCreateManyInput[] = [];
    for (const te of bundle.taskEvents) {
      const taskId = taskIdByCode.get(te.taskCode)!;
      const k = `${taskId}|${te.eventDate}|${te.eventType}|${te.note ?? ''}`;
      if (!teKeys.has(k)) {
        missingTaskEvents.push({
          projectId: prId(te.projectCode),
          taskId,
          eventDate: toDate(te.eventDate)!,
          eventType: te.eventType,
          actorId: pId(te.actorName),
          note: te.note,
        });
        teKeys.add(k);
      }
    }
    if (missingTaskEvents.length > 0) {
      record(
        'task_events',
        await createManyChunked(missingTaskEvents, 200, (chunk) => db.taskEvent.createMany({ data: chunk }))
      );
    }

    // 20. Approvals (+ approvers + decisions)
    record(
      'approval_requests',
      (
        await db.approvalRequest.createMany({
          data: bundle.approvals.map((ap) => ({
            projectId: prId(ap.projectCode),
            phaseInstanceId: phaseIdByCode.get(ap.phaseCode)!,
            code: ap.code,
            kind: ap.kind,
            approvalTypeLabel: ap.approvalTypeLabel,
            status: ap.status,
            visibility: ap.visibility,
            requestedDate: toDate(ap.requestedDate),
            requestedAt: ap.requestedDate
              ? new Date(dateToUtcStartIso(ap.requestedDate))
              : new Date(dateToUtcStartIso(bundle.demoDate)),
            decidedDate: toDate(ap.decidedDate),
            decidedAt: ap.decidedDate ? new Date(dateToUtcStartIso(ap.decidedDate)) : null,
            closedAt: ap.decidedDate && ap.status !== 'pending' ? new Date(dateToUtcStartIso(ap.decidedDate)) : null,
            note: ap.note,
          })),
          skipDuplicates: true,
        })
      ).count
    );
    const apprRows = await db.approvalRequest.findMany({ select: { id: true, code: true } });
    const apprIdByCode = new Map<string, string>();
    for (const a of apprRows) if (a.code) apprIdByCode.set(a.code, a.id);

    record(
      'approval_approvers',
      (
        await db.approvalApprover.createMany({
          data: bundle.approvals.map((ap) => ({
            approvalRequestId: apprIdByCode.get(ap.code)!,
            personId: pId(ap.approverName)!,
          })),
          skipDuplicates: true,
        })
      ).count
    );

    const existingDecs = await db.approvalDecision.findMany({
      select: { approvalRequestId: true, approverId: true },
    });
    const decKeys = new Set(existingDecs.map((d) => `${d.approvalRequestId}:${d.approverId}`));
    const missingDecs: Prisma.ApprovalDecisionCreateManyInput[] = [];
    for (const ap of bundle.approvals) {
      if (ap.status !== 'approved' && ap.status !== 'acknowledged') continue;
      const approvalRequestId = apprIdByCode.get(ap.code)!;
      const approverId = pId(ap.approverName)!;
      const k = `${approvalRequestId}:${approverId}`;
      if (!decKeys.has(k)) {
        missingDecs.push({
          approvalRequestId,
          approverId,
          decision: ap.status === 'acknowledged' ? 'acknowledge' : 'approve',
          comment: ap.note,
          decidedDate: toDate(ap.decidedDate),
          decidedAt: ap.decidedDate
            ? new Date(dateToUtcStartIso(ap.decidedDate))
            : new Date(dateToUtcStartIso(bundle.demoDate)),
        });
        decKeys.add(k);
      }
    }
    if (missingDecs.length > 0) {
      record('approval_decisions', (await db.approvalDecision.createMany({ data: missingDecs })).count);
    }

    // 21. Comments (two-pass for parent_comment_id)
    record(
      'comments',
      (
        await db.comment.createMany({
          data: bundle.comments.map((cm) => {
            const { targetType, targetId } = extractModuleAndPhase(cm.ref, moduleIdByCode, phaseIdByCode);
            return {
              projectId: prId(cm.projectCode),
              code: cm.code,
              targetType,
              targetId: targetId ?? prId(cm.projectCode),
              authorId: pId(cm.authorName),
              body: cm.body,
              visibility: cm.visibility,
              postedDate: toDate(cm.postedDate),
            };
          }),
          skipDuplicates: true,
        })
      ).count
    );
    const commentRows = await db.comment.findMany({ select: { id: true, code: true, parentCommentId: true } });
    const commentIdByCode = new Map<string, string>();
    const commentParentById = new Map<string, string | null>();
    for (const c of commentRows) {
      if (c.code) commentIdByCode.set(c.code, c.id);
      commentParentById.set(c.id, c.parentCommentId);
    }
    const parentUpdates: Array<{ childId: string; parentId: string }> = [];
    for (const cm of bundle.comments) {
      if (!cm.parentCode) continue;
      const childId = commentIdByCode.get(cm.code)!;
      const parentId = commentIdByCode.get(cm.parentCode);
      if (!parentId) throw new Error(`Missing parent comment ${cm.parentCode} for ${cm.code}`);
      if (!commentParentById.get(childId)) {
        parentUpdates.push({ childId, parentId });
      }
    }
    if (parentUpdates.length > 0) {
      const valueTuples = parentUpdates.map((u) => Prisma.sql`(${u.childId}::uuid, ${u.parentId}::uuid)`);
      await db.$executeRaw(Prisma.sql`
        UPDATE public.comments AS c
        SET parent_comment_id = v.parent_id
        FROM (VALUES ${Prisma.join(valueTuples)}) AS v(child_id, parent_id)
        WHERE c.id = v.child_id AND c.parent_comment_id IS NULL
      `);
    }

    // 22. Alert rule configs, Alerts, Alert events
    record(
      'alert_rule_configs',
      (
        await db.alertRuleConfig.createMany({
          data: bundle.alertRuleConfigs.map((rc) => ({
            projectId: prId(rc.projectCode),
            ruleKey: rc.ruleKey,
            enabled: rc.enabled,
            params: rc.params as Prisma.InputJsonValue,
          })),
          skipDuplicates: true,
        })
      ).count
    );
    record(
      'alerts',
      (
        await db.alert.createMany({
          data: bundle.alerts.map((al) => ({
            projectId: prId(al.projectCode),
            moduleId: al.moduleCode ? moduleIdByCode.get(al.moduleCode) ?? null : null,
            phaseInstanceId: al.phaseCode ? phaseIdByCode.get(al.phaseCode) ?? null : null,
            code: al.code,
            ruleKey: al.ruleKey,
            fingerprint: al.fingerprint,
            subjectRef: al.subjectRef,
            severity: al.severity,
            status: al.status,
            title: al.title,
            detail: { kb_state: al.kbState, message: al.title },
            recommendedAction: al.recommendedAction,
            assignedTo: pId(al.assigneeName),
            sharedWithClient: al.sharedWithClient,
            aiText: al.aiText,
            raisedDate: toDate(al.raisedDate),
            resolvedAt: al.status === 'resolved' ? new Date(dateToUtcStartIso(al.raisedDate)) : null,
            resolvedReason: al.status === 'resolved' ? 'user' : null,
          })),
          skipDuplicates: true,
        })
      ).count
    );
    const alertRows = await db.alert.findMany({ select: { id: true, code: true } });
    const alertIdByCode = new Map<string, string>();
    for (const a of alertRows) if (a.code) alertIdByCode.set(a.code, a.id);

    const existingAlertEvents = await db.alertEvent.findMany({
      select: { alertId: true, eventDate: true, eventType: true, actorLabel: true },
    });
    const aeKeys = new Set(
      existingAlertEvents.map((e) => `${e.alertId}|${e.eventDate.toISOString().slice(0, 10)}|${e.eventType}|${e.actorLabel ?? ''}`)
    );
    const missingAlertEvents: Prisma.AlertEventCreateManyInput[] = [];
    for (const al of bundle.alerts) {
      const alertId = alertIdByCode.get(al.code)!;
      const projectId = prId(al.projectCode);
      for (const ev of al.events) {
        const k = `${alertId}|${ev.eventDate}|${ev.eventType}|${ev.actorLabel}`;
        if (!aeKeys.has(k)) {
          missingAlertEvents.push({
            projectId,
            alertId,
            eventDate: toDate(ev.eventDate)!,
            eventType: ev.eventType,
            actorLabel: ev.actorLabel,
            actorId: personIdByName.get(ev.actorLabel) ?? null,
          });
          aeKeys.add(k);
        }
      }
    }
    if (missingAlertEvents.length > 0) {
      record('alert_events', (await db.alertEvent.createMany({ data: missingAlertEvents })).count);
    }

    // 23. Governance tables (all internal except meetings honoring KB visibility)
    record(
      'risks',
      (
        await db.risk.createMany({
          data: bundle.risks.map((r) => ({
            projectId: prId(r.projectCode),
            code: r.code,
            title: r.title,
            probability: r.probability,
            impact: r.impact,
            score: r.score,
            ownerId: pId(r.ownerName),
            mitigation: r.mitigation,
            status: r.status,
            raisedDate: toDate(r.raisedDate),
            visibility: 'internal',
          })),
          skipDuplicates: true,
        })
      ).count
    );
    const riskRows = await db.risk.findMany({ select: { id: true, code: true } });
    const riskIdByCode = new Map<string, string>();
    for (const r of riskRows) if (r.code) riskIdByCode.set(r.code, r.id);
    const riskModuleRows: Prisma.RiskModuleCreateManyInput[] = [];
    for (const r of bundle.risks) {
      const riskId = riskIdByCode.get(r.code)!;
      for (const mc of r.moduleCodes) {
        const moduleId = moduleIdByCode.get(mc);
        if (moduleId) riskModuleRows.push({ riskId, moduleId });
      }
    }
    record('risk_modules', (await db.riskModule.createMany({ data: riskModuleRows, skipDuplicates: true })).count);

    record(
      'decisions',
      (
        await db.decision.createMany({
          data: bundle.decisions.map((d) => ({
            projectId: prId(d.projectCode),
            code: d.code,
            decisionDate: toDate(d.decisionDate),
            topic: d.topic,
            decision: d.decision,
            rationale: d.rationale,
            decidedBy: pId(d.decidedByName),
            status: d.status,
            visibility: 'internal',
          })),
          skipDuplicates: true,
        })
      ).count
    );

    record(
      'budget_lines',
      (
        await db.budgetLine.createMany({
          data: bundle.budgetLines.map((b) => ({
            projectId: prId(b.projectCode),
            code: b.code,
            area: b.area,
            plannedUsd: new Prisma.Decimal(b.plannedUsd),
            spentUsd: new Prisma.Decimal(b.spentUsd),
            committedUsd: new Prisma.Decimal(b.committedUsd),
            notes: b.notes,
            sortOrder: b.sortOrder,
            visibility: 'internal',
          })),
          skipDuplicates: true,
        })
      ).count
    );

    record(
      'meeting_records',
      (
        await db.meetingRecord.createMany({
          data: bundle.meetings.map((mt) => ({
            projectId: prId(mt.projectCode),
            code: mt.code,
            title: mt.title,
            meetingDate: toDate(mt.meetingDate),
            kind: mt.kind,
            summary: mt.summary,
            actions: mt.actions,
            visibility: mt.visibility,
          })),
          skipDuplicates: true,
        })
      ).count
    );
    const meetingRows = await db.meetingRecord.findMany({ select: { id: true, code: true } });
    const meetingIdByCode = new Map<string, string>();
    for (const m of meetingRows) if (m.code) meetingIdByCode.set(m.code, m.id);
    const mpRows: Prisma.MeetingParticipantCreateManyInput[] = [];
    for (const mt of bundle.meetings) {
      const meetingId = meetingIdByCode.get(mt.code)!;
      for (const pn of mt.participantNames) {
        mpRows.push({ meetingId, personId: pId(pn)! });
      }
    }
    record('meeting_participants', (await db.meetingParticipant.createMany({ data: mpRows, skipDuplicates: true })).count);

    record(
      'slo_measures',
      (
        await db.sloMeasure.createMany({
          data: bundle.sloMeasures.map((slo) => ({
            projectId: prId(slo.projectCode),
            moduleId: slo.moduleCode ? moduleIdByCode.get(slo.moduleCode) ?? null : null,
            code: slo.code,
            metricName: slo.metricName,
            targetValue: slo.targetValue,
            actualValue: slo.actualValue,
            status: slo.status,
            notes: slo.notes,
            visibility: 'internal',
          })),
          skipDuplicates: true,
        })
      ).count
    );

    record(
      'maintenance_requests',
      (
        await db.maintenanceRequest.createMany({
          data: bundle.maintenanceRequests.map((mr) => ({
            projectId: prId(mr.projectCode),
            moduleId: mr.moduleCode ? moduleIdByCode.get(mr.moduleCode) ?? null : null,
            code: mr.code,
            title: mr.title,
            status: mr.status,
            requestedBy: pId(mr.requestedByName),
            requestedDate: toDate(mr.requestedDate),
            resolvedDate: toDate(mr.resolvedDate),
            description: mr.description,
            visibility: 'internal',
          })),
          skipDuplicates: true,
        })
      ).count
    );

    record(
      'milestones',
      (
        await db.milestone.createMany({
          data: bundle.milestones.map((ms) => ({
            projectId: prId(ms.projectCode),
            phaseInstanceId: ms.phaseCode ? phaseIdByCode.get(ms.phaseCode) ?? null : null,
            code: ms.code,
            title: ms.title,
            dueDate: toDate(ms.dueDate)!,
            status: ms.status,
            visibility: ms.visibility,
          })),
          skipDuplicates: true,
        })
      ).count
    );

    // 24. Activity events
    const existingAct = await db.activityEvent.findMany({
      select: { eventDate: true, verb: true, targetRef: true, summary: true },
    });
    const actKeys = new Set(
      existingAct.map((a) => `${a.eventDate.toISOString().slice(0, 10)}|${a.verb}|${a.targetRef ?? ''}|${a.summary}`)
    );
    const toCreateAct: Prisma.ActivityEventCreateManyInput[] = [];
    for (const ae of bundle.activityEvents) {
      const k = `${ae.eventDate}|${ae.verb}|${ae.targetRef ?? ''}|${ae.summary}`;
      if (!actKeys.has(k)) {
        toCreateAct.push({
          projectId: prId(ae.projectCode),
          moduleId: ae.moduleCode ? moduleIdByCode.get(ae.moduleCode) ?? null : null,
          eventDate: toDate(ae.eventDate)!,
          actorId: ae.actorName ? personIdByName.get(ae.actorName) ?? null : null,
          verb: ae.verb,
          targetType: ae.targetType,
          targetRef: ae.targetRef,
          summary: ae.summary,
          visibility: ae.visibility,
        });
        actKeys.add(k);
      }
    }
    if (toCreateAct.length > 0) {
      record(
        'activity_events',
        await createManyChunked(toCreateAct, 200, (chunk) => db.activityEvent.createMany({ data: chunk }))
      );
    }

    };

    const storageKeysToDelete: string[] = [];
    if (resetDemoData) {
      // Atomic controlled reset inside ONE transaction (D-112 + D-129):
      // Deletes all user-created structure (clients, projects, categories, modules, memberships,
      // invitations on non-seed projects, dependencies) NOT in seed-bundle.json, restores KB
      // structure rows back to bundle values, and preserves users, account_allowlist, audit_log,
      // KB people (with auth_user_id), invited people, and invitations on KB projects.
      const seedClientCodes = bundle.clients.map((c) => c.code);
      const seedProjectCodes = bundle.projects.map((p) => p.code);
      const seedCategoryCodes = bundle.categories.map((c) => `${c.projectCode}:${c.code}`);
      const seedModuleCodes = bundle.modules.map((m) => `${m.projectCode}:${m.code}`);
      const seedDepKeys = new Set(
        bundle.moduleDependencies.map((d) => `${d.projectCode}:${d.fromModuleCode}->${d.toModuleCode}`)
      );

      const storedRows = await prisma.artifactVersion.findMany({
        where: { storageKey: { not: null } },
        select: { storageKey: true },
      });
      for (const r of storedRows) {
        if (r.storageKey) storageKeysToDelete.push(r.storageKey);
      }

      await prisma.$transaction(
        async (tx) => {
          await tx.$executeRaw`SELECT set_config('app.reset_mode', 'on', true)`;
          // Single statements only (PgBouncer / Session pooler forbids multi-statement prepared queries).
          await tx.$executeRaw`DELETE FROM public.copilot_messages`;
          await tx.$executeRaw`DELETE FROM public.copilot_conversations`;
          await tx.$executeRaw`DELETE FROM public.generation_jobs`;
          await tx.$executeRaw`DELETE FROM public.ai_index_state`;
          await tx.$executeRaw`DELETE FROM public.document_chunks`;
          await tx.$executeRaw`DELETE FROM public.notifications`;
          await tx.$executeRaw`DELETE FROM public.notification_preferences`;
          await tx.$executeRaw`DELETE FROM public.comment_mentions`;
          await tx.$executeRaw`DELETE FROM public.comments`;
          await tx.$executeRaw`DELETE FROM public.alert_events`;
          await tx.$executeRaw`DELETE FROM public.alerts`;
          await tx.$executeRaw`DELETE FROM public.alert_rule_configs`;
          await tx.$executeRaw`DELETE FROM public.approval_decisions`;
          await tx.$executeRaw`DELETE FROM public.approval_approvers`;
          await tx.$executeRaw`DELETE FROM public.approval_requests`;
          await tx.$executeRaw`DELETE FROM public.task_artifact_links`;
          await tx.$executeRaw`DELETE FROM public.task_checklist_items`;
          await tx.$executeRaw`DELETE FROM public.task_events`;
          await tx.$executeRaw`DELETE FROM public.task_dependencies`;
          await tx.$executeRaw`DELETE FROM public.tasks`;
          await tx.$executeRaw`DELETE FROM public.exit_criteria`;
          await tx.$executeRaw`DELETE FROM public.phase_events`;
          await tx.$executeRaw`DELETE FROM public.milestones`;
          await tx.$executeRaw`DELETE FROM public.artifact_links`;
          await tx.$executeRaw`UPDATE public.artifacts SET current_version_id = NULL`;
          await tx.$executeRaw`DELETE FROM public.artifact_versions`;
          await tx.$executeRaw`DELETE FROM public.artifacts`;
          await tx.$executeRaw`DELETE FROM public.activity_events`;
          await tx.$executeRaw`DELETE FROM public.progress_snapshots`;
          await tx.$executeRaw`DELETE FROM public.risk_modules`;
          await tx.$executeRaw`DELETE FROM public.risks`;
          await tx.$executeRaw`DELETE FROM public.decisions`;
          await tx.$executeRaw`DELETE FROM public.budget_lines`;
          await tx.$executeRaw`DELETE FROM public.meeting_participants`;
          await tx.$executeRaw`DELETE FROM public.meeting_records`;
          await tx.$executeRaw`DELETE FROM public.slo_measures`;
          await tx.$executeRaw`DELETE FROM public.maintenance_requests`;
          await tx.$executeRaw`DELETE FROM public.environments`;
          await tx.$executeRaw`DELETE FROM public.phase_instances`;
          await tx.$executeRaw`DELETE FROM public.structure_templates WHERE scope <> 'system'`;
          await tx.$executeRaw`DELETE FROM public.document_templates WHERE scope <> 'system' OR project_id IS NOT NULL`;
          await tx.$executeRaw`DELETE FROM public.exit_criteria_templates`;

          // D-129: remove user-created structure not in seed bundle (preserve KB projects + their invitations/members)
          await tx.$executeRaw`
            DELETE FROM public.invitations
            WHERE project_id IN (
              SELECT id FROM public.projects WHERE NOT (code = ANY(${seedProjectCodes}::text[]))
            )
          `;
          await tx.$executeRaw`
            DELETE FROM public.member_module_access
            WHERE module_id IN (
              SELECT m.id FROM public.modules m
              JOIN public.projects p ON p.id = m.project_id
              WHERE NOT (p.code = ANY(${seedProjectCodes}::text[]))
                 OR m.code IS NULL
                 OR NOT ((p.code || ':' || m.code) = ANY(${seedModuleCodes}::text[]))
            )
          `;
          await tx.$executeRaw`
            DELETE FROM public.project_members
            WHERE project_id IN (
              SELECT id FROM public.projects WHERE NOT (code = ANY(${seedProjectCodes}::text[]))
            )
          `;

          // Remove non-seed module dependencies (handles both user-created modules and added deps on KB modules)
          const existingDeps = await tx.moduleDependency.findMany({
            include: {
              project: { select: { code: true } },
              fromModule: { select: { code: true } },
              toModule: { select: { code: true } },
            },
          });
          const depIdsToDelete = existingDeps
            .filter(
              (d) => !seedDepKeys.has(`${d.project.code}:${d.fromModule.code ?? ''}->${d.toModule.code ?? ''}`)
            )
            .map((d) => d.id);
          if (depIdsToDelete.length > 0) {
            await tx.moduleDependency.deleteMany({ where: { id: { in: depIdsToDelete } } });
          }

          await tx.$executeRaw`
            DELETE FROM public.modules
            WHERE project_id IN (
              SELECT id FROM public.projects WHERE NOT (code = ANY(${seedProjectCodes}::text[]))
            )
            OR code IS NULL
            OR NOT ((
              (SELECT code FROM public.projects p WHERE p.id = modules.project_id) || ':' || code
            ) = ANY(${seedModuleCodes}::text[]))
          `;
          await tx.$executeRaw`
            DELETE FROM public.categories
            WHERE project_id IN (
              SELECT id FROM public.projects WHERE NOT (code = ANY(${seedProjectCodes}::text[]))
            )
            OR code IS NULL
            OR NOT ((
              (SELECT code FROM public.projects p WHERE p.id = categories.project_id) || ':' || code
            ) = ANY(${seedCategoryCodes}::text[]))
          `;
          await tx.$executeRaw`
            DELETE FROM public.projects
            WHERE NOT (code = ANY(${seedProjectCodes}::text[]))
          `;
          await tx.$executeRaw`
            DELETE FROM public.clients
            WHERE code IS NULL OR NOT (code = ANY(${seedClientCodes}::text[]))
          `;

          await tx.$executeRaw`
            INSERT INTO public.app_settings (key, value)
            VALUES ('demo_date', ${JSON.stringify(bundle.demoDate)}::jsonb)
            ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
          `;
          await runPopulate(tx);

          // Restore KB structure metadata (names, archive status, category links, sort order, owners, dates)
          // in case any KB client/project/category/module was edited, moved, or archived before Reset.
          const peopleNow = await tx.person.findMany({ select: { id: true, displayName: true } });
          const pByName = new Map(peopleNow.map((p) => [p.displayName, p.id]));
          for (const c of bundle.clients) {
            await tx.client.updateMany({
              where: { code: c.code },
              data: {
                name: c.name,
                slug: c.slug,
                industry: c.industry,
                status: c.status,
                notes: c.notes,
                relationshipOwnerId: c.relationshipOwnerName ? pByName.get(c.relationshipOwnerName) ?? null : null,
                archivedAt: null,
              },
            });
          }
          const clientsNow = await tx.client.findMany({ select: { id: true, code: true } });
          const cByCode = new Map(clientsNow.filter((c) => c.code).map((c) => [c.code!, c.id]));
          for (const pr of bundle.projects) {
            const clientId = cByCode.get(pr.clientCode);
            if (!clientId) continue;
            await tx.project.updateMany({
              where: { code: pr.code },
              data: {
                clientId,
                name: pr.name,
                description: null,
                vendorName: pr.vendorName,
                status: pr.status,
                startDate: toDate(pr.startDate),
                targetEndDate: toDate(pr.targetEndDate),
                projectManagerId: pr.projectManagerName ? pByName.get(pr.projectManagerName) ?? null : null,
                archivedAt: null,
              },
            });
          }
          const projectsNow = await tx.project.findMany({ select: { id: true, code: true } });
          const prByCode = new Map(projectsNow.map((p) => [p.code, p.id]));
          for (const cat of bundle.categories) {
            const projectId = prByCode.get(cat.projectCode);
            if (!projectId) continue;
            await tx.category.updateMany({
              where: { projectId, code: cat.code },
              data: {
                name: cat.name,
                description: null,
                sortOrder: cat.sortOrder,
                archivedAt: null,
              },
            });
          }
          const catsNow = await tx.category.findMany({ select: { id: true, projectId: true, code: true } });
          const catByKey = new Map(catsNow.filter((c) => c.code).map((c) => [`${c.projectId}:${c.code}`, c.id]));
          for (const m of bundle.modules) {
            const projectId = prByCode.get(m.projectCode);
            if (!projectId) continue;
            await tx.module.updateMany({
              where: { projectId, code: m.code },
              data: {
                categoryId: catByKey.get(`${projectId}:${m.categoryCode}`) ?? null,
                name: m.name,
                description: null,
                priority: m.priority,
                targetReleaseCode: m.targetReleaseCode,
                ownerId: m.ownerName ? pByName.get(m.ownerName) ?? null : null,
                health: m.health,
                plannedStart: null,
                plannedEnd: null,
                sortOrder: m.sortOrder,
                archivedAt: null,
              },
            });
          }
          // Restore KB-coded project_members back to seeded role/status/module access (Step 9F).
          // Invited real people (person.code IS NULL) are strictly preserved untouched.
          const peopleForMembers = await tx.person.findMany({
            where: { code: { not: null } },
            select: { id: true, code: true },
          });
          const pIdByCode = new Map(peopleForMembers.filter((p) => p.code).map((p) => [p.code!, p.id]));
          for (const pm of bundle.projectMembers) {
            const projectId = prByCode.get(pm.projectCode);
            const personId = pIdByCode.get(pm.personCode);
            if (!projectId || !personId) continue;
            const memberRow = await tx.projectMember.findUnique({
              where: { projectId_personId: { projectId, personId } },
              select: { id: true },
            });
            if (!memberRow) continue;
            await tx.memberModuleAccess.deleteMany({ where: { projectMemberId: memberRow.id } });
            await tx.projectMember.update({
              where: { id: memberRow.id },
              data: { role: pm.role, status: 'active', removedAt: null, moduleRestricted: false },
            });
          }
        },
        { maxWait: 30_000, timeout: 180_000 }
      );
    } else {
      await runPopulate(prisma);
    }

    if (resetDemoData) {
      const storage = options.storage ?? createSupabaseStorageAdapter();
      if (storage.isAvailable()) {
        const listedKeys = await storage.listAllObjectKeys().catch(() => [] as string[]);
        const uniqueKeys = [...new Set([...storageKeysToDelete, ...listedKeys])];
        if (uniqueKeys.length > 0) {
          const deletedCount = await storage.deleteObjects(uniqueKeys);
          if (deletedCount > 0) record('storage_objects_deleted', deletedCount);
        }
      }
    }

    const tableCounts = await getAllPublicTableCounts(prisma);
    const businessChecksum = await computeBusinessChecksum(prisma);

    await prisma.seedRun.update({
      where: { id: seedRun.id },
      data: {
        status: 'succeeded',
        finishedAt: new Date(),
        stats: { bundleSha256: sha256, mode: resetDemoData ? 'reset' : 'upsert', inserted, tableCounts, businessChecksum },
      },
    });

    return { seedRunId: seedRun.id, sha256, insertedCounts: inserted, tableCounts, businessChecksum };
  } catch (err) {
    await prisma.seedRun.update({
      where: { id: seedRun.id },
      data: {
        status: 'failed',
        finishedAt: new Date(),
        error: err instanceof Error ? err.message : String(err),
      },
    });
    throw err;
  }
}

export function defaultBundlePath(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const rel = path.resolve(here, '..', '..', 'seed', 'bundle', 'seed-bundle.json');
  if (fs.existsSync(rel)) return rel;
  return path.resolve(process.cwd(), 'seed', 'bundle', 'seed-bundle.json');
}
