import { createHash } from 'node:crypto';

/**
 * Pure deterministic alert fingerprint (rule key + sorted unique affected item codes).
 * Shared by the Step 4 seed loader and the Step 5 rules engine so recalculation
 * never duplicates active alerts or resets acknowledged/snoozed states.
 */
export function computeAlertFingerprint(ruleKey: string, affectedCodes: string[]): string {
  const normalizedRule = ruleKey.trim().toUpperCase();
  if (!normalizedRule) {
    throw new Error('Alert ruleKey cannot be empty');
  }
  const uniqueSorted = [...new Set(affectedCodes.map((c) => c.trim().toUpperCase()).filter(Boolean))].sort();
  if (uniqueSorted.length === 0) {
    throw new Error(`Alert fingerprint for ${normalizedRule} requires at least one affected item code`);
  }
  const payload = `${normalizedRule}:${uniqueSorted.join(',')}`;
  return createHash('sha256').update(payload, 'utf8').digest('hex');
}
