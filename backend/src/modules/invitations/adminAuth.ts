import { randomBytes } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { AppError } from '../../lib/errors.js';

export interface AdminAuthResult {
  userId: string;
  created: boolean;
}

export interface AdminAuthProvider {
  isAvailable(): boolean;
  ensureAuthUser(email: string): Promise<AdminAuthResult>;
  setUserPassword(userId: string, password: string): Promise<void>;
  deleteUser(userId: string): Promise<void>;
}

/**
 * Isolated Supabase Admin Auth adapter (Step 9A, D-124).
 * This is the ONLY runtime module allowed to read SUPABASE_SERVICE_ROLE_KEY.
 * Never logs the key, passwords, or raw invitation tokens.
 */
export class SupabaseAdminAuth implements AdminAuthProvider {
  private readonly url: string | undefined;
  private readonly serviceRoleKey: string | undefined;
  private client: SupabaseClient | null = null;

  constructor(opts?: { supabaseUrl?: string; serviceRoleKey?: string }) {
    this.url = opts?.supabaseUrl ?? process.env.SUPABASE_URL;
    this.serviceRoleKey = opts?.serviceRoleKey ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  }

  isAvailable(): boolean {
    return Boolean(this.url && this.url.trim() && this.serviceRoleKey && this.serviceRoleKey.trim());
  }

  private getClient(): SupabaseClient {
    if (!this.isAvailable()) {
      throw new AppError(
        503,
        'invitations_unavailable',
        'Invitation service is not configured on this server.'
      );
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

  private async findUserIdByEmail(normalizedEmail: string): Promise<string | null> {
    const admin = this.getClient().auth.admin;
    let page = 1;
    const perPage = 200;
    for (;;) {
      const { data, error } = await admin.listUsers({ page, perPage });
      if (error) {
        throw new AppError(502, 'auth_admin_error', 'Could not verify account status in Auth service.');
      }
      const match = data.users.find((u) => u.email?.toLowerCase() === normalizedEmail);
      if (match) return match.id;
      if (data.users.length < perPage) return null;
      page += 1;
    }
  }

  async ensureAuthUser(email: string): Promise<AdminAuthResult> {
    const normalized = email.trim().toLowerCase();
    const admin = this.getClient().auth.admin;
    // Unusable random password keeps sign-up closed until the invitee sets one or uses Google.
    const unusablePassword = `${randomBytes(32).toString('base64url')}Aa1!`;

    const { data, error } = await admin.createUser({
      email: normalized,
      email_confirm: true,
      password: unusablePassword,
    });

    if (!error && data.user?.id) {
      return { userId: data.user.id, created: true };
    }

    const msg = error?.message?.toLowerCase() ?? '';
    const isDuplicate =
      msg.includes('already been registered') ||
      msg.includes('already exists') ||
      error?.code === 'email_exists';

    if (isDuplicate) {
      const existingId = await this.findUserIdByEmail(normalized);
      if (existingId) {
        return { userId: existingId, created: false };
      }
    }

    throw new AppError(502, 'auth_admin_error', 'Could not provision account in Auth service.');
  }

  async setUserPassword(userId: string, password: string): Promise<void> {
    const admin = this.getClient().auth.admin;
    const { error } = await admin.updateUserById(userId, {
      password,
      email_confirm: true,
    });
    if (error) {
      const msg = error.message.toLowerCase();
      if (msg.includes('password') && (msg.includes('weak') || msg.includes('short') || msg.includes('least'))) {
        throw new AppError(422, 'weak_password', 'Password does not meet security requirements.');
      }
      throw new AppError(502, 'auth_admin_error', 'Could not save password for this account.');
    }
  }

  async deleteUser(userId: string): Promise<void> {
    const admin = this.getClient().auth.admin;
    const { error } = await admin.deleteUser(userId);
    if (error) {
      throw new AppError(502, 'auth_admin_error', 'Could not remove Auth user.');
    }
  }
}

export function createSupabaseAdminAuth(opts?: {
  supabaseUrl?: string;
  serviceRoleKey?: string;
}): AdminAuthProvider {
  return new SupabaseAdminAuth(opts);
}
