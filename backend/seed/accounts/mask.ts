/**
 * Masks an email address so logs/console output never print full personal emails.
 * Example: "alice.smith@gmail.com" -> "a***@gmail.com"
 */
export function maskEmail(email: string): string {
  const trimmed = email.trim().toLowerCase();
  const at = trimmed.indexOf('@');
  if (at <= 0) return '***';
  const local = trimmed.slice(0, at);
  const domain = trimmed.slice(at + 1);
  return `${local[0]}***@${domain}`;
}
