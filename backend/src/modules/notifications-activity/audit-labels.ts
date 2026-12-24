/**
 * Central audit log action labels, email masking, recursive redaction, and vetted IANA time zones.
 * Never store secrets, tokens, or full personal emails in audit payloads.
 */
export const AUDIT_ACTION_LABELS: Record<string, string> = {
  'task.status_change': 'Changed task status',
  'task.reopen': 'Reopened task',
  'criterion.toggle': 'Updated exit criterion',
  'comment.create': 'Posted comment',
  'comment.update': 'Edited comment',
  'comment.delete': 'Deleted comment',
  'comment.resolve': 'Resolved comment thread',
  'comment.unresolve': 'Reopened comment thread',
  'phase.transition': 'Changed phase status',
  'phase.reopen': 'Reopened phase',
  'phase.override_complete': 'Completed phase (override)',
  'approval.request': 'Requested approval',
  'approval.approve': 'Approved request',
  'approval.reject': 'Rejected request',
  'approval.withdraw': 'Withdrew approval request',
  'artifact.new_version': 'Uploaded document version',
  'alert.acknowledge': 'Acknowledged alert',
  'alert.snooze': 'Snoozed alert',
  'alert.assign': 'Assigned alert',
  'alert.resolve': 'Resolved alert',
  'alert.reopen': 'Reopened alert',
  'alert.share': 'Shared alert with client',
  'alert.unshare': 'Unshared alert from client',
  'alerts.evaluate': 'Ran alert rules',
  'persona.switch': 'Switched persona',
  'persona.clear': 'Returned to own account',
  'profile.update': 'Updated profile',
  'notification.preferences_update': 'Updated notification preferences',
  'invitation.create': 'Created invitation',
  'invitation.resend': 'Resent invitation',
  'invitation.revoke': 'Revoked invitation',
  'invitation.accept': 'Accepted invitation',
  'client.create': 'Created client',
  'client.update': 'Updated client',
  'client.archive': 'Archived client',
  'client.restore': 'Restored client',
  'project.create': 'Created project',
  'project.update': 'Updated project',
  'project.archive': 'Archived project',
  'project.restore': 'Restored project',
  'category.create': 'Created category',
  'category.update': 'Updated category',
  'category.archive': 'Archived category',
  'category.restore': 'Restored category',
  'module.create': 'Created module',
  'module.update': 'Updated module',
  'module.archive': 'Archived module',
  'module.restore': 'Restored module',
  'structure.reorder': 'Reordered project structure',
  'module_dependency.create': 'Added module dependency',
  'module_dependency.delete': 'Removed module dependency',
  'task.create': 'Created task',
  'task.update': 'Updated task',
  'task.archive': 'Archived task',
  'task.restore': 'Restored task',
  'criterion.create': 'Added exit criterion',
  'criterion.update': 'Updated exit criterion',
  'criterion.reorder': 'Reordered exit criteria',
  'criterion.delete': 'Removed exit criterion',
  'requirement.create': 'Created requirement',
  'requirement.update': 'Updated requirement',
  'milestone.create': 'Added milestone',
  'milestone.update': 'Updated milestone',
  'artifact.upload': 'Uploaded file',
  'artifact.restore_version': 'Restored artifact version',
  'artifact.figma_link': 'Linked Figma file',
  'environment.upsert': 'Updated environment URL',
  'environment.delete': 'Removed environment URL',
  'template.structure_create': 'Saved structure template',
  'template.structure_delete': 'Deleted structure template',
  'template.document_clone': 'Cloned document template',
  'template.document_update': 'Updated document template',
  'template.criteria_update': 'Updated exit criteria defaults',
  'member.update': 'Updated project member',
  'member.remove': 'Removed project member',
  'member.reactivate': 'Reactivated project member',
  'demo.reset': 'Reset demo data',
};

export function getAuditActionLabel(action: string): string {
  return AUDIT_ACTION_LABELS[action] ?? action.replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function maskEmail(email: string): string {
  const trimmed = email.trim().toLowerCase();
  const at = trimmed.indexOf('@');
  if (at <= 0) return '***';
  const local = trimmed.slice(0, at);
  const domain = trimmed.slice(at + 1);
  return `${local[0]}***@${domain}`;
}

const SECRET_KEY_RE = /(password|passwd|secret|token|apikey|api_key|service_role|authorization|cookie|hash|jwt)/i;
const EMAIL_KEY_RE = /email/i;
const EMAIL_VALUE_RE = /\b([a-zA-Z0-9._%+-])([a-zA-Z0-9._%+-]*)@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\b/g;

export function redactAuditValue(value: unknown): unknown {
  if (value === null || value === undefined) return value;
  if (typeof value === 'string') {
    return value.replace(EMAIL_VALUE_RE, (_m, first: string, _rest: string, domain: string) => `${first.toLowerCase()}***@${domain.toLowerCase()}`);
  }
  if (Array.isArray(value)) {
    return value.map((item) => redactAuditValue(item));
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (SECRET_KEY_RE.test(k)) {
        out[k] = '[REDACTED]';
      } else if (EMAIL_KEY_RE.test(k) && typeof v === 'string') {
        out[k] = maskEmail(v);
      } else {
        out[k] = redactAuditValue(v);
      }
    }
    return out;
  }
  return value;
}

export function redactAuditRecord(record: unknown): Record<string, unknown> | null {
  if (!record || typeof record !== 'object' || Array.isArray(record)) return null;
  return redactAuditValue(record) as Record<string, unknown>;
}

/**
 * Vetted IANA time zones for S28 Settings Profile select.
 */
export const VETTED_TIME_ZONES: ReadonlyArray<{ value: string; label: string }> = [
  { value: 'UTC', label: '(UTC+00:00) UTC' },
  { value: 'Asia/Kolkata', label: '(UTC+05:30) Kolkata' },
  { value: 'Asia/Singapore', label: '(UTC+08:00) Singapore' },
  { value: 'Asia/Dubai', label: '(UTC+04:00) Dubai' },
  { value: 'Asia/Tokyo', label: '(UTC+09:00) Tokyo' },
  { value: 'Europe/London', label: '(UTC+00:00) London' },
  { value: 'Europe/Berlin', label: '(UTC+01:00) Berlin' },
  { value: 'Europe/Paris', label: '(UTC+01:00) Paris' },
  { value: 'America/New_York', label: '(UTC-05:00) New York' },
  { value: 'America/Chicago', label: '(UTC-06:00) Chicago' },
  { value: 'America/Denver', label: '(UTC-07:00) Denver' },
  { value: 'America/Los_Angeles', label: '(UTC-08:00) Los Angeles' },
  { value: 'Australia/Sydney', label: '(UTC+10:00) Sydney' },
];

export const VETTED_TIME_ZONE_SET = new Set(VETTED_TIME_ZONES.map((z) => z.value));
