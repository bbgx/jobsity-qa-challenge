# Test Run Report for Exercise 1: Zero Bank

**Tester:** QA Team
**Date:** 2026-03-01
**URL:** http://zero.webappsecurity.com
**Browser:** Chrome (latest), Playwright automation
**Environment:** Desktop 1280x800 + Mobile 375x812 (emulated)

---

## Summary

| Metric           | Count |
| ---------------- | ----- |
| Total Test Cases | 63    |
| Passed           | 47    |
| Failed           | 16    |
| Pass Rate        | 74.6% |
| Bugs Reported    | 6     |

### Results by Section

| Section                      | Total | Passed | Failed | Pass Rate |
| ---------------------------- | ----- | ------ | ------ | --------- |
| SM-NAV (Navigation Smoke)    | 20    | 15     | 5      | 75%       |
| SM-MOB (Mobile Smoke)        | 14    | 9      | 5      | 64.3%     |
| SM-FB (Feedback Smoke)       | 3     | 3      | 0      | 100%      |
| FB (Feedback Functional)     | 20    | 15     | 5      | 75%       |
| OT (Login & Forgot Password) | 6     | 5      | 1      | 83.3%     |

### Results by Severity of Failed Tests

| Bug Severity | Failed Tests                                                                   |
| ------------ | ------------------------------------------------------------------------------ |
| Critical     | FB-005, FB-006, FB-007                                                         |
| High         | SM-NAV-003, SM-NAV-004, SM-NAV-005, SM-NAV-006, SM-NAV-007, SM-MOB-001, FB-012 |
| Medium       | SM-MOB-006, SM-MOB-007, SM-MOB-008, SM-MOB-012, FB-015, OT-005                 |

---

## Detailed Results: Smoke Tests, Navigation (R1)

| ID         | Title                                        | Status | Bug ID  | Notes                                             |
| ---------- | -------------------------------------------- | ------ | ------- | ------------------------------------------------- |
| SM-NAV-001 | Nav visible on Homepage                      | PASS   |         | Home, Online Banking, Feedback tabs visible       |
| SM-NAV-002 | Nav visible on Online Banking                | PASS   |         | All three tabs visible                            |
| SM-NAV-003 | Nav visible on Feedback page                 | FAIL   | BUG-001 | Main nav is completely absent, only top bar shown |
| SM-NAV-004 | Nav visible on Login page                    | FAIL   | BUG-001 | Main nav absent                                   |
| SM-NAV-005 | Nav visible on Forgot Password               | FAIL   | BUG-001 | Main nav absent                                   |
| SM-NAV-006 | Nav visible on Search Results                | FAIL   | BUG-001 | Main nav absent                                   |
| SM-NAV-007 | Nav visible on Feedback success page         | FAIL   | BUG-001 | Main nav absent, no way to navigate back          |
| SM-NAV-008 | Banking nav visible on Account Summary       | PASS   |         | Sidebar with 6 tabs visible                       |
| SM-NAV-009 | Banking nav visible on Account Activity      | PASS   |         | Sidebar visible                                   |
| SM-NAV-010 | Banking nav visible on Transfer Funds        | PASS   |         | Sidebar visible                                   |
| SM-NAV-011 | Banking nav visible on Pay Bills             | PASS   |         | Sidebar visible                                   |
| SM-NAV-012 | Banking nav visible on My Money Map          | PASS   |         | Sidebar visible                                   |
| SM-NAV-013 | Banking nav visible on Online Statements     | PASS   |         | Sidebar visible                                   |
| SM-NAV-014 | Nav links are functional (Home)              | PASS   |         | Navigates to /index.html                          |
| SM-NAV-015 | Nav links are functional (Online Banking)    | PASS   |         | Navigates to /online-banking.html                 |
| SM-NAV-016 | Nav links are functional (Feedback)          | PASS   |         | Navigates to /feedback.html                       |
| SM-NAV-017 | Zero Bank logo navigates home                | PASS   |         | Logo links to /index.html from all pages          |
| SM-NAV-018 | Main nav visible on Homepage while logged in | PASS   |         | Nav still visible after login                     |
| SM-NAV-019 | Banking nav links are functional             | PASS   |         | All 6 tabs navigate correctly                     |
| SM-NAV-020 | Search box works from any page               | PASS   |         | Navigates to /search.html with results            |

## Detailed Results: Smoke Tests, Mobile Responsiveness (R2)

| ID         | Title                                | Status | Bug ID  | Notes                                                            |
| ---------- | ------------------------------------ | ------ | ------- | ---------------------------------------------------------------- |
| SM-MOB-001 | Homepage fits mobile viewport        | FAIL   | BUG-004 | Carousel image compressed, text mispositioned, nav bar crammed   |
| SM-MOB-002 | Online Banking fits mobile viewport  | PASS   |         | Content stacks vertically, fits screen                           |
| SM-MOB-003 | Feedback page fits mobile viewport   | PASS   |         | Form fields fit, usable on mobile                                |
| SM-MOB-004 | Login page fits mobile viewport      | PASS   |         | Login form fits screen                                           |
| SM-MOB-005 | Forgot Password fits mobile viewport | PASS   |         | Form fits screen                                                 |
| SM-MOB-006 | Nav accessible on mobile Homepage    | FAIL   | BUG-004 | Nav renders as crammed horizontal text links, not mobile adapted |
| SM-MOB-007 | Nav accessible on mobile Feedback    | FAIL   | BUG-001 | Nav is absent entirely on this page (same as desktop)            |
| SM-MOB-008 | Nav accessible on mobile Login       | FAIL   | BUG-001 | Nav is absent entirely on this page (same as desktop)            |
| SM-MOB-009 | Account Summary fits mobile          | PASS   |         | Tables adapt, sidebar visible                                    |
| SM-MOB-010 | Transfer Funds fits mobile           | PASS   |         | Form adapts to mobile width                                      |
| SM-MOB-011 | Pages fit tablet viewport            | PASS   |         | Content fits at 768x1024, minor edge issues but usable           |
| SM-MOB-012 | Pages fit small mobile viewport      | FAIL   | BUG-004 | Homepage layout broken at 320x568 (same issues as 375px)         |
| SM-MOB-013 | Landscape mobile orientation         | PASS   |         | Content adapts at 812x375, no major issues                       |
| SM-MOB-014 | Feedback form usable on mobile       | PASS   |         | Form can be filled and submitted on mobile                       |

## Detailed Results: Smoke Tests, Feedback Form (R3)

| ID        | Title                         | Status | Bug ID | Notes                                                  |
| --------- | ----------------------------- | ------ | ------ | ------------------------------------------------------ |
| SM-FB-001 | Feedback form loads correctly | PASS   |        | All 4 fields and both buttons present                  |
| SM-FB-002 | Empty form is rejected        | PASS   |        | HTML5 required attribute blocks submission             |
| SM-FB-003 | Valid submission succeeds     | PASS   |        | Redirects to /sendFeedback.html with thank you message |

## Detailed Results: Functional Tests, Feedback Form (R3 Detailed)

| ID     | Title                            | Status | Bug ID  | Notes                                               |
| ------ | -------------------------------- | ------ | ------- | --------------------------------------------------- |
| FB-001 | Name field is required           | PASS   |         | HTML5 required blocks submission                    |
| FB-002 | Email field is required          | PASS   |         | HTML5 required blocks submission                    |
| FB-003 | Subject field is required        | PASS   |         | HTML5 required blocks submission                    |
| FB-004 | Comment field is required        | PASS   |         | HTML5 required blocks submission                    |
| FB-005 | Invalid email format rejected    | FAIL   | BUG-002 | "not-an-email" accepted, email field is type="text" |
| FB-006 | Email without @ rejected         | FAIL   | BUG-002 | "testgmail.com" accepted                            |
| FB-007 | Email without domain rejected    | FAIL   | BUG-002 | "test@" accepted                                    |
| FB-008 | Valid email accepted             | PASS   |         | "user@domain.com" accepted and submitted            |
| FB-009 | Clear button resets all fields   | PASS   |         | All 4 fields cleared                                |
| FB-010 | Clear button after partial fill  | PASS   |         | Partially filled fields cleared                     |
| FB-011 | Success page shows confirmation  | PASS   |         | Shows "Thank you for your comments, [Name]."        |
| FB-012 | Success page has navigation back | FAIL   | BUG-001 | No navigation on /sendFeedback.html                 |
| FB-013 | Very long input in Name field    | PASS   |         | 1000+ chars accepted, displayed on success page     |
| FB-014 | Special characters in Name       | PASS   |         | HTML safely escaped as plain text                   |
| FB-015 | Spaces-only in Name field        | FAIL   | BUG-003 | " " (spaces) accepted, no whitespace trimming       |
| FB-016 | Multiple submissions             | PASS   |         | Back button + resubmit works correctly              |
| FB-018 | Double-click Send button         | PASS   |         | Submits once, no duplicate                          |
| FB-019 | Browser back after submission    | PASS   |         | Returns to form with data, no error                 |
| FB-020 | Unicode/emoji in Name field      | PASS   |         | Unicode characters displayed correctly              |
| FB-021 | Email with subdomain accepted    | PASS   |         | "user@mail.company.co.uk" accepted                  |

## Detailed Results: Other Pages, Login & Forgot Password

| ID     | Title                                 | Status | Bug ID  | Notes                                                                                                               |
| ------ | ------------------------------------- | ------ | ------- | ------------------------------------------------------------------------------------------------------------------- |
| OT-001 | Login with valid credentials          | PASS   |         | Login works, username shown in header. Note: SSL error flashes during redirect (BUG-006) but session is established |
| OT-002 | Login with wrong credentials          | PASS   |         | Error "Login and/or password are wrong." displayed                                                                  |
| OT-003 | Login with empty fields               | PASS   |         | Server returns error message (no client-side validation, see BUG-005)                                               |
| OT-004 | Forgot Password with valid email      | PASS   |         | Confirmation shown with email address                                                                               |
| OT-005 | Forgot Password with empty email      | FAIL   | BUG-005 | Empty email accepted, shows blank confirmation                                                                      |
| OT-006 | Forgot Password link works from Login | PASS   |         | Navigates to /forgot-password.html                                                                                  |
