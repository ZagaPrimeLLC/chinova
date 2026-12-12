/**
 * Normalizes US phone numbers to E.164 (+1XXXXXXXXXX) while still accepting
 * valid international numbers written with a leading +.
 */
export function normalizePhoneNumber(raw: string): string {
  const cleaned = raw.trim().replace(/[\s\-().]/g, "");

  // US/Canada: 10 digits, or 11 starting with 1 (e.g. 973-555-0123, 1 973 555 0123)
  if (/^[2-9]\d{9}$/.test(cleaned)) return `+1${cleaned}`;
  if (/^1[2-9]\d{9}$/.test(cleaned)) return `+${cleaned}`;

  return cleaned;
}

export function isValidPhoneNumber(raw: string): boolean {
  const normalized = normalizePhoneNumber(raw);
  if (normalized.startsWith("+")) return /^\+\d{7,15}$/.test(normalized);
  return false;
}
