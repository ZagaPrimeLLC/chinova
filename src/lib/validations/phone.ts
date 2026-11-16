/**
 * Normalizes Nigerian phone numbers (+234 / 234 / local 0xx) while
 * permitting valid international numbers from other countries.
 */
export function normalizePhoneNumber(raw: string): string {
  const trimmed = raw.trim();
  // Strip spaces, hyphens, parentheses, and dots
  const cleaned = trimmed.replace(/[\s\-().]/g, "");

  // Local Nigerian 11-digit mobile/landline starting with 0 (e.g. 08031234567)
  if (/^0[7-9][01]\d{8}$/.test(cleaned) || /^0\d{9,10}$/.test(cleaned)) {
    return `+234${cleaned.slice(1)}`;
  }

  // Nigerian without leading + (e.g. 2348031234567)
  if (/^234\d{10}$/.test(cleaned)) {
    return `+${cleaned}`;
  }

  return cleaned;
}

export function isValidPhoneNumber(raw: string): boolean {
  const normalized = normalizePhoneNumber(raw);
  return /^\+?\d{7,15}$/.test(normalized);
}
