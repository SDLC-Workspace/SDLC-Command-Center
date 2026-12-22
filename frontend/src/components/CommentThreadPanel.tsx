import { useRef, useState } from 'react';
import { AtSign } from 'lucide-react';
import {
  useAlertCommentsQuery,
  useArtifactCommentsQuery,
  useCreateCommentMutation,
  useDeleteCommentMutation,
  useMentionablesQuery,
  usePhaseCommentsQuery,
  useResolveCommentMutation,
  useUpdateCommentMutation,
} from '../api/queries';
import type { CommentItemDto, MentionableItem } from '../api/types';
import { ApiError } from '../lib/api';
import {
  Button,
  CommentItem,
  ConflictDialog,
  EmptyState,
  ErrorState,
  ModalDialog,
  RoleChip,
  SegmentedControl,
  SkeletonCard,
  SurfaceCard,
  UserAvatar,
  useToast,
} from './ui';
import { LABELS } from '../config/labels';

/**
 * Reusable threaded comment panel matching Figma 136:5743 (Discussion / mention list open).
 * Supports phase_instance, artifact, and alert targets.
 */
export function CommentThreadPanel({
  targetType,
  targetId,
  isClientView,
  canComment = true,
  canCommentInternal = true,
}: {
  targetType: 'phase_instance' | 'artifact' | 'alert';
  targetId: string;
  isClientView: boolean;
  canComment?: boolean;
  canCommentInternal?: boolean;
}) {
  const phaseQ = usePhaseCommentsQuery(targetId, targetType === 'phase_instance');
  const artQ = useArtifactCommentsQuery(targetId, targetType === 'artifact');
  const alertQ = useAlertCommentsQuery(targetId, targetType === 'alert');
  const query = targetType === 'phase_instance' ? phaseQ : targetType === 'artifact' ? artQ : alertQ;

  const { showToast } = useToast();
  const [filter, setFilter] = useState<'all' | 'internal' | 'shared'>(isClientView ? 'shared' : 'all');
  const [composerBody, setComposerBody] = useState('');
  const [visibility, setVisibility] = useState<'internal' | 'shared'>(
    isClientView || !canCommentInternal ? 'shared' : 'internal'
  );
  const [mentionOpen, setMentionOpen] = useState(false);
  const [mentionQuery, setMentionQuery] = useState('');
  const [replyTarget, setReplyTarget] = useState<CommentItemDto | null>(null);
  const [editing, setEditing] = useState<{ id: string; version: number; body: string } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CommentItemDto | null>(null);
  const [conflictOpen, setConflictOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const effectiveVis: 'internal' | 'shared' = replyTarget
    ? replyTarget.visibility
    : isClientView || !canCommentInternal
    ? 'shared'
    : visibility;

  const mentionablesQ = useMentionablesQuery(targetType, targetId, effectiveVis, mentionOpen);
  const createMut = useCreateCommentMutation(targetType, targetId);
  const updateMut = useUpdateCommentMutation();
  const deleteMut = useDeleteCommentMutation();
  const resolveMut = useResolveCommentMutation();

  const handleApiError = (err: unknown, fallback: string) => {
    if (err instanceof ApiError && err.status === 409) {
      setConflictOpen(true);
      return;
    }
    showToast(err instanceof Error ? err.message : fallback, 'error');
  };

  const insertMention = (person: MentionableItem) => {
    if (!person.code) return;
    const token = `@[${person.name}](${person.code}) `;
    const el = textareaRef.current;
    if (el) {
      const start = el.selectionStart ?? composerBody.length;
      const before = composerBody.slice(0, start);
      const after = composerBody.slice(start);
      const atIdx = before.lastIndexOf('@');
      const nextBefore = atIdx >= 0 && !before.slice(atIdx).includes(' ') ? before.slice(0, atIdx) : before;
      setComposerBody(`${nextBefore}${token}${after}`);
    } else {
      setComposerBody((prev) => `${prev}${prev.endsWith(' ') || prev === '' ? '' : ' '}${token}`);
    }
    setMentionOpen(false);
    setMentionQuery('');
    textareaRef.current?.focus();
  };

  const handleComposerChange = (val: string) => {
    setComposerBody(val);
    const tail = val.slice(Math.max(0, val.length - 32));
    const match = /(?:^|\s)@([A-Za-z0-9 ]*)$/.exec(tail);
    if (match) {
      setMentionOpen(true);
      setMentionQuery(match[1] ?? '');
    }
  };

  const handlePost = async () => {
    const trimmed = composerBody.trim();
    if (!trimmed) return;
    try {
      await createMut.mutateAsync({
        body: trimmed,
        visibility: effectiveVis,
        parentId: replyTarget?.id ?? null,
      });
      setComposerBody('');
      setReplyTarget(null);
      setMentionOpen(false);
      showToast(replyTarget ? 'Reply posted.' : 'Comment posted.', 'success');
    } catch (err) {
      handleApiError(err, 'Could not post comment.');
    }
  };

  const handleSaveEdit = async () => {
    if (!editing || !editing.body.trim()) return;
    try {
      await updateMut.mutateAsync({
        commentId: editing.id,
        body: { body: editing.body.trim(), version: editing.version },
      });
      setEditing(null);
      showToast('Comment updated.', 'success');
    } catch (err) {
      handleApiError(err, 'Could not update comment.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMut.mutateAsync({ commentId: deleteTarget.id, version: deleteTarget.version });
      setDeleteTarget(null);
      showToast('Comment deleted.', 'success');
    } catch (err) {
      handleApiError(err, 'Could not delete comment.');
    }
  };

  const handleToggleResolve = async (c: CommentItemDto) => {
    try {
      await resolveMut.mutateAsync({
        commentId: c.id,
        resolved: !c.resolvedAt,
        version: c.version,
      });
      showToast(c.resolvedAt ? 'Thread reopened.' : 'Thread marked resolved.', 'success');
    } catch (err) {
      handleApiError(err, 'Could not update thread.');
    }
  };

  if (query.isLoading && !query.data) return <SkeletonCard rows={4} />;
  if (query.isError) return <ErrorState requestId={query.error.requestId} onRetry={() => void query.refetch()} />;

  const items = query.data?.items ?? [];
  const filtered = items.filter((c) => {
    if (isClientView) return c.visibility === 'shared';
    if (filter === 'all') return true;
    return c.visibility === filter;
  });

  const roots = filtered.filter((c) => !c.parentCommentId);
  const repliesByParent = new Map<string, CommentItemDto[]>();
  for (const c of filtered) {
    if (c.parentCommentId) {
      const arr = repliesByParent.get(c.parentCommentId) ?? [];
      arr.push(c);
      repliesByParent.set(c.parentCommentId, arr);
    }
  }
  const orphanReplies = filtered.filter((c) => c.parentCommentId && !roots.some((r) => r.id === c.parentCommentId));
  const topLevel = [...roots, ...orphanReplies];

  const mentionCandidates = (mentionablesQ.data?.items ?? []).filter((p) => {
    const q = mentionQuery.trim().toLowerCase();
    return !q || p.name.toLowerCase().includes(q) || (p.code ?? '').toLowerCase().includes(q);
  });

  const renderComment = (c: CommentItemDto, isReply = false) => {
    const isEditing = editing?.id === c.id;
    return (
      <CommentItem
        key={c.id}
        authorName={c.authorName}
        authorRole={c.authorRole}
        postedDate={c.postedDate}
        body={c.body}
        visibility={c.visibility}
        isReply={isReply}
        isDeleted={c.isDeleted}
        editedAt={c.editedAt}
        resolvedAt={c.resolvedAt}
        actions={
          !c.isDeleted && !isEditing ? (
            <>
              {canComment && !isReply && (
                <button
                  type="button"
                  onClick={() => {
                    setReplyTarget(c);
                    textareaRef.current?.focus();
                  }}
                  className="font-ui-12 font-medium text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                >
                  Reply
                </button>
              )}
              {c.canResolve && (
                <button
                  type="button"
                  onClick={() => void handleToggleResolve(c)}
                  className="font-ui-12 font-medium text-secondary hover:text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                >
                  {c.resolvedAt ? 'Unresolve' : 'Resolve'}
                </button>
              )}
              {c.canEdit && (
                <button
                  type="button"
                  onClick={() => setEditing({ id: c.id, version: c.version, body: c.body })}
                  className="font-ui-12 font-medium text-secondary hover:text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                >
                  Edit
                </button>
              )}
              {c.canDelete && (
                <button
                  type="button"
                  onClick={() => setDeleteTarget(c)}
                  className="font-ui-12 font-medium text-danger-text hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                >
                  Delete
                </button>
              )}
            </>
          ) : undefined
        }
      >
        {isEditing && (
          <div className="mt-[4px] flex flex-col gap-[8px]">
            <textarea
              aria-label="Edit comment"
              value={editing.body}
              onChange={(e) => setEditing({ ...editing, body: e.target.value })}
              className="min-h-[72px] w-full rounded-control border border-solid border-border-input bg-page p-[12px] font-ui-14 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            />
            <div className="flex items-center gap-[8px]">
              <Button variant="primary" size="s" disabled={updateMut.isPending || !editing.body.trim()} onClick={() => void handleSaveEdit()}>
                {updateMut.isPending ? 'Saving...' : 'Save'}
              </Button>
              <Button variant="ghost" size="s" onClick={() => setEditing(null)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </CommentItem>
    );
  };

  return (
    <div className="flex flex-col gap-[var(--space-24)]">
      {!isClientView && (
        <div className="flex flex-wrap items-center justify-between gap-[12px]">
          <SegmentedControl
            ariaLabel="Filter discussion visibility"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All' },
              { value: 'internal', label: 'Internal' },
              { value: 'shared', label: 'Client-visible' },
            ]}
          />
          <span className="font-ui-14 text-secondary tabular-nums">{filtered.length} comments</span>
        </div>
      )}

      {topLevel.length === 0 ? (
        <EmptyState
          title="No comments yet."
          description={
            query.data?.reason === 'no_shared_items'
              ? LABELS.noSharedItemsReason
              : 'Start a conversation below with your team or stakeholders.'
          }
        />
      ) : (
        <div className="flex flex-col gap-[var(--space-16)]">
          {topLevel.map((comment) => {
            const replies = repliesByParent.get(comment.id) ?? [];
            return (
              <SurfaceCard key={comment.id} padding="md">
                <div className="flex flex-col gap-[var(--space-16)]">
                  {renderComment(comment, false)}
                  {replies.map((r) => renderComment(r, true))}
                </div>
              </SurfaceCard>
            );
          })}
        </div>
      )}

      {/* Composer matching Figma 136:5743 */}
      <SurfaceCard tone="section" padding="sm">
        <div className="flex flex-col gap-[12px]">
          {replyTarget && (
            <div className="flex items-center justify-between gap-[8px] rounded-control border border-solid border-border bg-page px-[12px] py-[6px] font-ui-12 text-secondary">
              <span>
                Replying to <strong className="text-ink">{replyTarget.authorName ?? 'Member'}</strong> (inherits{' '}
                {replyTarget.visibility === 'shared' ? 'Client-visible' : 'Internal'})
              </span>
              <button
                type="button"
                onClick={() => setReplyTarget(null)}
                className="font-medium text-ink hover:underline"
              >
                Cancel
              </button>
            </div>
          )}
          <textarea
            ref={textareaRef}
            aria-label="Write a comment"
            placeholder={canComment ? 'Write a comment... Use @ to mention someone.' : 'Comments are read-only for your role.'}
            value={composerBody}
            disabled={!canComment || createMut.isPending}
            onChange={(e) => handleComposerChange(e.target.value)}
            className="min-h-[88px] w-full resize-y rounded-control border border-solid border-border-input bg-page p-[12px] font-ui-14 text-ink placeholder:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink disabled:bg-hover disabled:text-disabled"
          />
          <div className="flex flex-wrap items-center justify-between gap-[var(--space-8)]">
            <div className="flex flex-wrap items-center gap-[8px]">
              {!isClientView && canCommentInternal && !replyTarget ? (
                <SegmentedControl
                  ariaLabel="Comment visibility"
                  value={visibility}
                  onChange={(next) => {
                    setVisibility(next);
                  }}
                  options={[
                    { value: 'internal', label: 'Internal' },
                    { value: 'shared', label: 'Client-visible' },
                  ]}
                />
              ) : (
                <span className="font-ui-12 text-secondary">
                  {effectiveVis === 'shared' ? 'Client-visible' : 'Internal only'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-[8px]">
              <Button
                variant="secondary"
                size="s"
                aria-label="Mention a team member"
                aria-expanded={mentionOpen}
                disabled={!canComment}
                onClick={() => setMentionOpen((v) => !v)}
              >
                <AtSign size={16} strokeWidth={1.5} aria-hidden="true" />
              </Button>
              <Button
                variant="primary"
                size="s"
                disabled={!canComment || !composerBody.trim() || createMut.isPending}
                onClick={() => void handlePost()}
              >
                {createMut.isPending ? 'Posting...' : 'Post'}
              </Button>
            </div>
          </div>

          {mentionOpen && (
            <div
              role="listbox"
              aria-label="Mentionable people"
              className="flex max-h-[220px] flex-col gap-[2px] overflow-y-auto rounded-card border border-solid border-border bg-page p-[var(--space-8)]"
            >
              {mentionablesQ.isLoading ? (
                <span className="px-[8px] py-[6px] font-ui-12 text-secondary">Loading members...</span>
              ) : mentionCandidates.length === 0 ? (
                <span className="px-[8px] py-[6px] font-ui-12 text-secondary">
                  No eligible members can view this {effectiveVis === 'internal' ? 'internal ' : ''}thread.
                </span>
              ) : (
                mentionCandidates.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    role="option"
                    aria-selected="false"
                    onClick={() => insertMention(p)}
                    className="flex w-full items-center justify-between gap-[12px] rounded-control px-[8px] py-[6px] text-left hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                  >
                    <span className="flex min-w-0 items-center gap-[8px]">
                      <UserAvatar name={p.name} size={24} />
                      <span className="truncate font-ui-14 font-medium text-ink">{p.name}</span>
                      {p.code && <span className="font-ui-12 text-secondary tabular-nums">{p.code}</span>}
                    </span>
                    <RoleChip role={p.roleLabel ?? p.role} />
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </SurfaceCard>

      <ModalDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete comment?"
        description="This comment will be replaced with 'This comment was deleted.' for everyone in the thread."
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="primary" disabled={deleteMut.isPending} onClick={() => void handleConfirmDelete()}>
              {deleteMut.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </>
        }
      >
        <p className="font-ui-14 text-secondary">Replies will remain visible below it.</p>
      </ModalDialog>

      <ConflictDialog
        open={conflictOpen}
        onOpenChange={setConflictOpen}
        onReload={() => {
          setConflictOpen(false);
          setEditing(null);
          void query.refetch();
        }}
      />
    </div>
  );
}
