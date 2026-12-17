import DOMPurify from 'dompurify';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

/**
 * Sanitizes HTML strings before rendering to prevent XSS.
 */
export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, { USE_PROFILES: { html: true } });
}

/**
 * Sanitizes file names before uploading to Supabase Storage.
 */
export function sanitizeStorageFilename(filename: string): string {
  return filename
    .normalize('NFKD')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 120);
}

/**
 * Validates and formats phone numbers (defaults to Somaliland/Somalia +252).
 */
export function formatLocalPhone(raw: string): string | null {
  const parsed = parsePhoneNumberFromString(raw, 'SO');
  if (!parsed || !parsed.isValid()) return null;
  return parsed.formatInternational();
}

/**
 * Ensures external URLs only use safe http/https schemes.
 */
export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
