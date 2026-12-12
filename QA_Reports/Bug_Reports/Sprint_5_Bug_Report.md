# Sprint 5 Bug Report — Orvia2 (`RV Sprint 5`)

**Scope:** Verified defects (`FAIL`), `BLOCKED` checks, and Implementation Gaps only from Sprint 5 Playwright UI testing (`127.0.0.1:5185` & `127.0.0.1:5175`) and live Backend API probing (`127.0.0.1:5001/api`). *(All `PASS` test cases are tracked separately in `QA_Reports/Test_Cases/Sprint_5_Test_Cases.md`.)*

---

## 1. Verified Application Bugs (`FAIL`)

### BUG-S5-001
- **Bug ID:** `BUG-S5-001`
- **Jira Issue ID:** `RV2-1926` (Monthly Performance Report — CSV / Excel Upload)
- **Sprint:** `RV Sprint 5`
- **Title:** Monthly Performance Report `.xlsx`/`.xls` upload fails to parse metrics (`FileReader.readAsText` used on binary Excel files)
- **Layer / Owner:** `Frontend UI`
- **Description:** The Monthly Performance Report upload input (`frontend/src/agencyCleanRaw.js:5562`) advertises `accept=".csv,.xlsx,.xls,.tsv,.txt"`, but `repUp()` (`frontend/src/agencyCleanRaw.js:5524`) reads files with `FileReader.readAsText(f)`. Uploading a binary `.xlsx` file produces garbled text, causing all 5 required metrics (`Followers`, `Reach`, `Impressions`, `Engagement`, `Conversions`) to show `"Missing in the file"`.
- **Preconditions:** Logged in as Account Manager on `Reports` / Monthly Performance Report.
- **Steps to Reproduce:**
  1. Navigate to `Reports` -> `Monthly performance reports`.
  2. Upload a `.xlsx` file (`meta_test.xlsx`).
  3. Observe the `"Review the numbers we read"` modal.
- **Expected Result:** Metrics from `.xlsx`/`.xls` are parsed and populated into the review modal.
- **Actual Result:** All 5 metric inputs are blank and flagged `"Missing in the file"`.
- **Severity / Priority:** High / High
- **Screenshot Evidence:** `QA_Reports/Evidence/Sprint_5/S5_TC07_RV2-1926_XLSX_Binary_Parse_Failure.png`
- **Related Test Case:** `S5-TC-007`

---

### BUG-S5-002
- **Bug ID:** `BUG-S5-002`
- **Jira Issue ID:** `RV2-2080` (Landing Page — Company-Supplied Content & Images)
- **Sprint:** `RV Sprint 5`
- **Title:** Public Landing Page renders zero images (`imgCount=0`) and displays hardcoded placeholder case study text
- **Layer / Owner:** `Frontend UI`
- **Description:** Acceptance criteria for `RV2-2080` require company-supplied text, images, and case studies. In `landingView()` (`frontend/src/agencyCleanRaw.js:1235-1260`), there are 0 `<img>` elements (`imgCount=0`) and all three case study cards display hardcoded placeholder text `"Case study content supplied by agency"`. *(A dedicated CMS interface is not explicitly required by `RV2-2080` AC and is not reported as a defect.)*
- **Preconditions:** Unauthenticated visitor on `#landing`.
- **Steps to Reproduce:**
  1. Navigate to `#landing`.
  2. Inspect the Portfolio & Case Studies section and DOM `<img>` count.
- **Expected Result:** Supplied images and real case study content are rendered on the public landing page.
- **Actual Result:** `imgCount=0` and hardcoded placeholder text `"Case study content supplied by agency"` is displayed.
- **Severity / Priority:** Medium / Medium
- **Screenshot Evidence:** `QA_Reports/Evidence/Sprint_5/S5_TC01_RV2-2068_Landing_Page_Public.png`
- **Related Test Case:** `S5-TC-003`

---

## 2. Blocked Live Checks (`BLOCKED`) & Implementation Gaps

- **`LIVE-S5-01` & `LIVE-S5-02` (`RV2-1851`):** Live Publishing boundary checks were **BLOCKED** by `BUG-S4-002` (no `ContentItem` could be created on freshly seeded PostgreSQL).
- **Missing Sprint 5 Backend APIs & DB Persistence (`RV2-2068`–`RV2-2080`, `RV2-1926`–`RV2-1968`):** Live probes to `/api/monthly-reports` and `/api/landing/contact` returned `404 Not Found`; all 66 Sprint 5 Jira issues are `To Do` in `Jira.csv` (**Pending Scope**, not counted as confirmed bugs).
- **Flutter / Mobile App:** **Not Present in Workspace**.
