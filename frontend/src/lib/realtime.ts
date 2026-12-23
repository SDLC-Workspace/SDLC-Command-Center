import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { QueryClient } from '@tanstack/react-query';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';

export type RealtimeStatus = 'idle' | 'connecting' | 'live' | 'paused';

export interface RealtimeSignalPayload {
  type?: string;
  projectId?: string | null;
  targetType?: string;
  targetId?: string | null;
}

export const RealtimeStatusContext = createContext<RealtimeStatus>('idle');

export function useRealtimeStatus(): RealtimeStatus {
  return useContext(RealtimeStatusContext);
}

/**
 * Maps a signal-only broadcast message to the TanStack Query root keys to invalidate.
 * Uses prefix invalidation (`keepPreviousData` prevents layout flicker).
 */
function queryPrefixesForSignal(signal: RealtimeSignalPayload): string[] {
  const type = signal.type ?? '';
  if (type === 'reset.completed') {
    return ['*'];
  }

  const keys = new Set<string>(['home', 'notifications', 'notifications-unread']);

  if (type.startsWith('client.')) {
    keys.add('clients');
    keys.add('client-dashboard');
    keys.add('audit');
  } else if (type.startsWith('project.') || type.startsWith('structure.')) {
    keys.add('clients');
    keys.add('client-dashboard');
    keys.add('project-dashboard');
    keys.add('project-workspace');
    keys.add('project-structure');
    keys.add('category-dashboard');
    keys.add('module-overview');
    keys.add('audit');
  } else if (type.startsWith('task.') || type.startsWith('criterion.') || type.startsWith('phase.')) {
    keys.add('project-dashboard');
    keys.add('project-structure');
    keys.add('category-dashboard');
    keys.add('module-overview');
    keys.add('phase-detail');
    keys.add('phase-tasks');
    keys.add('phase-criteria');
    keys.add('phase-history');
    keys.add('phase-approvals');
    keys.add('project-alerts');
    keys.add('audit');
  } else if (type.startsWith('approval.')) {
    keys.add('project-dashboard');
    keys.add('module-overview');
    keys.add('phase-detail');
    keys.add('phase-approvals');
    keys.add('phase-criteria');
    keys.add('phase-history');
    keys.add('audit');
  } else if (type.startsWith('comment.')) {
    keys.add('phase-comments');
    keys.add('artifact-comments');
    keys.add('alert-comments');
    keys.add('alert-detail');
    keys.add('phase-detail');
  } else if (type.startsWith('alert.')) {
    keys.add('project-dashboard');
    keys.add('project-structure');
    keys.add('category-dashboard');
    keys.add('module-overview');
    keys.add('project-alerts');
    keys.add('alert-detail');
    keys.add('phase-detail');
    keys.add('audit');
  } else if (type.startsWith('artifact.')) {
    keys.add('project-workspace');
    keys.add('project-library');
    keys.add('phase-artifacts');
    keys.add('phase-documents');
    keys.add('phase-detail');
    keys.add('phase-approvals');
    keys.add('artifact-detail');
    keys.add('module-coverage');
    keys.add('audit');
  } else if (type.startsWith('milestone.')) {
    keys.add('project-dashboard');
    keys.add('phase-milestones');
    keys.add('phase-detail');
  } else if (type.startsWith('environment.')) {
    keys.add('phase-environments');
    keys.add('phase-detail');
  } else if (type.startsWith('member.')) {
    keys.add('project-members');
    keys.add('project-invitations');
    keys.add('audit');
  } else if (type.startsWith('template.')) {
    keys.add('templates-structure');
    keys.add('templates-documents');
    keys.add('templates-exit-criteria');
    keys.add('audit');
  } else {
    keys.add('project-dashboard');
    keys.add('project-structure');
    keys.add('project-alerts');
  }

  return [...keys];
}

/**
 * Subscribes the logged-in user to their private per-user Broadcast channel `user:{authUserId}`.
 * Keeps 15-second polling as fallback when disconnected; surfaces `'paused'` status to the TopBar.
 */
export function useRealtimeSubscription(session: Session | null, queryClient: QueryClient): RealtimeStatus {
  const userId = session?.user?.id ?? null;
  const accessToken = session?.access_token ?? null;
  const [status, setStatus] = useState<RealtimeStatus>('idle');
  const pendingPrefixes = useRef<Set<string>>(new Set());
  const flushTimer = useRef<number | null>(null);
  const tokenRef = useRef<string | null>(accessToken);

  useEffect(() => {
    tokenRef.current = accessToken;
    if (accessToken) {
      supabase.realtime.setAuth(accessToken);
    }
  }, [accessToken]);

  useEffect(() => {
    if (!userId || !tokenRef.current) {
      setStatus('idle');
      return;
    }

    let disposed = false;
    setStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'paused' : 'connecting');

    supabase.realtime.setAuth(tokenRef.current);

    const prefixesSet = pendingPrefixes.current;
    const scheduleFlush = (prefixes: string[]) => {
      for (const p of prefixes) prefixesSet.add(p);
      if (flushTimer.current !== null) return;
      flushTimer.current = window.setTimeout(() => {
        flushTimer.current = null;
        const batch = [...prefixesSet];
        prefixesSet.clear();
        if (batch.includes('*')) {
          void queryClient.invalidateQueries();
          return;
        }
        for (const rootKey of batch) {
          void queryClient.invalidateQueries({
            predicate: (q) => {
              const first = q.queryKey[0];
              if (typeof first !== 'string') return false;
              return first === rootKey || first.startsWith(rootKey);
            },
          });
        }
      }, 60);
    };

    const channel = supabase
      .channel(`user:${userId}`, { config: { private: true } })
      .on('broadcast', { event: 'signal' }, (msg) => {
        if (disposed) return;
        const payload = (msg?.payload ?? {}) as RealtimeSignalPayload;
        scheduleFlush(queryPrefixesForSignal(payload));
      })
      .subscribe((chanStatus) => {
        if (disposed) return;
        if (chanStatus === 'SUBSCRIBED') {
          setStatus('live');
        } else if (chanStatus === 'CHANNEL_ERROR' || chanStatus === 'TIMED_OUT' || chanStatus === 'CLOSED') {
          setStatus('paused');
        }
      });

    const onOffline = () => {
      if (!disposed) setStatus('paused');
    };
    const onOnline = () => {
      if (!disposed && tokenRef.current) {
        supabase.realtime.setAuth(tokenRef.current);
        setStatus('connecting');
      }
    };
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);

    return () => {
      disposed = true;
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
      if (flushTimer.current !== null) {
        window.clearTimeout(flushTimer.current);
        flushTimer.current = null;
      }
      prefixesSet.clear();
      void supabase.removeChannel(channel);
    };
  }, [userId, queryClient]);

  return status;
}
