/**
 * Accounts created inside the browser demo.
 *
 * The public demo build has no server, but the "Add user" and "Add brand"
 * screens still provision real logins. Those logins are kept here, in
 * localStorage, so the credentials shown on screen actually work on the sign-in
 * page instead of leaving the reviewer with an account that cannot sign in.
 *
 * This module is only used from the mock/demo code paths; it is never imported
 * by the production API flow beyond the mock branches that are compiled out of
 * a real build.
 */

const STORAGE_KEY = 'orvia_mock_accounts_v1';

const VALID_ROLES = new Set([
  'ADMIN',
  'ACCOUNT_MANAGER',
  'TEAM_LEADER',
  'EMPLOYEE',
  'CLIENT',
]);

function normalizeEmail(email) {
  return String(email ?? '').trim().toLowerCase();
}

function readRaw() {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRaw(accounts) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // The in-memory session still works when storage is unavailable.
  }
}

export function loadMockAccounts() {
  return readRaw().filter(
    (account) => account && account.email && account.password,
  );
}

/**
 * Saves (or replaces) a browser demo account so it can sign in later.
 *
 * @returns {{email: string, password: string, fullName: string, role: string} | null}
 */
export function registerMockAccount({
  email,
  password,
  fullName = '',
  role = 'EMPLOYEE',
} = {}) {
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail || typeof password !== 'string' || !password) {
    return null;
  }

  const normalizedRole = VALID_ROLES.has(role) ? role : 'EMPLOYEE';

  const account = {
    email: normalizedEmail,
    password,
    fullName: String(fullName ?? '').trim() || 'New Member',
    role: normalizedRole,
  };

  const next = [
    account,
    ...loadMockAccounts().filter((item) => item.email !== normalizedEmail),
  ];

  writeRaw(next);
  return account;
}

export function findMockAccount(email, password) {
  const normalizedEmail = normalizeEmail(email);

  return (
    loadMockAccounts().find(
      (account) =>
        account.email === normalizedEmail && account.password === password,
    ) ?? null
  );
}

export function updateMockAccountPassword(email, newPassword) {
  const normalizedEmail = normalizeEmail(email);
  const accounts = loadMockAccounts();
  const index = accounts.findIndex((account) => account.email === normalizedEmail);

  if (index < 0) return false;

  accounts[index] = { ...accounts[index], password: newPassword };
  writeRaw(accounts);
  return true;
}
