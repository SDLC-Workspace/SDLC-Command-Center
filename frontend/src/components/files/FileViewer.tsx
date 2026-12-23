import { useEffect, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ChevronLeft, ChevronRight, Download, ExternalLink, FileArchive, Frame } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../auth/AuthProvider';
import { Button, MarkdownViewer, NeutralChip, SkeletonCard } from '../ui';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

function formatBytes(bytes: number | null | undefined): string {
  if (!bytes || bytes <= 0) return 'Unknown size';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getSafeFigmaEmbedUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol !== 'https:' || (host !== 'figma.com' && host !== 'www.figma.com')) return null;
    return `https://www.figma.com/embed?embed_host=sdlc-command-center&url=${encodeURIComponent(parsed.toString())}`;
  } catch {
    return null;
  }
}

export interface SignedUrlInfo {
  url: string;
  expiresIn: number;
  fileName: string;
  mimeType: string;
  disposition: 'inline' | 'attachment';
}

export function useSignedFileUrlFetcher() {
  const { session } = useAuth();
  const token = session?.access_token;
  return async (versionId: string, download = false): Promise<SignedUrlInfo> => {
    return apiFetch<SignedUrlInfo>(
      `/files/${encodeURIComponent(versionId)}/url${download ? '?download=true' : ''}`,
      { token }
    );
  };
}

function PdfCanvasViewer({ signedUrl }: { signedUrl: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [pageNo, setPageNo] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const task = pdfjsLib.getDocument({ url: signedUrl });
    task.promise
      .then((doc) => {
        if (cancelled) {
          void task.destroy();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setPageNo(1);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError('Could not render PDF preview. Use Download instead.');
      });
    return () => {
      cancelled = true;
      void task.destroy();
    };
  }, [signedUrl]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let cancelled = false;
    pdfDoc
      .getPage(pageNo)
      .then((page) => {
        if (cancelled || !canvasRef.current) return;
        const viewport = page.getViewport({ scale: 1.2 });
        const canvas = canvasRef.current;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        return page.render({ canvas, canvasContext: ctx, viewport }).promise;
      })
      .catch(() => {
        if (!cancelled) setError('Could not draw this PDF page.');
      });
    return () => {
      cancelled = true;
    };
  }, [pdfDoc, pageNo]);

  if (error) {
    return <p className="font-ui-14 text-danger-text">{error}</p>;
  }
  if (!pdfDoc) return <SkeletonCard rows={5} />;

  return (
    <div className="flex flex-col gap-[12px]">
      <div className="flex items-center justify-between gap-[12px]">
        <span className="font-ui-12 text-secondary tabular-nums">
          Page {pageNo} of {numPages}
        </span>
        <div className="flex items-center gap-[8px]">
          <Button
            variant="secondary"
            size="s"
            disabled={pageNo <= 1}
            leadingIcon={<ChevronLeft size={14} strokeWidth={1.5} aria-hidden="true" />}
            onClick={() => setPageNo((p) => Math.max(1, p - 1))}
          >
            Prev
          </Button>
          <Button
            variant="secondary"
            size="s"
            disabled={pageNo >= numPages}
            onClick={() => setPageNo((p) => Math.min(numPages, p + 1))}
          >
            Next
            <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div className="max-h-[600px] overflow-auto rounded-control border border-solid border-border bg-section p-[12px]">
        <canvas ref={canvasRef} className="mx-auto block max-w-full bg-page" />
      </div>
    </div>
  );
}

function DocxPreview({ signedUrl }: { signedUrl: string }) {
  const [html, setHtml] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(signedUrl)
      .then((res) => {
        if (!res.ok) throw new Error('fetch failed');
        return res.arrayBuffer();
      })
      .then((arrayBuffer) => mammoth.convertToHtml({ arrayBuffer }))
      .then((result) => {
        if (!cancelled) {
          setHtml(DOMPurify.sanitize(result.value));
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) setError('Could not preview this DOCX file. Use Download to open it locally.');
      });
    return () => {
      cancelled = true;
    };
  }, [signedUrl]);

  if (error) return <p className="font-ui-14 text-danger-text">{error}</p>;
  if (html === null) return <SkeletonCard rows={5} />;

  return (
    <div className="flex flex-col gap-[12px]">
      <div className="flex items-center gap-[8px]">
        <NeutralChip label="Approximate preview" tone="warning" />
        <span className="font-ui-12 text-secondary">Download for exact formatting.</span>
      </div>
      <div
        className="prose-editorial rounded-control border border-solid border-border bg-page p-[20px] font-ui-14 leading-[22px] text-ink"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

export interface FileViewerVersion {
  id: string;
  kind: string;
  contentMarkdown?: string | null;
  hasFile?: boolean;
  fileName?: string | null;
  mimeType?: string | null;
  sizeBytes?: number | null;
  url?: string | null;
  title: string;
}

export function FileViewer({ version }: { version: FileViewerVersion }) {
  const { session } = useAuth();
  const token = session?.access_token;
  const [signedState, setSignedState] = useState<{ versionId: string; info: SignedUrlInfo | null; error: string | null }>({
    versionId: '',
    info: null,
    error: null,
  });

  const needsSignedUrl = Boolean(version.hasFile && !version.contentMarkdown);

  useEffect(() => {
    if (!needsSignedUrl || !token) return;
    let cancelled = false;
    apiFetch<SignedUrlInfo>(`/files/${encodeURIComponent(version.id)}/url`, { token })
      .then((info) => {
        if (!cancelled) setSignedState({ versionId: version.id, info, error: null });
      })
      .catch((err) => {
        if (!cancelled) {
          setSignedState({
            versionId: version.id,
            info: null,
            error: err instanceof Error ? err.message : 'Could not load file preview.',
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [needsSignedUrl, token, version.id]);

  const handleDownload = async () => {
    if (!token) return;
    const info = await apiFetch<SignedUrlInfo>(
      `/files/${encodeURIComponent(version.id)}/url?download=true`,
      { token }
    );
    window.open(info.url, '_blank', 'noopener,noreferrer');
  };

  // Figma link embed (CSP allows frame-src https://www.figma.com only)
  if (version.kind === 'figma_link' && version.url) {
    const embedUrl = getSafeFigmaEmbedUrl(version.url);
    return (
      <div className="flex flex-col gap-[12px]">
        <div className="flex flex-wrap items-center justify-between gap-[8px]">
          <span className="inline-flex items-center gap-[6px] font-ui-12 text-secondary">
            <Frame size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Figma embed</span>
          </span>
          <a
            href={version.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[6px] font-ui-14 font-medium text-success-text hover:underline"
          >
            <span>Open in new tab</span>
            <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={`Figma preview: ${version.title}`}
            sandbox="allow-scripts allow-same-origin allow-popups"
            className="h-[460px] w-full rounded-card border border-solid border-border bg-section"
          />
        ) : (
          <p className="font-ui-14 text-secondary">Invalid Figma share link. Open in new tab is disabled.</p>
        )}
      </div>
    );
  }

  // Markdown preview (also handles uploaded .md files whose UTF-8 text is stored)
  if (version.contentMarkdown) {
    return (
      <div className="rounded-control border border-solid border-border bg-page p-[var(--space-24)]">
        <MarkdownViewer markdown={version.contentMarkdown} />
      </div>
    );
  }

  if (!version.hasFile) {
    return <p className="font-ui-14 text-secondary">No previewable content stored for this version.</p>;
  }

  if (signedState.versionId !== version.id) {
    return <SkeletonCard rows={4} />;
  }
  if (signedState.error || !signedState.info) {
    return <p className="font-ui-14 text-danger-text">{signedState.error ?? 'Preview unavailable.'}</p>;
  }

  const info = signedState.info;
  const mime = (version.mimeType ?? info.mimeType).toLowerCase();

  // Image inline preview
  if (mime.startsWith('image/') && !mime.includes('svg')) {
    return (
      <div className="flex flex-col gap-[12px]">
        <div className="overflow-hidden rounded-card border border-solid border-border bg-section p-[12px]">
          <img
            src={info.url}
            alt={version.fileName ?? version.title}
            className="mx-auto block max-h-[520px] max-w-full rounded-control object-contain"
          />
        </div>
        <div className="flex items-center justify-between font-ui-12 text-secondary">
          <span>{version.fileName ?? info.fileName} · {formatBytes(version.sizeBytes)}</span>
          <Button variant="secondary" size="s" leadingIcon={<Download size={14} strokeWidth={1.5} aria-hidden="true" />} onClick={() => void handleDownload()}>
            Download
          </Button>
        </div>
      </div>
    );
  }

  // PDF viewer (pdfjs-dist)
  if (mime === 'application/pdf') {
    return (
      <div className="flex flex-col gap-[12px]">
        <PdfCanvasViewer signedUrl={info.url} />
        <div className="flex items-center justify-between font-ui-12 text-secondary">
          <span>{version.fileName ?? info.fileName} · {formatBytes(version.sizeBytes)}</span>
          <Button variant="secondary" size="s" leadingIcon={<Download size={14} strokeWidth={1.5} aria-hidden="true" />} onClick={() => void handleDownload()}>
            Download
          </Button>
        </div>
      </div>
    );
  }

  // DOCX approximate preview (mammoth + DOMPurify)
  if (mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return (
      <div className="flex flex-col gap-[12px]">
        <DocxPreview signedUrl={info.url} />
        <div className="flex items-center justify-between font-ui-12 text-secondary">
          <span>{version.fileName ?? info.fileName} · {formatBytes(version.sizeBytes)}</span>
          <Button variant="secondary" size="s" leadingIcon={<Download size={14} strokeWidth={1.5} aria-hidden="true" />} onClick={() => void handleDownload()}>
            Download
          </Button>
        </div>
      </div>
    );
  }

  // ZIP: name, size, Download only (no extraction)
  return (
    <div className="flex flex-wrap items-center justify-between gap-[16px] rounded-card border border-solid border-border bg-section p-[24px]">
      <div className="flex items-center gap-[12px]">
        <span className="flex size-[44px] items-center justify-center rounded-control border border-solid border-border bg-page text-ink">
          <FileArchive size={20} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="flex flex-col">
          <span className="font-ui-14 font-medium text-ink">{version.fileName ?? info.fileName}</span>
          <span className="font-ui-12 text-secondary tabular-nums">
            {formatBytes(version.sizeBytes)} · Archive preview disabled (download to extract locally)
          </span>
        </div>
      </div>
      <Button variant="primary" leadingIcon={<Download size={16} strokeWidth={1.5} aria-hidden="true" />} onClick={() => void handleDownload()}>
        Download
      </Button>
    </div>
  );
}
