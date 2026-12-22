import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in frontend environment.');
}

const AUTH_TOKEN_KEY_RE = /^sb-.*-auth-token(\.\d+)?$/;

function isAuthCallbackUrl(): boolean {
  const { search, hash } = window.location;
  return /[?&](code|error)=/.test(search) || /(^#|&)(access_token=|type=recovery\b)/.test(hash);
}

function clearAuthTokens(storage: Storage): void {
  const keysToRemove: string[] = [];
  for (let i = 0; i < storage.length; i += 1) {
    const key = storage.key(i);
    if (key && AUTH_TOKEN_KEY_RE.test(key)) keysToRemove.push(key);
  }
  for (const key of keysToRemove) storage.removeItem(key);
}

if (typeof window !== 'undefined') {
  // Remove any legacy tokens left in localStorage from earlier builds.
  clearAuthTokens(window.localStorage);

  // Require password again on page reload (F5 / Ctrl+Shift+R) while keeping
  // OAuth/recovery redirects (type='navigate') and SPA route transitions intact.
  const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (navEntry?.type === 'reload' && !isAuthCallbackUrl()) {
    clearAuthTokens(window.sessionStorage);
  }
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    storage: typeof window !== 'undefined' ? window.sessionStorage : undefined,
  },
});
