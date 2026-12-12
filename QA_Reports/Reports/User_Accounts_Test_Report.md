# Malak Ahmed Realistic Test-Account QA Report

**Tester Attribution:** Malak Ahmed  
**Execution Mode:** Playwright Real-Browser UI (`http://127.0.0.1:5192`, `VITE_USE_MOCK_API=true`)  
**Credential Handling:** Randomly generated passwords were saved **only** to a local-only file outside the Git repository (`malak_ahmed_local_credentials.json`) and are excluded from all screenshots, reports, and Git commits.  
**Live Backend Note:** As documented in `BUG-S4-002`, creating `Account Manager` and `Client` (1:1 via `POST /api/brands`) is supported on a freshly seeded PostgreSQL backend, whereas creating `Content Creator` / `EMPLOYEE` via `POST /api/users` is blocked by `400`/`409` role mismatch until `BUG-S4-002` is resolved.

---

## 1. Created Test Accounts (No Passwords Exposed)

| Role | Display Name | Email | Linked Team / Brand |
| :--- | :--- | :--- | :--- |
| **Account Manager** | `Malak Ahmed` | `malak.ahmed.am.45988@orvia-test.com` | `Malak Ahmed Team 45988` / `Malak Ahmed Brand 45988` |
| **Content Creator** | `Malak Ahmed (Creator)` | `malak.ahmed.cc.45988@orvia-test.com` | `Malak Ahmed Team 45988` |
| **Client (1:1 Brand)** | `Malak Ahmed (Client)` | `malak.ahmed.client.45988@orvia-test.com` | `Malak Ahmed Brand 45988` (1:1) |

---

## 2. Executed Scenario Results (7 Passed, 1 Test-Script Substring Issue)

| ID | Scenario | Status | Notes / Evidence |
| :--- | :--- | :---: | :--- |
| `MA-01` | Create Account Manager (`Malak Ahmed`) & verify in Users table | **PASS** | `QA_Reports/Evidence/Test_Accounts/Account_Manager_Malak_Ahmed_Created.png` |
| `MA-02` | Create Content Creator (`Malak Ahmed (Creator)`) & verify in Users table | **PASS** | `QA_Reports/Evidence/Test_Accounts/Content_Creator_Malak_Ahmed_Created.png` |
| `MA-03` | Add `Malak Ahmed` AM & CC to `Malak Ahmed Team 45988` & verify membership | **PASS** | `QA_Reports/Evidence/Test_Accounts/Malak_Ahmed_Team_Membership.png` |
| `MA-04` | Remove `Malak Ahmed` AM from team while CC remains | **FAIL** *(Test-Script Substring)* | Script checked `!includes("Malak Ahmed")`, which matched remaining `"Malak Ahmed (Creator)"`. |
| `MA-05` | Create `Malak Ahmed Brand 45988` & 1:1 Client assigned to `Malak Ahmed` AM | **PASS** | `QA_Reports/Evidence/Test_Accounts/Client_Malak_Ahmed_Created.png` |
| `MA-06` | AM `Malak Ahmed`: Dashboard, Brands, Reports, Profile accessible; Users blocked | **PASS** | `QA_Reports/Evidence/Test_Accounts/Malak_Ahmed_Role_Permissions_AM.png` |
| `MA-07` | CC `Malak Ahmed`: Dashboard, Brands, My Work/Tasks, Reports accessible; Users/Teams blocked | **PASS** | `QA_Reports/Evidence/Test_Accounts/Malak_Ahmed_Role_Permissions_CC.png` |
| `MA-08` | Client `Malak Ahmed`: 1:1 Brand isolation enforced & Admin pages blocked | **PASS** | `QA_Reports/Evidence/Test_Accounts/Malak_Ahmed_Role_Permissions_Client.png` |

---

## 3. Safe Screenshot Evidence (`QA_Reports/Evidence/Test_Accounts/`)

All 7 screenshots were inspected and confirmed to contain **zero exposed passwords or tokens**:
- `Account_Manager_Malak_Ahmed_Created.png`
- `Content_Creator_Malak_Ahmed_Created.png`
- `Client_Malak_Ahmed_Created.png`
- `Malak_Ahmed_Team_Membership.png`
- `Malak_Ahmed_Role_Permissions_AM.png`
- `Malak_Ahmed_Role_Permissions_CC.png`
- `Malak_Ahmed_Role_Permissions_Client.png`
