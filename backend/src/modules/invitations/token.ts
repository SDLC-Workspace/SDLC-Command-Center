import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

export const INVITE_EXPIRY_DAYS = 7;
export const INVITE_TOKEN_BYTES = 32;

export function hashInviteToken(rawToken: string): string {
  return createHash('sha256').update(rawToken, 'utf8').digest('hex');
}

export function generateInviteToken(): { rawToken: string; tokenHash: string } {
  const rawToken = randomBytes(INVITE_TOKEN_BYTES).toString('base64url');
  return { rawToken, tokenHash: hashInviteToken(rawToken) };
}

/**
 * Generates an unmatchable SHA-256 hash when revoking so the old token can never match again.
 */
export function generateRevokedTokenHash(): string {
  return hashInviteToken(`revoked:${randomBytes(32).toString('hex')}`);
}

/**
 * Constant-time SHA-256 hash comparison to prevent timing side channels.
 */
export function tokensMatchHash(rawToken: string, storedHashHex: string): boolean {
  if (!rawToken || !storedHashHex || !/^[0-9a-f]{64}$/i.test(storedHashHex)) {
    return false;
  }
  const actual = createHash('sha256').update(rawToken, 'utf8').digest();
  const expected = Buffer.from(storedHashHex, 'hex');
  if (actual.length !== expected.length) return false;
  return timingSafeEqual(actual, expected);
}

export function deriveNameFromEmail(email: string): string {
  const local = email.trim().toLowerCase().split('@')[0] ?? '';
  const cleaned = local.split('+')[0] ?? local;
  const words = cleaned
    .split(/[._-]+/)
    .map((w) => w.trim())
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1));
  return words.length > 0 ? words.join(' ').slice(0, 120) : 'Invited User';
}

export function buildInviteUrl(frontendOrigin: string, rawToken: string): string {
  const base = frontendOrigin.replace(/\/+$/, '');
  return `${base}/accept-invitation?token=${encodeURIComponent(rawToken)}`;
}

export function computeInviteExpiry(now: Date = new Date()): Date {
  return new Date(now.getTime() + INVITE_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
}
