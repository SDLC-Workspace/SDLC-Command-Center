import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ApiError, apiFetch } from '../lib/api';
import { RealtimeStatusContext, useRealtimeSubscription } from '../lib/realtime';
import { supabase } from '../lib/supabase';

export interface MeMembership {
  projectId: string;
  projectCode: string;
  projectName: string;
  clientName: string;
  role: string;
  moduleRestricted: boolean;
}

export interface MeResponse {
  user: {
    id: string;
    email: string;
    displayName: string;
    timeZone?: string;
  };
  persona: {
    code: string | null;
    name: string;
    organisation: string | null;
    jobTitle: string | null;
    side: 'vendor' | 'client';
    roleLabel: string | null;
  } | null;
  memberships: MeMembership[];
  isPlatformAdmin: boolean;
  canSwitchPersona: boolean;
  actingAs: boolean;
  uiMode: 'team' | 'client';
  demoDate: string;
}

export interface PersonaOption {
  code: string | null;
  name: string;
  organisation: string | null;
  jobTitle: string | null;
  side: 'vendor' | 'client';
  roleLabel: string | null;
  projectRole: string | null;
  projectCode: string | null;
}

interface AuthContextValue {
  session: Session | null;
  sessionReady: boolean;
  me: MeResponse | null;
  meLoading: boolean;
  accessDenied: boolean;
  clearAccessDenied: () => void;
  signInWithPassword: (email: string, password: string) => Promise<{ error: string | null }>;
  signInWithGoogle: (returnTo?: string) => Promise<{ error: string | null }>;
  requestPasswordReset: (email: string) => Promise<{ error: string | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  switchPersona: (personCode: string | null) => Promise<void>;
  fetchPersonas: () => Promise<PersonaOption[]>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const RETURN_TO_KEY = 'sdlc_return_to';

export function saveReturnTo(path: string) {
  if (path && path !== '/login' && path !== '/403' && path !== '/set-password') {
    sessionStorage.setItem(RETURN_TO_KEY, path);
  }
}

export function consumeReturnTo(): string {
  const target = sessionStorage.getItem(RETURN_TO_KEY);
  sessionStorage.removeItem(RETURN_TO_KEY);
  if (target && target.startsWith('/') && !target.startsWith('//')) return target;
  return '/';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [session, setSession] = useState<Session | null>(null);
  const [sessionReady, setSessionReady] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);
  const realtimeStatus = useRealtimeSubscription(session, queryClient);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session ?? null);
      setSessionReady(true);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession ?? null);
      setSessionReady(true);
      if (nextSession) {
        setAccessDenied(false);
      }
    });

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  const token = session?.access_token ?? null;

  const meQuery = useQuery<MeResponse, ApiError>({
    queryKey: ['me', session?.user?.id ?? 'anon'],
    enabled: Boolean(sessionReady && token),
    retry: false,
    queryFn: () => apiFetch<MeResponse>('/me', { token }),
  });

  const meError = meQuery.error;
  const isDeniedError = Boolean(meError && meError.status === 403 && meError.code === 'account_not_allowed');

  useEffect(() => {
    const err = meQuery.error;
    if (!err) return;
    if (err.status === 401) {
      supabase.auth.signOut().finally(() => {
        queryClient.clear();
        setSession(null);
      });
    } else if (err.status === 403 && err.code === 'account_not_allowed') {
      supabase.auth.signOut().finally(() => {
        setAccessDenied(true);
        queryClient.clear();
        setSession(null);
      });
    }
  }, [meQuery.error, queryClient]);

  const signInWithPassword = useCallback(async (email: string, password: string) => {
    setAccessDenied(false);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      return { error: error.message };
    }
    return { error: null };
  }, []);

  const signInWithGoogle = useCallback(async (returnTo?: string) => {
    setAccessDenied(false);
    if (returnTo) saveReturnTo(returnTo);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    });
    if (error) {
      return { error: error.message };
    }
    return { error: null };
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/set-password`,
    });
    if (error) {
      return { error: error.message };
    }
    return { error: null };
  }, []);

  const updatePassword = useCallback(async (newPassword: string) => {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      return { error: error.message };
    }
    return { error: null };
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    queryClient.clear();
    setSession(null);
  }, [queryClient]);

  const fetchPersonas = useCallback(async () => {
    if (!token) return [];
    const res = await apiFetch<{ personas: PersonaOption[] }>('/me/personas', { token });
    return res.personas;
  }, [token]);

  const switchPersona = useCallback(
    async (personCode: string | null) => {
      if (!token) return;
      const updated = await apiFetch<MeResponse>('/me/persona', {
        method: 'POST',
        token,
        body: { personCode },
      });
      queryClient.setQueryData(['me', session?.user?.id ?? 'anon'], updated);
      await queryClient.invalidateQueries();
    },
    [token, queryClient, session?.user?.id]
  );

  const clearAccessDenied = useCallback(() => setAccessDenied(false), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      sessionReady,
      me: meQuery.data ?? null,
      meLoading: Boolean(session && meQuery.isLoading),
      accessDenied: accessDenied || isDeniedError,
      clearAccessDenied,
      signInWithPassword,
      signInWithGoogle,
      requestPasswordReset,
      updatePassword,
      signOut,
      switchPersona,
      fetchPersonas,
    }),
    [
      session,
      sessionReady,
      meQuery.data,
      meQuery.isLoading,
      accessDenied,
      isDeniedError,
      clearAccessDenied,
      signInWithPassword,
      signInWithGoogle,
      requestPasswordReset,
      updatePassword,
      signOut,
      switchPersona,
      fetchPersonas,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      <RealtimeStatusContext.Provider value={realtimeStatus}>
        {children}
      </RealtimeStatusContext.Provider>
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
