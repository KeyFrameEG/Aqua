import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Arabic-Indic (٠-٩, U+0660) and Extended/Persian (۰-۹, U+06F0) digits -> 0-9. */
export function toWesternDigits(value: string): string {
  return value.replace(/[٠-٩۰-۹]/g, (d) =>
    String(d.charCodeAt(0) - (d >= '۰' ? 0x06f0 : 0x0660)));
}

/**
 * Normalizes a phone number: Western digits, optional leading +, separators (spaces, dashes, brackets) removed.
 * Returns null when the input is not a valid phone number (7-15 digits).
 */
export function normalizePhone(raw: string): string | null {
  const value = toWesternDigits(raw ?? '').trim();
  if (!/^\+?[\d\s\-()]+$/.test(value)) { return null; }
  const digits = value.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) { return null; }
  return (value.startsWith('+') ? '+' : '') + digits;
}

/** Required, ignoring surrounding whitespace. */
export const requiredText: ValidatorFn = (c: AbstractControl): ValidationErrors | null =>
  String(c.value ?? '').trim() ? null : { required: true };

/** Minimum length of the trimmed value (skipped when empty, so `required` reports that case). */
export function minTrimmedLength(min: number): ValidatorFn {
  return (c) => {
    const v = String(c.value ?? '').trim();
    return v && v.length < min ? { minlength: { requiredLength: min, actualLength: v.length } } : null;
  };
}

/** Phone format (skipped when empty). */
export const phone: ValidatorFn = (c) =>
  !String(c.value ?? '').trim() || normalizePhone(c.value) ? null : { phone: true };

/** Optional email: valid only if filled in. Stricter than Validators.email (requires a dot in the domain). */
export const optionalEmail: ValidatorFn = (c) => {
  const v = String(c.value ?? '').trim();
  return !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : { email: true };
};
