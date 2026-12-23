import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { useAuth } from '../../auth/AuthProvider';
import { ApiError, apiFetch } from '../../lib/api';
import { Banner } from '../shell/Banner';
import { Button, ModalDialog, SwitchField, TextareaField, TextField, useToast } from '../ui';
import { useQueryClient } from '@tanstack/react-query';

const MAX_BYTES = 26_214_400; // 25 MB
const ACCEPT_ATTR = '.png,.jpg,.jpeg,.webp,.pdf,.docx,.md,.markdown,.zip';

function normalizeBrowserMime(file: File): string {
  const lowerName = file.name.toLowerCase();
  const raw = (file.type || '').toLowerCase().split(';')[0];
  if (lowerName.endsWith('.svg') || raw.includes('svg')) return 'image/svg+xml';
  if (lowerName.endsWith('.md') || lowerName.endsWith('.markdown')) {
    return raw === 'text/markdown' || raw === 'text/plain' ? raw : 'text/markdown';
  }
  if (lowerName.endsWith('.png')) return raw || 'image/png';
  if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) return raw || 'image/jpeg';
  if (lowerName.endsWith('.webp')) return raw || 'image/webp';
  if (lowerName.endsWith('.pdf')) return raw || 'application/pdf';
  if (lowerName.endsWith('.docx')) {
    return raw || 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  }
  if (lowerName.endsWith('.zip')) return raw || 'application/zip';
  return raw || 'application/octet-stream';
}

export interface UploadResult {
  artifactId: string;
  artifactKey: string;
  versionId: string;
  versionNo: number;
  versionLabel: string;
  invalidatedApprovals: Array<{ id: string; code: string | null; reason: string }>;
}

/**
 * Signed direct browser -> Supabase Storage upload dialog (Step 9C, D-130).
 * Validates size/type client-side, rejects SVG, supports drag & drop, retry, and Share toggle.
 */
export function UploadFileDialog({
  open,
  onOpenChange,
  phaseId,
  artifactId,
  artifactType,
  artifactVersion,
  artifactTitle,
  canShare,
  onUploaded,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  phaseId?: string;
  artifactId?: string;
  artifactType?: 'document' | 'file' | 'design_file';
  artifactVersion?: number;
  artifactTitle?: string;
  canShare: boolean;
  onUploaded?: (res: UploadResult) => void;
}) {
  if (!open) return null;
  return (
    <UploadFileDialogInner
      key={`${phaseId ?? ''}:${artifactId ?? ''}:${artifactVersion ?? 0}`}
      onOpenChange={onOpenChange}
      phaseId={phaseId}
      artifactId={artifactId}
      artifactType={artifactType}
      artifactVersion={artifactVersion}
      artifactTitle={artifactTitle}
      canShare={canShare}
      onUploaded={onUploaded}
    />
  );
}

function UploadFileDialogInner({
  onOpenChange,
  phaseId,
  artifactId,
  artifactType,
  artifactVersion,
  artifactTitle,
  canShare,
  onUploaded,
}: {
  onOpenChange: (open: boolean) => void;
  phaseId?: string;
  artifactId?: string;
  artifactType?: 'document' | 'file' | 'design_file';
  artifactVersion?: number;
  artifactTitle?: string;
  canShare: boolean;
  onUploaded?: (res: UploadResult) => void;
}) {
  const { session } = useAuth();
  const token = session?.access_token;
  const qc = useQueryClient();
  const { showToast } = useToast();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [changeNote, setChangeNote] = useState('');
  const [sharedWithClient, setSharedWithClient] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const isNewVersion = Boolean(artifactId);

  const pickFile = (candidate: File | null) => {
    setError(null);
    if (!candidate) return;
    const mime = normalizeBrowserMime(candidate);
    if (candidate.name.toLowerCase().endsWith('.svg') || mime.includes('svg')) {
      setFile(null);
      setError('SVG uploads are rejected for security reasons. Upload PNG, JPEG, WebP, PDF, DOCX, Markdown, or ZIP.');
      return;
    }
    if (candidate.size === 0) {
      setFile(null);
      setError('Selected file is empty (0 bytes).');
      return;
    }
    if (candidate.size > MAX_BYTES) {
      setFile(null);
      setError('File exceeds the 25 MB limit.');
      return;
    }
    setFile(candidate);
    if (!title && !isNewVersion) {
      setTitle(candidate.name.replace(/\.[^.]+$/, ''));
    }
  };

  const handleUpload = async () => {
    if (!file || !token) return;
    if (isNewVersion && !changeNote.trim()) {
      setError('Enter a change note summarizing this new version.');
      return;
    }
    setError(null);
    setBusy(true);
    setProgressPct(15);

    try {
      const mime = normalizeBrowserMime(file);
      const signRes = await apiFetch<{
        storageKey: string;
        signedUrl: string;
        normalizedMime: string;
      }>('/uploads/sign', {
        method: 'POST',
        token,
        body: {
          ...(phaseId ? { phaseId } : { artifactId }),
          ...(title.trim() ? { title: title.trim() } : {}),
          ...(artifactType ? { artifactType } : {}),
          fileName: file.name,
          mime,
          size: file.size,
          ...(canShare ? { visibility: sharedWithClient ? 'shared' : 'internal' } : {}),
        },
      });
      setProgressPct(45);

      // Direct browser -> private Supabase Storage upload (never streams through Render's 512 MB RAM)
      const putRes = await fetch(signRes.signedUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': signRes.normalizedMime,
          'x-upsert': 'false',
        },
        body: file,
      });
      if (!putRes.ok) {
        throw new Error(`Storage upload failed (${putRes.status}). Click Upload to retry.`);
      }
      setProgressPct(80);

      const completeRes = await apiFetch<UploadResult>('/uploads/complete', {
        method: 'POST',
        token,
        body: {
          storageKey: signRes.storageKey,
          ...(phaseId ? { phaseId } : { artifactId }),
          ...(title.trim() ? { title: title.trim() } : {}),
          ...(artifactType ? { artifactType } : {}),
          fileName: file.name,
          mime: signRes.normalizedMime,
          size: file.size,
          ...(changeNote.trim() ? { changeNote: changeNote.trim() } : {}),
          ...(canShare ? { visibility: sharedWithClient ? 'shared' : 'internal' } : {}),
          ...(artifactVersion ? { version: artifactVersion } : {}),
        },
      });

      setProgressPct(100);
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['phase-documents'] }),
        qc.invalidateQueries({ queryKey: ['phase-artifacts'] }),
        qc.invalidateQueries({ queryKey: ['artifact-detail'] }),
        qc.invalidateQueries({ queryKey: ['artifact-version'] }),
        qc.invalidateQueries({ queryKey: ['project-library'] }),
        qc.invalidateQueries({ queryKey: ['phase-detail'] }),
        qc.invalidateQueries({ queryKey: ['phase-approvals'] }),
        qc.invalidateQueries({ queryKey: ['module-overview'] }),
        qc.invalidateQueries({ queryKey: ['audit-log'] }),
      ]);

      showToast(
        completeRes.invalidatedApprovals.length > 0
          ? `Uploaded ${completeRes.versionLabel}. ${completeRes.invalidatedApprovals.length} approval invalidated.`
          : `Uploaded ${completeRes.artifactKey} (${completeRes.versionLabel}).`,
        completeRes.invalidatedApprovals.length > 0 ? 'info' : 'success'
      );
      onUploaded?.(completeRes);
      onOpenChange(false);
    } catch (err) {
      setProgressPct(null);
      setError(err instanceof ApiError ? err.message : err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title={isNewVersion ? `Upload new version (${artifactTitle ?? 'file'})` : 'Upload file'}
      description="Allowed: PNG, JPEG, WebP, PDF, DOCX, Markdown (.md), ZIP. Max 25 MB. SVG is rejected."
      footer={
        <>
          <Button variant="secondary" disabled={busy} onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={!file || busy || (isNewVersion && !changeNote.trim())}
            onClick={() => void handleUpload()}
          >
            {busy ? 'Uploading...' : error && file ? 'Retry upload' : 'Upload'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-[var(--space-16)]">
        {error && <Banner tone="danger" message={error} focusOnMount />}

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            pickFile(e.dataTransfer.files[0] ?? null);
          }}
          className="flex flex-col items-center justify-center gap-[8px] rounded-card border border-dashed border-border-input bg-section p-[24px] text-center"
        >
          <Upload size={22} strokeWidth={1.5} className="text-secondary" aria-hidden="true" />
          <p className="font-ui-14 text-ink">
            {file ? `${file.name} (${(file.size / 1024).toFixed(1)} KB)` : 'Drag and drop a file here, or choose from your device'}
          </p>
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPT_ATTR}
            aria-label="Choose file to upload"
            className="hidden"
            onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
          />
          <Button variant="secondary" size="s" onClick={() => inputRef.current?.click()}>
            {file ? 'Choose different file' : 'Choose file'}
          </Button>
        </div>

        {progressPct !== null && (
          <div className="flex flex-col gap-[4px]">
            <div className="h-[8px] w-full overflow-hidden rounded-chip bg-section">
              <div
                className="h-full bg-success transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-ui-12 text-secondary tabular-nums">{progressPct}%</span>
          </div>
        )}

        {!isNewVersion && (
          <TextField
            id="upload-title"
            label="Title"
            placeholder="Optional display title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        )}

        <TextareaField
          id="upload-change-note"
          label="Change note"
          required={isNewVersion}
          rows={2}
          placeholder="Optional upload note..."
          value={changeNote}
          onChange={(e) => setChangeNote(e.target.value)}
        />

        {canShare && !isNewVersion && (
          <SwitchField
            id="upload-share-client"
            label="Share with client"
            checked={sharedWithClient}
            onCheckedChange={setSharedWithClient}
          />
        )}
      </div>
    </ModalDialog>
  );
}

/**
 * Add or update a validated figma.com share link as a design_file artifact.
 */
export function AddFigmaLinkDialog({
  open,
  onOpenChange,
  phaseId,
  canShare,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  phaseId: string;
  canShare: boolean;
}) {
  if (!open) return null;
  return <AddFigmaLinkInner key={phaseId} onOpenChange={onOpenChange} phaseId={phaseId} canShare={canShare} />;
}

function AddFigmaLinkInner({
  onOpenChange,
  phaseId,
  canShare,
}: {
  onOpenChange: (open: boolean) => void;
  phaseId: string;
  canShare: boolean;
}) {
  const { session } = useAuth();
  const token = session?.access_token;
  const qc = useQueryClient();
  const { showToast } = useToast();

  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [changeNote, setChangeNote] = useState('');
  const [sharedWithClient, setSharedWithClient] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSave = async () => {
    setError(null);
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    try {
      const parsed = new URL(url.trim());
      if (parsed.protocol !== 'https:' || !['figma.com', 'www.figma.com'].includes(parsed.hostname.toLowerCase())) {
        setError('Enter a valid https://www.figma.com/... share link.');
        return;
      }
    } catch {
      setError('Enter a valid https://www.figma.com/... share link.');
      return;
    }

    setBusy(true);
    try {
      await apiFetch(`/phases/${encodeURIComponent(phaseId)}/links/figma`, {
        method: 'POST',
        token,
        body: {
          title: title.trim(),
          url: url.trim(),
          ...(changeNote.trim() ? { changeNote: changeNote.trim() } : {}),
          ...(canShare ? { visibility: sharedWithClient ? 'shared' : 'internal' } : {}),
        },
      });
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['phase-artifacts'] }),
        qc.invalidateQueries({ queryKey: ['project-library'] }),
        qc.invalidateQueries({ queryKey: ['audit-log'] }),
      ]);
      showToast(`Linked Figma file "${title.trim()}".`, 'success');
      onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save Figma link.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ModalDialog
      open
      onOpenChange={onOpenChange}
      title="Add Figma link"
      description="Only https://figma.com share links are allowed. Private files require Figma access."
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" disabled={busy} onClick={() => void handleSave()}>
            {busy ? 'Saving...' : 'Add link'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-[var(--space-16)]">
        {error && <Banner tone="danger" message={error} focusOnMount />}
        <TextField
          id="figma-title"
          label="Title"
          required
          placeholder="e.g. Homepage hero mockups"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          id="figma-url"
          label="Figma share URL"
          required
          type="url"
          placeholder="https://www.figma.com/design/..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <TextareaField
          id="figma-note"
          label="Note"
          rows={2}
          placeholder="Optional version note..."
          value={changeNote}
          onChange={(e) => setChangeNote(e.target.value)}
        />
        {canShare && (
          <SwitchField
            id="figma-share-client"
            label="Share with client"
            checked={sharedWithClient}
            onCheckedChange={setSharedWithClient}
          />
        )}
      </div>
    </ModalDialog>
  );
}
