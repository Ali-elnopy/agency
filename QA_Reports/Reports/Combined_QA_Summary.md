# Combined QA Summary — Orvia2 (Jira Sprint 4 & Sprint 5)

**Scope Source:** `Jira.csv` in workspace root (`c:\Users\Admin\Desktop\agency\Jira.csv`)  
**Strict Scope Enforcement:** Only `RV Sprint 4` (315 issues) and `RV Sprint 5` (66 issues) were in scope. All other sprints (`RV Sprint 3`: 180, `RV Sprint 6`: 340, `RV2 Sprint 1`: 109, Unassigned: 386) were excluded. No duplicate issue keys existed in `Jira.csv`.  
**Mobile / Flutter App:** **Not Present in Workspace**.

---

## 1. In-Scope Jira Breakdown (`Jira.csv`)

| Sprint | Total Issues | Stories | Tasks | Subtasks | Jira Status Breakdown |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **RV Sprint 4** | **315** | 53 *(52 functional Stories + 1 QA Story `RV2-2444` "bug report")* | 2 *(`RV2-2094`, `RV2-2443`)* | 260 | 260 Subtasks `Done`; 53 Stories + 2 Tasks `To Do` |
| **RV Sprint 5** | **66** | 11 | 0 | 55 | 11 Stories + 55 Subtasks `To Do` |
| **Combined Total** | **381** | **64** | **2** | **315** | — |

*(Clarification: In `RV Sprint 4`, the 55 parent issues consist of 52 functional feature Stories and 3 non-feature QA/documentation items: 2 Tasks [`RV2-2094` regression testing sprint 1-2, `RV2-2443` SRS document sprint-4] and 1 Story [`RV2-2444` bug report].)*

---

## 2. Executed Test Results Summary

| Sprint / Suite | Environment | Executed | Passed | Failed | Blocked | Notes |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Sprint 4 — Backend API (`vitest` + `supertest`)** | Mocked Prisma (10 suites) + `notifications.integration.test.js` (initialized Prisma) | 107 | **106** | **1** | 0 | `notifications.integration.test.js` **7/7 PASS** after Prisma client generation. 1 failure in `content-management-access.test.js` (`BUG-S4-001`). |
| **Sprint 4 — Frontend UI (Playwright Demo Mode)** | `http://127.0.0.1:5186` (`VITE_USE_MOCK_API=true`) | 20 | **18** | **2** | 0 | Both failures (`S4-TC-004`, `S4-TC-003b`) verified as **test-setup issues** (script attempted resubmission as AM; app RBAC correctly blocked it). |
| **Sprint 4 — Live Backend + PostgreSQL + Frontend (`run_live_e2e.mjs`)** | `127.0.0.1:5001` + `127.0.0.1:5175` + PostgreSQL 16 | 14 | **4** | **4** | **6** | `LIVE-S4-00` (`POST /api/users` role mismatch) blocked 6 downstream live content/review checks. `LIVE-S4-05` (IDOR), `LIVE-S4-10` (DB Notifications), `LIVE-E2E-02` (AM Requests UI) passed. |
| **Sprint 5 — Frontend UI (Playwright Demo Mode)** | `http://127.0.0.1:5185` (`VITE_USE_MOCK_API=true`) | 12 | **10** | **2** | 0 | 2 confirmed UI defects (`BUG-S5-001` `.xlsx` parse failure, `BUG-S5-002` landing page placeholders/0 images). |
| **Sprint 5 — Live Backend + PostgreSQL + Frontend (`run_live_e2e.mjs`)** | `127.0.0.1:5001` + `127.0.0.1:5175` + PostgreSQL 16 | 6 | **3** | **1** | **2** | `LIVE-S5-03` (Dashboards 200), `LIVE-S5-04` (`/monthly-reports` & `/landing/contact` 404 confirmed), `LIVE-E2E-03` (Live AM Reports UI) passed. `LIVE-E2E-01` (Admin login/reload) failed. `LIVE-S5-01`/`02` blocked by `LIVE-S4-00`. |
| **Combined Total** | All Executed Checks | **159** | **141** | **10** | **8** | **27 PNG screenshots** saved in `QA_Reports/Evidence/`. |

---

## 3. Verified Bugs & Severity Distribution

| Bug ID | Sprint | Jira Issue(s) | Title | Severity | Priority | Layer / Owner |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- |
| `BUG-S4-002` | Sprint 4 | `RV2-1620`–`RV2-1807` (blocker) | Integration/Seed role mismatch vs Backend `users.validation.js` (`409`/`400`) | **Critical** | High | `Integration / Seed Alignment` |
| `BUG-S5-001` | Sprint 5 | `RV2-1926` | `.xlsx`/`.xls` upload fails to parse metrics (`FileReader.readAsText` on binary Excel) | **High** | High | `Frontend UI` |
| `BUG-S4-001` | Sprint 4 | `RV2-1620` (Baseline RBAC) | Test/Integration contract mismatch on `POST /api/platform-accounts` (Backend allows `CONTENT_CREATOR` -> `201`) | **Medium** | Medium | `Integration / Test Contract` |
| `BUG-S4-003` | Sprint 4 | `RV2-2012` | Frontend fires unauthorized `GET /api/v1/users` (`403`) & Admin UI login/reload failed (`LIVE-E2E-01`) | **Medium** | Medium | `Frontend UI / Integration` |
| `BUG-S5-002` | Sprint 5 | `RV2-2080` | Landing Page renders `imgCount=0` and hardcoded placeholder case study text | **Medium** | Medium | `Frontend UI` |

**Verified Bug Count: 5**  
**Severity Distribution:**
- **Critical:** 1 (`BUG-S4-002`)
- **High:** 1 (`BUG-S5-001`)
- **Medium:** 3 (`BUG-S4-001`, `BUG-S4-003`, `BUG-S5-002`)
- **Low:** 0

**Implementation Gaps / Pending Scope (Separate from Verified Bugs):**
- **Sprint 5 Backend APIs & PostgreSQL Persistence** (`RV2-2068`–`RV2-2080`, `RV2-1926`–`RV2-1968`): Backend endpoints `/api/monthly-reports` and `/api/landing/contact` return `404` because Sprint 5 backend modules and Prisma tables are not yet implemented (all 66 Sprint 5 Jira issues are `To Do` in `Jira.csv`).

---

## 4. Testing Coverage & Limitations

- **Do NOT assume 100% issue-level coverage:** Individual Jira tickets (315 in Sprint 4, 66 in Sprint 5) were **not** each executed 1-to-1; instead, testing was organized by functional module and E2E workflow.
- **Sprint 4 Coverage:**
  - **Tested Modules (Mocked Backend + Demo UI):** All 13 functional Sprint 4 modules were exercised across 107 backend Vitest tests and 20 demo Playwright checks.
  - **Live Backend + DB Coverage:** Live DB Notifications, Cross-Brand IDOR isolation, Dashboard/Progress/Team Performance APIs, and Client Requests/Reports UI were verified live against PostgreSQL. However, **6 live content-lifecycle checks** (`LIVE-S4-02b`, `03`, `04`, `06`, `07`, `08`) were **BLOCKED** by `BUG-S4-002` (`POST /api/users` cannot create `CONTENT_CREATOR`/`EMPLOYEE` on a freshly seeded DB).
  - **Untested / Partially Covered:** Scheduled due-date approaching/missed notifications (`RV2-1739`) and multi-team member single-count deduplication (`RV2-1993`) were not triggered in live browser E2E.
- **Sprint 5 Coverage:**
  - **Frontend UI:** Covered Landing Page (`RV2-2068`, `RV2-2074`, `RV2-2080`) and Monthly Performance Report (`RV2-1926`–`RV2-1968`) UI flows via 12 Playwright demo checks + live Dashboard/Reports UI (`LIVE-S5-03`, `LIVE-E2E-03`).
  - **Backend API & DB Persistence:** Unimplemented (`404` confirmed in `LIVE-S5-04`), and live Publishing boundary checks (`LIVE-S5-01`, `LIVE-S5-02`) were **BLOCKED** by `BUG-S4-002`.

---

## 5. Deliverables & Evidence

- [Sprint_4_Test_Cases.md](file:///C:/Users/Admin/Desktop/agency/QA_Reports/Sprint_4_Test_Cases.md)
- [Sprint_4_Bug_Report.md](file:///C:/Users/Admin/Desktop/agency/QA_Reports/Sprint_4_Bug_Report.md)
- [Sprint_5_Test_Cases.md](file:///C:/Users/Admin/Desktop/agency/QA_Reports/Sprint_5_Test_Cases.md)
- [Sprint_5_Bug_Report.md](file:///C:/Users/Admin/Desktop/agency/QA_Reports/Sprint_5_Bug_Report.md)
- [Combined_QA_Summary.md](file:///C:/Users/Admin/Desktop/agency/QA_Reports/Combined_QA_Summary.md)
- **Evidence Folder:** `C:\Users\Admin\Desktop\agency\QA_Reports\Evidence\` (27 PNG screenshots: 14 Sprint 4 demo, 9 Sprint 5 demo, 4 Live Backend+DB+Frontend E2E)
