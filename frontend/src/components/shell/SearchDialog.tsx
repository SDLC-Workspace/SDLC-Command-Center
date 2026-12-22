import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Clock, Search, X } from 'lucide-react';
import { useSearchQuery } from '../../api/queries';
import type { SearchResultItemDto } from '../../api/types';
import { useAuth } from '../../auth/AuthProvider';
import { NeutralChip, Skeleton } from '../ui';

const RECENT_MAX = 5;

function storageKeyForUser(userId: string | undefined): string {
  return `sdlc_recent_searches:${userId ?? 'anon'}`;
}

function loadRecent(userId: string | undefined): string[] {
  try {
    const raw = window.localStorage.getItem(storageKeyForUser(userId));
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.filter((x): x is string => typeof x === 'string').slice(0, RECENT_MAX) : [];
  } catch {
    return [];
  }
}

function saveRecent(userId: string | undefined, query: string): string[] {
  const q = query.trim();
  if (q.length < 2) return loadRecent(userId);
  const next = [q, ...loadRecent(userId).filter((item) => item.toLowerCase() !== q.toLowerCase())].slice(0, RECENT_MAX);
  try {
    window.localStorage.setItem(storageKeyForUser(userId), JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

/**
 * Safely renders plain-text excerpts containing [[HL]]...[[/HL]] highlight markers
 * without dangerouslySetInnerHTML.
 */
function HighlightedText({ text }: { text: string }) {
  const parts = text.split(/(\[\[HL\]\].*?\[\[\/HL\]\])/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('[[HL]]') && part.endsWith('[[/HL]]')) {
          return (
            <mark key={idx} className="rounded-[2px] bg-warning-tint px-[2px] text-ink">
              {part.slice(6, -7)}
            </mark>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}

/**
 * S23 Global Search dialog (Figma 150:4959, 150:5301, 150:5619).
 * 720px dialog, opened via TopBar search button or `/` key (ignored inside inputs).
 */
export function SearchDialog({
  open,
  onOpenChange,
  triggerRef,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}) {
  const { me } = useAuth();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [input, setInput] = useState('');
  const [debounced, setDebounced] = useState('');
  const [recentVersion, setRecentVersion] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const recent = useMemo(
    () => (open ? loadRecent(me?.user.id) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [open, me?.user.id, recentVersion]
  );

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(input.trim()), 200);
    return () => window.clearTimeout(timer);
  }, [input]);

  const searchQ = useSearchQuery(debounced, open && debounced.length >= 2);
  const groups = searchQ.data?.groups;

  const groupedSections = useMemo(() => {
    if (!groups) return [];
    const defs: Array<{ key: string; label: string; items: SearchResultItemDto[] }> = [
      { key: 'requirements', label: 'Requirements', items: groups.requirements },
      { key: 'tasks', label: 'Tasks', items: groups.tasks },
      { key: 'documents', label: 'Documents', items: groups.documents },
      { key: 'comments', label: 'Comments', items: groups.comments },
    ];
    return defs.filter((s) => s.items.length > 0);
  }, [groups]);

  const flatItems = useMemo(() => {
    if (debounced.length < 2) {
      return recent.map((q) => ({ kind: 'recent' as const, label: q }));
    }
    return groupedSections.flatMap((sec) => sec.items.map((item) => ({ kind: 'hit' as const, item })));
  }, [debounced.length, groupedSections, recent]);

  const safeActiveIndex = flatItems.length > 0 ? Math.min(activeIndex, flatItems.length - 1) : 0;

  const handleSelectHit = (item: SearchResultItemDto) => {
    saveRecent(me?.user.id, input);
    setRecentVersion((v) => v + 1);
    onOpenChange(false);
    navigate(item.deepLink);
  };

  const handleSelectRecent = (term: string) => {
    setInput(term);
    setDebounced(term);
    setActiveIndex(0);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (flatItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (e.key === 'Enter') {
      const target = flatItems[safeActiveIndex];
      if (!target) return;
      e.preventDefault();
      if (target.kind === 'recent') handleSelectRecent(target.label);
      else handleSelectHit(target.item);
    }
  };

  let runningIdx = 0;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-scrim" />
        <DialogPrimitive.Content
          aria-describedby="search-dialog-footer"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            inputRef.current?.focus();
          }}
          onCloseAutoFocus={(e) => {
            if (triggerRef?.current) {
              e.preventDefault();
              triggerRef.current.focus();
            }
          }}
          className="fixed left-1/2 top-[10vh] z-50 flex max-h-[80vh] w-[calc(100%-32px)] max-w-[720px] -translate-x-1/2 flex-col overflow-hidden rounded-dialog border border-solid border-border bg-page"
        >
          <DialogPrimitive.Title className="sr-only">Global search</DialogPrimitive.Title>

          {/* Header input row */}
          <div className="flex items-center gap-[12px] border-b border-solid border-border px-[var(--space-24)] py-[var(--space-16)]">
            <div className="relative flex flex-1 items-center">
              <Search
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                className="pointer-events-none absolute left-[12px] text-secondary"
              />
              <input
                ref={inputRef}
                type="search"
                aria-label="Search requirements, tasks, documents, and comments"
                placeholder="Search requirements, tasks, documents..."
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                className="h-[44px] w-full rounded-control border border-solid border-border-input bg-page pl-[40px] pr-[12px] font-ui-16 text-ink placeholder:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
              />
            </div>
            <span className="hidden shrink-0 items-center gap-[6px] font-ui-12 text-secondary sm:inline-flex">
              <kbd className="rounded-[4px] border border-solid border-border bg-section px-[6px] py-[2px] font-ui-12 text-ink">
                /
              </kbd>
              to open
            </span>
            <DialogPrimitive.Close
              aria-label="Close search"
              className="inline-flex size-[40px] shrink-0 items-center justify-center rounded-control text-ink hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              <X size={20} strokeWidth={1.5} />
            </DialogPrimitive.Close>
          </div>

          {/* Results body */}
          <div className="flex-1 overflow-y-auto px-[var(--space-24)] py-[var(--space-16)]">
            {debounced.length < 2 ? (
              <div className="flex flex-col gap-[var(--space-8)]">
                <span className="font-ui-12 font-medium text-secondary">Recent searches</span>
                {recent.length === 0 ? (
                  <p className="rounded-control border border-solid border-border bg-section px-[var(--space-16)] py-[var(--space-24)] text-center font-ui-14 text-secondary">
                    Type at least 2 characters to search across your workspace.
                  </p>
                ) : (
                  <div role="listbox" aria-label="Recent searches" className="flex flex-col gap-[var(--space-8)]">
                    {recent.map((term, i) => (
                      <button
                        key={term}
                        type="button"
                        role="option"
                        aria-selected={safeActiveIndex === i}
                        onClick={() => handleSelectRecent(term)}
                        onMouseEnter={() => setActiveIndex(i)}
                        className={`flex h-[44px] w-full items-center gap-[12px] rounded-control border border-solid border-border px-[var(--space-16)] text-left font-ui-14 text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
                          safeActiveIndex === i ? 'bg-hover' : 'bg-section'
                        }`}
                      >
                        <Clock size={16} strokeWidth={1.5} className="shrink-0 text-secondary" aria-hidden="true" />
                        <span className="truncate">{term}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : searchQ.isLoading && !searchQ.data ? (
              <div className="flex flex-col gap-[12px]">
                <Skeleton className="h-[44px] w-full" />
                <Skeleton className="h-[44px] w-full" />
                <Skeleton className="h-[44px] w-full" />
              </div>
            ) : searchQ.isError ? (
              <p role="alert" className="rounded-control border border-solid border-danger bg-danger-tint p-[var(--space-16)] font-ui-14 text-danger-text">
                {searchQ.error.message || 'Search failed. Please try again.'}
              </p>
            ) : groupedSections.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-[var(--space-8)] rounded-card border border-solid border-border bg-section px-[var(--space-24)] py-[var(--space-48)] text-center">
                <Search size={20} strokeWidth={1.5} className="text-secondary" aria-hidden="true" />
                <p className="font-ui-20 text-ink">No results for &ldquo;{debounced}&rdquo;.</p>
                <p className="font-ui-14 text-secondary">Try a shorter term or check the spelling.</p>
              </div>
            ) : (
              <div role="listbox" aria-label="Search results" className="flex flex-col gap-[var(--space-16)]">
                {groupedSections.map((section) => (
                  <div key={section.key} className="flex flex-col gap-[var(--space-8)]">
                    <span className="font-ui-12 font-medium text-secondary">{section.label}</span>
                    <div className="flex flex-col gap-[var(--space-8)]">
                      {section.items.map((item) => {
                        const myIdx = runningIdx++;
                        const isActive = safeActiveIndex === myIdx;
                        return (
                          <button
                            key={`${section.key}-${item.id}`}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveIndex(myIdx)}
                            onClick={() => handleSelectHit(item)}
                            className={`flex w-full items-center justify-between gap-[12px] rounded-control border border-solid border-border px-[var(--space-16)] py-[12px] text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
                              isActive ? 'bg-hover' : 'bg-page'
                            }`}
                          >
                            <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                              <span className="truncate font-ui-14 font-medium text-ink">{item.title}</span>
                              {item.excerpt && (
                                <span className="line-clamp-1 font-ui-12 text-secondary">
                                  <HighlightedText text={item.excerpt} />
                                </span>
                              )}
                            </div>
                            {item.moduleName && <NeutralChip label={item.moduleName} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            id="search-dialog-footer"
            className="border-t border-solid border-border px-[var(--space-24)] py-[12px] font-ui-12 text-secondary"
          >
            Results include only items you can access.
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
