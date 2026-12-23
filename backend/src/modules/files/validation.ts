import { randomUUID } from 'node:crypto';
import { AppError } from '../../lib/errors.js';

export const MAX_UPLOAD_BYTES = 26_214_400; // 25 MB

export type AllowedFileKind = 'png' | 'jpeg' | 'webp' | 'pdf' | 'docx' | 'markdown' | 'zip';

export interface FileTypeSpec {
  kind: AllowedFileKind;
  canonicalMime: string;
  acceptedMimes: ReadonlyArray<string>;
  extensions: ReadonlyArray<string>;
  canonicalExt: string;
  disposition: 'inline' | 'attachment';
}

export const ALLOWED_FILE_SPECS: ReadonlyArray<FileTypeSpec> = [
  {
    kind: 'png',
    canonicalMime: 'image/png',
    acceptedMimes: ['image/png'],
    extensions: ['.png'],
    canonicalExt: '.png',
    disposition: 'inline',
  },
  {
    kind: 'jpeg',
    canonicalMime: 'image/jpeg',
    acceptedMimes: ['image/jpeg', 'image/jpg'],
    extensions: ['.jpg', '.jpeg'],
    canonicalExt: '.jpg',
    disposition: 'inline',
  },
  {
    kind: 'webp',
    canonicalMime: 'image/webp',
    acceptedMimes: ['image/webp'],
    extensions: ['.webp'],
    canonicalExt: '.webp',
    disposition: 'inline',
  },
  {
    kind: 'pdf',
    canonicalMime: 'application/pdf',
    acceptedMimes: ['application/pdf'],
    extensions: ['.pdf'],
    canonicalExt: '.pdf',
    disposition: 'inline',
  },
  {
    kind: 'docx',
    canonicalMime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    acceptedMimes: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    extensions: ['.docx'],
    canonicalExt: '.docx',
    disposition: 'attachment',
  },
  {
    kind: 'markdown',
    canonicalMime: 'text/markdown',
    acceptedMimes: ['text/markdown', 'text/x-markdown', 'text/plain'],
    extensions: ['.md', '.markdown'],
    canonicalExt: '.md',
    disposition: 'inline',
  },
  {
    kind: 'zip',
    canonicalMime: 'application/zip',
    acceptedMimes: ['application/zip', 'application/x-zip-compressed'],
    extensions: ['.zip'],
    canonicalExt: '.zip',
    disposition: 'attachment',
  },
];

export function sanitizeFileName(raw: string): string {
  const base = raw.split(/[\\/]/).pop() ?? 'file';
  const cleaned = base
    .replace(/\.\.+/g, '.')
    .replace(/[^a-zA-Z0-9._ -]/g, '_')
    .replace(/\s+/g, ' ')
    .trim();
  const safe = cleaned.slice(0, 120);
  if (!safe || safe === '.' || safe === '..') return 'file';
  return safe;
}

export function getExtension(fileName: string): string {
  const idx = fileName.lastIndexOf('.');
  if (idx < 0) return '';
  return fileName.slice(idx).toLowerCase();
}

export function validateDeclaredUpload(args: {
  fileName: string;
  mime: string;
  size: number;
}): { spec: FileTypeSpec; sanitizedFileName: string } {
  const sanitizedFileName = sanitizeFileName(args.fileName);
  const ext = getExtension(sanitizedFileName);
  const mime = args.mime.trim().toLowerCase().split(';')[0];

  if (args.size <= 0) {
    throw new AppError(400, 'invalid_file_size', 'File must be larger than 0 bytes.');
  }
  if (args.size > MAX_UPLOAD_BYTES) {
    throw new AppError(413, 'payload_too_large', 'File exceeds the 25 MB upload limit.');
  }
  if (ext === '.svg' || mime === 'image/svg+xml' || mime.includes('svg')) {
    throw new AppError(400, 'svg_rejected', 'SVG uploads are not allowed for security reasons.');
  }

  const spec = ALLOWED_FILE_SPECS.find(
    (s) => s.extensions.includes(ext) && s.acceptedMimes.includes(mime)
  );
  if (!spec) {
    throw new AppError(
      400,
      'invalid_file_type',
      'Allowed file types are PNG, JPEG, WebP, PDF, DOCX, Markdown (.md), and ZIP. Extension must match content type.'
    );
  }
  return { spec, sanitizedFileName };
}

export function buildRandomStorageKey(projectId: string, canonicalExt: string): string {
  return `${projectId}/${randomUUID()}${canonicalExt}`;
}

export function isAttachmentMime(mime: string | null | undefined): boolean {
  const norm = (mime ?? '').toLowerCase();
  return (
    norm === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    norm === 'application/zip' ||
    norm === 'application/x-zip-compressed'
  );
}

function startsWithBytes(buf: Uint8Array, sig: ReadonlyArray<number>): boolean {
  if (buf.length < sig.length) return false;
  for (let i = 0; i < sig.length; i++) {
    if (buf[i] !== sig[i]) return false;
  }
  return true;
}

function looksLikeSvg(head: Uint8Array): boolean {
  const text = new TextDecoder('utf-8', { fatal: false }).decode(head).trimStart().toLowerCase();
  return text.startsWith('<svg') || (text.startsWith('<?xml') && text.includes('<svg'));
}

/**
 * Verifies the leading bytes of an uploaded object match its declared file kind.
 * Always rejects SVG content regardless of extension or MIME.
 */
export function sniffMatchesKind(kind: AllowedFileKind, head: Uint8Array): boolean {
  if (head.length === 0) return false;
  if (looksLikeSvg(head)) return false;

  switch (kind) {
    case 'png':
      return startsWithBytes(head, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    case 'jpeg':
      return startsWithBytes(head, [0xff, 0xd8, 0xff]);
    case 'webp': {
      if (head.length < 12) return false;
      const riff = startsWithBytes(head, [0x52, 0x49, 0x46, 0x46]);
      const webp = head[8] === 0x57 && head[9] === 0x45 && head[10] === 0x42 && head[11] === 0x50;
      return riff && webp;
    }
    case 'pdf':
      return startsWithBytes(head, [0x25, 0x50, 0x44, 0x46, 0x2d]); // %PDF-
    case 'docx':
    case 'zip':
      return (
        startsWithBytes(head, [0x50, 0x4b, 0x03, 0x04]) ||
        startsWithBytes(head, [0x50, 0x4b, 0x05, 0x06]) ||
        startsWithBytes(head, [0x50, 0x4b, 0x07, 0x08])
      );
    case 'markdown': {
      // Must not contain binary NUL bytes
      for (let i = 0; i < head.length; i++) {
        if (head[i] === 0x00) return false;
      }
      return true;
    }
  }
}

export function validateFigmaShareUrl(raw: string): { normalizedUrl: string; embedUrl: string } {
  let parsed: URL;
  try {
    parsed = new URL(raw.trim());
  } catch {
    throw new AppError(422, 'invalid_figma_url', 'Enter a valid Figma HTTPS share URL.');
  }
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
    throw new AppError(422, 'invalid_figma_url', 'Figma URL must use https:// without embedded credentials.');
  }
  const host = parsed.hostname.toLowerCase();
  if (host !== 'figma.com' && host !== 'www.figma.com') {
    throw new AppError(422, 'invalid_figma_url', 'Only figma.com share links are allowed.');
  }
  const normalizedUrl = parsed.toString();
  const embedUrl = `https://www.figma.com/embed?embed_host=sdlc-command-center&url=${encodeURIComponent(normalizedUrl)}`;
  return { normalizedUrl, embedUrl };
}

export function validateEnvironmentHttpsUrl(raw: string): string {
  let parsed: URL;
  try {
    parsed = new URL(raw.trim());
  } catch {
    throw new AppError(422, 'invalid_url', 'Enter a valid https:// URL.');
  }
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
    throw new AppError(422, 'invalid_url', 'Environment URLs must use https:// without embedded credentials.');
  }
  if (!parsed.hostname || !parsed.hostname.includes('.')) {
    throw new AppError(422, 'invalid_url', 'Enter a valid public https:// hostname.');
  }
  return parsed.toString();
}
