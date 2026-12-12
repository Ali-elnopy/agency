# Sprint 4 Bug Report — Orvia2 (`RV Sprint 4`)

**Scope:** Verified defects (`FAIL`) and `BLOCKED` items only from executed Sprint 4 Backend API (`vitest` + `supertest`), Live Backend + PostgreSQL API (`run_live_e2e.mjs`), and Playwright E2E testing. *(All `PASS` test cases are tracked separately in `QA_Reports/Test_Cases/Sprint_4_Test_Cases.md`.)*

---

## 1. Verified Application Bugs (`FAIL`)

### BUG-S4-001
- **Bug ID:** `BUG-S4-001`
- **Jira Issue ID:** `RV2-1620` / Content Management Baseline (`platform-accounts` RBAC)
- **Sprint:** `RV Sprint 4`
- **Title:** `CONTENT_CREATOR` is permitted to create Platform Accounts (`POST /api/platform-accounts` returns `201` instead of `403`)
- **Layer / Owner:** `Integration / Test Contract` (Backend allows `CONTENT_CREATOR` by design)
- **Description:** Backend `PlatformAccountsService.create` intentionally permits `CONTENT_CREATOR` (`isContentCreatorUser(user)`), whereas `tests/content-management-access.test.js` asserts `403`. Backend behaves as implemented; the failure is a test/integration contract mismatch.
- **Preconditions:** Authenticated user with canonical role `CONTENT_CREATOR` belonging to a team assigned to `brandId: 201`.
- **Steps to Reproduce:**
  1. Run `npx vitest run tests/content-management-access.test.js` in `backend/` with `DIRECT_URL` set.
  2. Send `POST /api/platform-accounts` as `CONTENT_CREATOR` with `{ brandId: 201, platform: 'Instagram', accountName: '@new' }`.
- **Expected Result:** HTTP `403 Forbidden`.
- **Actual Result:** HTTP `201 Created` (`AssertionError: expected 201 to be 403`).
- **Severity / Priority:** Medium / Medium
- **Screenshot Evidence:** N/A (Backend API Vitest failure in `backend/tests/content-management-access.test.js:259`).
- **Related Test Case:** `tests/content-management-access.test.js`

---

### BUG-S4-002
- **Bug ID:** `BUG-S4-002`
- **Jira Issue ID:** `RV2-1620`, `RV2-1632`, `RV2-1689`–`RV2-1707`, `RV2-1789`–`RV2-1807` (Downstream Blocker)
- **Sprint:** `RV Sprint 4`
- **Title:** `POST /api/users` cannot create `EMPLOYEE`, `CONTENT_CREATOR`, or `CREATIVE` users on a freshly seeded database (Role enum vs `seed.js` mismatch)
- **Layer / Owner:** `Integration / Seed Alignment` (Frontend/Seed contract vs. Backend `users.validation.js`)
- **Description:** Backend `createUserSchema` (`users.validation.js`) strictly enforces `["ADMIN", "ACCOUNT_MANAGER", "TEAM_LEADER", "EMPLOYEE"]` as the Backend contract, whereas `prisma/seed.js` and Frontend/Integration callers send `CONTENT_CREATOR`/`CREATIVE` or expect `EMPLOYEE` seeded (`409`/`400`). Additionally, `npm run seed:demo` fails with `409` (`Account Manager` job title missing).
- **Preconditions:** Fresh PostgreSQL database migrated and seeded with `npm run db:seed`.
- **Steps to Reproduce:**
  1. Authenticate as `admin@agency.local` (`POST /api/auth/login`).
  2. Send `POST /api/users` with `roleName: "EMPLOYEE"` -> observe `409`.
  3. Send `POST /api/users` with `roleName: "CONTENT_CREATOR"` -> observe `400`.
- **Expected Result:** Admin can create Content Creator / Creative / Employee accounts via `POST /api/users` on a seeded database.
- **Actual Result:** `409` for `EMPLOYEE` and `400` for `CONTENT_CREATOR`/`CREATIVE`.
- **Severity / Priority:** Critical / High
- **Screenshot Evidence:** N/A (Captured in `LIVE-S4-00` of `live_e2e_results.json`; downstream `403` on `POST /api/content-items` in `LIVE-S4-01`).
- **Related Test Case:** `LIVE-S4-00`, `LIVE-S4-01`, `LIVE-S4-02a`

---

### BUG-S4-003
- **Bug ID:** `BUG-S4-003`
- **Jira Issue ID:** `RV2-2012` / Frontend–Backend Integration
- **Sprint:** `RV Sprint 4`
- **Title:** Live UI triggers unauthorized `GET /api/v1/users` (`403`) for non-Admin roles & `admin@agency.local` live UI login failed in `LIVE-E2E-01`
- **Layer / Owner:** `Frontend UI` | `Frontend–Backend Integration`
- **Description:** Backend correctly enforces `403 Forbidden` on `GET /api/v1/users` for non-Admin roles; the Frontend UI triggers this unauthorized request during non-Admin navigation, and live UI login for `admin@agency.local` (`LIVE-E2E-01`) failed (`adminOk=false, authedAfterReload=false`) with `net::ERR_SOCKET_NOT_CONNECTED`.
- **Preconditions:** Live Backend (`5001`) + Frontend Vite dev server (`5175`) running.
- **Steps to Reproduce:**
  1. Open `http://127.0.0.1:5175` in Playwright Chromium.
  2. Attempt Admin login (`admin@agency.local` / `ChangeMe123!`) and non-Admin navigation.
- **Expected Result:** Admin login succeeds and opens Admin Dashboard; non-Admin roles do not fire unauthorized `/api/v1/users` requests.
- **Actual Result:** `LIVE-E2E-01` failed and `GET /api/v1/users` returned `403`.
- **Severity / Priority:** Medium / Medium
- **Screenshot Evidence:** `QA_Reports/Evidence/Sprint_4/LIVE_E2E_01_Admin_Dashboard_Reload.png`
- **Related Test Case:** `LIVE-E2E-01`

---

## 2. Blocked Live Checks (`BLOCKED`)

The following 6 live Backend + PostgreSQL content-lifecycle checks were **BLOCKED** by `BUG-S4-002` (inability to provision a `CONTENT_CREATOR` / `EMPLOYEE` user on a freshly seeded database):
- `LIVE-S4-02b` (`RV2-1632`) — Creative submits content to Internal Review (**BLOCKED**)
- `LIVE-S4-03` (`RV2-1701`) — AM returns task in Internal Review with comments (**BLOCKED**)
- `LIVE-S4-04` (`RV2-1707`, `RV2-1695`) — Creative resubmits v2 -> AM approves to Client Review (**BLOCKED**)
- `LIVE-S4-06` (`RV2-1801`, `RV2-1807`) — Client Requests Changes + stale re-approve rejected (**BLOCKED**)
- `LIVE-S4-07` (`RV2-1801`) — Full loop: Client Request Changes -> Forward -> Resubmit -> Client Approve (**BLOCKED**)
- `LIVE-S4-08` (`RV2-1676`) — Edit after approval triggers re-review (**BLOCKED**)
