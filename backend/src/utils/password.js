import { randomInt } from 'node:crypto';

/**
 * Generates a temporary password that satisfies the workspace password policy
 * (12+ characters with lower/upper case, a digit and a symbol).
 *
 * Brand creation used to hand out a raw hex string, which has no uppercase
 * letter and no symbol. Any client-side or future server-side policy check
 * would reject it, so the generated credential is policy-compliant here.
 */
const LOWER = 'abcdefghjkmnpqrstuvwxyz';
const UPPER = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const DIGITS = '23456789';
const SYMBOLS = '!@#$%&*?';
const ALL = LOWER + UPPER + DIGITS + SYMBOLS;

export const TEMPORARY_PASSWORD_LENGTH = 16;

function pick(chars) {
  return chars[randomInt(0, chars.length)];
}

export function generateTemporaryPassword(length = TEMPORARY_PASSWORD_LENGTH) {
  const size = Math.max(12, Number(length) || TEMPORARY_PASSWORD_LENGTH);

  const required = [pick(LOWER), pick(UPPER), pick(DIGITS), pick(SYMBOLS)];

  while (required.length < size) {
    required.push(pick(ALL));
  }

  // Fisher–Yates shuffle so the guaranteed characters are not always first.
  for (let i = required.length - 1; i > 0; i -= 1) {
    const j = randomInt(0, i + 1);
    [required[i], required[j]] = [required[j], required[i]];
  }

  return required.join('');
}
