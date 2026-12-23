import { createHash } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { AppError } from '../../lib/errors.js';

export interface SignedUploadTarget {
  storageKey: string;
  signedUrl: string;
  token: string;
}

export interface StreamedObjectInfo {
  sizeBytes: number;
  sha256Hex: string;
  headBytes: Uint8Array;
}

export interface StorageProvider {
  isAvailable(): boolean;
  bucketName(): string;
  createSignedUploadUrl(storageKey: string): Promise<SignedUploadTarget>;
  createSignedDownloadUrl(
    storageKey: string,
    expiresInSeconds: number,
    downloadFileName?: string
  ): Promise<string>;
  inspectObject(storageKey: string, maxBytes: number): Promise<StreamedObjectInfo>;
  listAllObjectKeys(): Promise<string[]>;
  deleteObjects(storageKeys: string[]): Promise<number>;
}

/**
 * Isolated Supabase Storage adapter (Step 9C, D-130).
 * Reads SUPABASE_SERVICE_ROLE_KEY only inside this module (alongside invitations/adminAuth.ts).
 * Never returns public URLs, never logs secrets or signed URLs.
 */
export class SupabaseStorageAdapter implements StorageProvider {
  private readonly url: string | undefined;
  private readonly serviceRoleKey: string | undefined;
  private readonly bucket: string;
  private client: SupabaseClient | null = null;

  constructor(opts?: { supabaseUrl?: string; serviceRoleKey?: string; bucket?: string }) {
    this.url = opts?.supabaseUrl ?? process.env.SUPABASE_URL;
    this.serviceRoleKey = opts?.serviceRoleKey ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
    this.bucket = (opts?.bucket ?? process.env.SUPABASE_STORAGE_BUCKET ?? 'project-files').trim() || 'project-files';
  }

  isAvailable(): boolean {
    return Boolean(this.url && this.url.trim() && this.serviceRoleKey && this.serviceRoleKey.trim());
  }

  bucketName(): string {
    return this.bucket;
  }

  private getClient(): SupabaseClient {
    if (!this.isAvailable()) {
      throw new AppError(503, 'storage_unavailable', 'File storage service is not configured on this server.');
    }
    if (!this.client) {
      this.client = createClient(this.url!.replace(/\/+$/, ''), this.serviceRoleKey!, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });
    }
    return this.client;
  }

  async createSignedUploadUrl(storageKey: string): Promise<SignedUploadTarget> {
    const { data, error } = await this.getClient()
      .storage.from(this.bucket)
      .createSignedUploadUrl(storageKey, { upsert: false });
    if (error || !data?.signedUrl || !data?.token) {
      throw new AppError(502, 'storage_error', 'Could not create signed upload URL.');
    }
    return {
      storageKey,
      signedUrl: data.signedUrl,
      token: data.token,
    };
  }

  async createSignedDownloadUrl(
    storageKey: string,
    expiresInSeconds: number,
    downloadFileName?: string
  ): Promise<string> {
    const options = downloadFileName ? { download: downloadFileName } : undefined;
    const { data, error } = await this.getClient()
      .storage.from(this.bucket)
      .createSignedUrl(storageKey, expiresInSeconds, options);
    if (error || !data?.signedUrl) {
      throw new AppError(502, 'storage_error', 'Could not create signed download URL.');
    }
    return data.signedUrl;
  }

  /**
   * Streams the uploaded object over a short-lived signed download URL to compute SHA-256
   * and capture the first 4096 bytes without buffering a full 25 MB file in Render RAM.
   */
  async inspectObject(storageKey: string, maxBytes: number): Promise<StreamedObjectInfo> {
    const signedUrl = await this.createSignedDownloadUrl(storageKey, 60);
    const res = await fetch(signedUrl);
    if (!res.ok) {
      if (res.status === 404 || res.status === 400) {
        throw new AppError(404, 'upload_not_found', 'Uploaded object was not found in storage.');
      }
      throw new AppError(502, 'storage_error', 'Could not inspect uploaded object.');
    }
    if (!res.body) {
      throw new AppError(422, 'empty_upload', 'Uploaded file is empty.');
    }

    const hash = createHash('sha256');
    const headChunks: Uint8Array[] = [];
    let headLen = 0;
    const maxHead = 4096;
    let totalBytes = 0;

    const reader = res.body.getReader();
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value || value.byteLength === 0) continue;
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel();
          throw new AppError(413, 'payload_too_large', 'Uploaded file exceeds the 25 MB limit.');
        }
        hash.update(value);
        if (headLen < maxHead) {
          const take = Math.min(maxHead - headLen, value.byteLength);
          headChunks.push(value.subarray(0, take));
          headLen += take;
        }
      }
    } finally {
      reader.releaseLock();
    }

    if (totalBytes === 0) {
      throw new AppError(422, 'empty_upload', 'Uploaded file is empty.');
    }

    const headBytes = new Uint8Array(headLen);
    let offset = 0;
    for (const c of headChunks) {
      headBytes.set(c, offset);
      offset += c.byteLength;
    }

    return {
      sizeBytes: totalBytes,
      sha256Hex: hash.digest('hex'),
      headBytes,
    };
  }

  async listAllObjectKeys(): Promise<string[]> {
    if (!this.isAvailable()) return [];
    const storage = this.getClient().storage.from(this.bucket);
    const collected: string[] = [];

    const walk = async (prefix: string) => {
      let offset = 0;
      const limit = 100;
      for (;;) {
        const { data, error } = await storage.list(prefix, { limit, offset });
        if (error || !data || data.length === 0) break;
        for (const item of data) {
          const fullPath = prefix ? `${prefix}/${item.name}` : item.name;
          if (item.id === null) {
            await walk(fullPath);
          } else {
            collected.push(fullPath);
          }
        }
        if (data.length < limit) break;
        offset += limit;
      }
    };

    await walk('');
    return collected;
  }

  async deleteObjects(storageKeys: string[]): Promise<number> {
    if (!this.isAvailable() || storageKeys.length === 0) return 0;
    const storage = this.getClient().storage.from(this.bucket);
    let deleted = 0;
    for (let i = 0; i < storageKeys.length; i += 100) {
      const chunk = storageKeys.slice(i, i + 100);
      const { error } = await storage.remove(chunk);
      if (!error) deleted += chunk.length;
    }
    return deleted;
  }
}

export function createSupabaseStorageAdapter(opts?: {
  supabaseUrl?: string;
  serviceRoleKey?: string;
  bucket?: string;
}): StorageProvider {
  return new SupabaseStorageAdapter(opts);
}
