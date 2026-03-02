# QA Planning Sheet — Exercise 1: Zero Bank

## 1. Objective

Perform smoke testing and functional testing on http://zero.webappsecurity.com to verify three core requirements, document bugs, and deliver a test run report.

## 2. Scope

**URL:** http://zero.webappsecurity.com
**Login credentials:** username / password

### Features In Scope

| #   | Requirement                                    | Pages Affected                                     |
| --- | ---------------------------------------------- | -------------------------------------------------- |
| R1  | Main navigation displayed in all internal tabs | All public pages + all authenticated banking pages |
| R2  | Layout adapts to mobile device screens         | All pages at mobile viewports                      |
| R3  | Feedback form validates inputs before sending  | `/feedback.html`, `/sendFeedback.html`             |

### Pages In Scope

**Public (unauthenticated):**

- `/index.html` (Homepage)
- `/online-banking.html` (Online Banking)
- `/feedback.html` (Feedback form)
- `/login.html` (Login)
- `/forgot-password.html` (Forgot Password)
- `/search.html` (Search Results)
- `/sendFeedback.html` (Feedback success)

**Authenticated (after login):**

- `/bank/account-summary.html`
- `/bank/account-activity.html`
- `/bank/transfer-funds.html`
- `/bank/pay-bills.html`
- `/bank/money-map.html`
- `/bank/online-statements.html`

### Out of Scope

- Security/penetration testing (XSS, SQL injection, CSRF)
- Performance testing
- Backend/API testing
- Cross-browser testing (only Chrome)

## 3. Test Approach

| Test Type          | Purpose                                                  | Scope               |
| ------------------ | -------------------------------------------------------- | ------------------- |
| Smoke Testing      | Quick verification that R1, R2, R3 work at a basic level | All 3 requirements  |
| Functional Testing | Detailed test cases for the Feedback form                | R3 only             |
| Responsive Testing | Verify layout at mobile viewport                         | R2 across all pages |

### Smoke Test Strategy

- Visit each page and verify navigation presence (R1)
- Resize to mobile viewport and check layout (R2)
- Submit feedback form with valid and empty data (R3)

### Functional Test Strategy (Feedback Section)

- Test all form fields for required validation
- Test email field format validation
- Test Clear/Reset button
- Test successful submission flow
- Test edge cases (long input, special characters)

## 4. Test Environments

| Environment | Browser                   | Viewport           | OS                      |
| ----------- | ------------------------- | ------------------ | ----------------------- |
| Desktop     | Chrome (latest)           | 1280x800           | Linux / Windows / macOS |
| Mobile      | Chrome DevTools emulation | 375x812 (iPhone X) | N/A (emulated)          |

## 5. Entry Criteria

- Website is accessible at http://zero.webappsecurity.com
- Test credentials (username/password) work
- Test environment (browser) is ready

## 6. Exit Criteria

- All smoke tests have been executed
- All Feedback form test cases have been executed
- All bugs reported with evidence on Trello board
- Test run report is complete with pass/fail per test case

## 7. Risks & Mitigations

| Risk                             | Impact                            | Mitigation                                                          |
| -------------------------------- | --------------------------------- | ------------------------------------------------------------------- |
| Demo site may go offline         | Test execution blocked            | Take screenshots during testing; document results immediately       |
| No real backend processing       | Can't verify server-side behavior | Focus on client-side validation only                                |
| SSL certificate broken on HTTPS  | Login redirect may fail           | Use HTTP; note SSL issue as a finding                               |
| Site is intentionally vulnerable | May find many issues beyond scope | Stay focused on the 3 requirements; note security issues separately |

## 8. Test Coverage Matrix

| Requirement                   | Smoke Test | Functional Test | Pages Covered                          |
| ----------------------------- | ---------- | --------------- | -------------------------------------- |
| R1 - Navigation on all tabs   | Yes        | No              | All 13 pages                           |
| R2 - Mobile responsiveness    | Yes        | No              | All 13 pages                           |
| R3 - Feedback form validation | Yes        | Yes (detailed)  | `/feedback.html`, `/sendFeedback.html` |

## 9. Deliverables

| Deliverable     | Format                       | Contents                                           |
| --------------- | ---------------------------- | -------------------------------------------------- |
| Test Cases List | Google Spreadsheet (Sheet 1) | All test case IDs, titles, steps, expected results |
| Test Run Report | Google Spreadsheet (Sheet 2) | Pass/fail status per test case, notes, evidence    |
| Bug Report      | Trello Board                 | Bug cards with severity, steps, screenshots        |

## 10. Bug Severity Definitions

| Severity | Definition                                                                     |
| -------- | ------------------------------------------------------------------------------ |
| Critical | Core functionality broken; no workaround (e.g. form submits invalid data)      |
| High     | Major feature not working as expected (e.g. navigation missing on a page)      |
| Medium   | Feature works but with issues (e.g. poor UX, missing confirmation)             |
| Low      | Minor cosmetic or non-functional issue (e.g. missing favicon, info disclosure) |
