import { useEffect, useRef, useState } from 'react';
import { useAuth, type PersonaOption } from '../../auth/AuthProvider';
import { LABELS } from '../../config/labels';

interface PersonaSwitcherMenuProps {
  onClose: () => void;
}

/**
 * Anchored menu on the sidebar user block.
 * Non-switchers see only Sign out. Admins with canSwitchPersona see all 18 personas + Return to my account + Sign out.
 * Deviation: no standalone Figma frame exists; styled strictly from existing Figma tokens (popover/menu patterns).
 */
export function PersonaSwitcherMenu({ onClose }: PersonaSwitcherMenuProps) {
  const { me, fetchPersonas, switchPersona, signOut } = useAuth();
  const [personas, setPersonas] = useState<PersonaOption[]>([]);
  const [loading, setLoading] = useState(() => Boolean(me?.canSwitchPersona));
  const [busyCode, setBusyCode] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [onClose]);

  useEffect(() => {
    if (!me?.canSwitchPersona) return;
    let active = true;
    fetchPersonas()
      .then((list) => {
        if (active) setPersonas(list);
      })
      .catch(() => {
        if (active) setErr('Could not load personas.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [me?.canSwitchPersona, fetchPersonas]);

  const handleSelect = async (code: string | null) => {
    setBusyCode(code ?? '__clear__');
    setErr(null);
    try {
      await switchPersona(code);
      onClose();
    } catch {
      setErr('Could not switch persona.');
    } finally {
      setBusyCode(null);
    }
  };

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Account menu"
      className="absolute bottom-[52px] left-0 z-50 flex w-[264px] flex-col rounded-card border border-solid border-border bg-page p-[var(--space-8)] shadow-none"
    >
      {me?.canSwitchPersona && (
        <>
          <div className="px-[var(--space-8)] py-[var(--space-4)]">
            <span className="font-ui-12 text-secondary">View as persona (admin)</span>
          </div>
          {me.actingAs && (
            <button
              type="button"
              role="menuitem"
              disabled={busyCode !== null}
              onClick={() => handleSelect(null)}
              className="flex h-[36px] w-full items-center rounded-control px-[var(--space-8)] text-left font-ui text-[14px] font-medium leading-[20px] text-success-text transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              {LABELS.returnToAccount}
            </button>
          )}
          {loading && <p className="font-ui-12 px-[var(--space-8)] py-[var(--space-8)] text-secondary">Loading personas...</p>}
          {err && <p className="font-ui-12 px-[var(--space-8)] py-[var(--space-4)] text-danger-text">{err}</p>}
          <div className="max-h-[260px] overflow-y-auto">
            {personas.map((p) => {
              const active = me.persona?.code === p.code && me.actingAs;
              return (
                <button
                  key={p.code ?? p.name}
                  type="button"
                  role="menuitem"
                  disabled={busyCode !== null || !p.code}
                  onClick={() => p.code && handleSelect(p.code)}
                  className={`flex w-full flex-col items-start rounded-control px-[var(--space-8)] py-[6px] text-left transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
                    active ? 'bg-hover' : ''
                  }`}
                >
                  <span className="font-ui w-full truncate text-[13px] font-medium leading-[18px] text-ink">
                    {p.name}
                    {active ? ' (current)' : ''}
                  </span>
                  <span className="font-ui-12 w-full truncate text-secondary">
                    {p.roleLabel ?? p.projectRole ?? p.side}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="my-[var(--space-8)] h-px w-full bg-border" />
        </>
      )}
      <button
        type="button"
        role="menuitem"
        onClick={async () => {
          onClose();
          await signOut();
        }}
        className="flex h-[36px] w-full items-center rounded-control px-[var(--space-8)] text-left font-ui text-[14px] font-medium leading-[20px] text-ink transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
      >
        {LABELS.signOut}
      </button>
    </div>
  );
}
