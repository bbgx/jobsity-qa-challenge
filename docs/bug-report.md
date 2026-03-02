# Bug Report & Trello Board for Exercise 1: Zero Bank

**Tester:** QA Team
**Date:** 2026-03-01
**URL:** http://zero.webappsecurity.com
**Browser:** Chrome (latest), Playwright automation
**Total Bugs Found:** 6

---

## Trello Board Structure

**Board Name:** Zero Bank QA, Exercise 1

### Lists (left to right)

| #   | List Name        | Purpose                                 |
| --- | ---------------- | --------------------------------------- |
| 1   | **New**          | Newly reported bugs, not yet triaged    |
| 2   | **In Progress**  | Bug is being worked on by a developer   |
| 3   | **In Review**    | Fix implemented, awaiting code review   |
| 4   | **Ready for QA** | Fix merged, waiting for QA verification |
| 5   | **Verified**     | QA confirmed the fix works              |
| 6   | **Closed**       | Bug fully resolved and deployed         |

### Labels

| Color  | Label              | Usage                                    |
| ------ | ------------------ | ---------------------------------------- |
| Red    | **Critical**       | Core functionality broken, no workaround |
| Orange | **High**           | Major feature not working as expected    |
| Yellow | **Medium**         | Feature works but with issues            |
| Green  | **R1: Navigation** | Requirement 1                            |
| Purple | **R2: Mobile**     | Requirement 2                            |
| Pink   | **R3: Feedback**   | Requirement 3                            |
| Black  | **General**        | Not tied to a specific requirement       |

### Card Checklist Template

Each bug card should include a checklist:

- [ ] Bug reproduced
- [ ] Root cause identified
- [ ] Fix implemented
- [ ] Code reviewed
- [ ] Fix verified by QA
- [ ] Deployed

---

## Bug Cards (all start in "New" list)

Each card below includes a "Trello Card Description" block formatted as plain text, ready to copy-paste directly into Trello.

---

### BUG-001: Main navigation missing on most public pages

The site's main navigation bar (Home, Online Banking, Feedback) is only rendered on 2 out of 7 public pages, leaving users stranded on most pages with no way to navigate between sections.

**Labels:** Orange (High), Green (R1: Navigation)

**Trello Card Description:**

```
Severity: High
Affected Pages: /feedback.html, /login.html, /forgot-password.html, /search.html, /sendFeedback.html
Requirement: R1 (Main navigation displayed in all internal tabs)
Related Tests: SM-NAV-003, SM-NAV-004, SM-NAV-005, SM-NAV-006, SM-NAV-007, SM-MOB-007, SM-MOB-008, FB-012

Steps to Reproduce:
1. Open http://zero.webappsecurity.com/feedback.html
2. Look for the main navigation bar (Home, Online Banking, Feedback tabs)

Expected: Main navigation with Home, Online Banking, and Feedback tabs is visible on all pages.

Actual: The main navigation only appears on /index.html and /online-banking.html. It is completely absent from 5 of 7 public pages: /feedback.html, /login.html, /forgot-password.html, /search.html, and /sendFeedback.html. These pages only show the top bar with logo, search, and signin button. On /sendFeedback.html specifically, the user has no way to navigate back after submitting feedback. They must use the browser back button or type a URL manually.

Screenshots: See attached
  - BUG-001-feedback-no-nav.png (feedback page without nav)
  - BUG-001-homepage-with-nav.png (homepage with nav for comparison)
```

---

### BUG-002: Email field has no format validation (type="text" instead of type="email")

The feedback form's email input is implemented as a plain text field, so any arbitrary string is accepted as a valid email, completely bypassing email format validation.

**Labels:** Red (Critical), Pink (R3: Feedback)

**Trello Card Description:**

```
Severity: Critical
Affected Page: /feedback.html
Requirement: R3 (Feedback form validates inputs before sending)
Related Tests: FB-005, FB-006, FB-007

Steps to Reproduce:
1. Open /feedback.html
2. Fill Name="Test", Subject="Test", Comment="Test"
3. Enter "not-an-email" in the Email field
4. Click "Send Message"

Expected: Form rejects the submission and shows a validation error for invalid email format.

Actual: Form submits successfully. The email field uses type="text" instead of type="email", so no email format validation is performed. Any string is accepted, including "not-an-email" (no @ symbol), "testgmail.com" (missing @), and "test@" (no domain).

Screenshots: See attached
  - BUG-002-invalid-email-accepted.png (success page after submitting "not-an-email")
```

---

### BUG-003: Feedback form accepts spaces-only input in Name field

Although the Name field has the required attribute, entering only whitespace characters bypasses the validation and the form submits with an effectively empty name.

**Labels:** Yellow (Medium), Pink (R3: Feedback)

**Trello Card Description:**

```
Severity: Medium
Affected Page: /feedback.html
Requirement: R3 (Feedback form validates inputs)
Related Tests: FB-015

Steps to Reproduce:
1. Open /feedback.html
2. Enter "   " (three spaces) in the Name field
3. Fill Email="test@test.com", Subject="Test", Comment="Test"
4. Click "Send Message"

Expected: Form rejects submission or trims whitespace and shows validation error for empty Name.

Actual: Form submits successfully. The success page shows "Thank you for your comments,    ." with the spaces rendered as blank. No whitespace trimming or validation is performed.
```

---

### BUG-004: Homepage layout breaks on mobile viewports

On mobile screens, the homepage layout does not adapt properly. The navigation bar displays as raw horizontal text links instead of a mobile-friendly layout, the image carousel compresses the image and mispositions the text overlay, and the carousel navigation arrow is pushed off-screen.

**Labels:** Orange (High), Purple (R2: Mobile)

**Trello Card Description:**

```
Severity: High
Affected Page: /index.html
Requirement: R2 (Layout adapts to mobile device screens)
Related Tests: SM-MOB-001, SM-MOB-006, SM-MOB-012

Steps to Reproduce:
1. Open /index.html on a mobile device or set the browser viewport to 375x812
2. Observe the navigation bar, image carousel, and overall page layout

Expected: The page layout adapts to the mobile screen. Navigation is usable, images display at proper proportions, and text is readable without horizontal scrolling.

Actual: Three visible issues on the homepage at mobile viewport:
1. The navigation bar (HOME, ONLINE BANKING, FEEDBACK) renders as plain horizontal text links with no mobile adaptation. The links are crammed together with no spacing or touch-friendly sizing.
2. The image carousel is broken. The coin image is compressed to fit the narrow width, and the text block ("Online Banking, Welcome to Zero...") is repositioned below the image instead of overlaying it as it does on desktop. The overall carousel component does not reflow for mobile.
3. The right carousel arrow is pushed to the very edge of the screen and is barely usable.

These issues appear on all mobile viewports tested (375x812, 320x568, 812x375 landscape).

Screenshots: See attached
  - BUG-004-homepage-mobile-375x812-annotated.png (homepage on iPhone X showing broken layout)
```

---

### BUG-005: Login and Forgot Password forms lack client-side required field validation

Both the login and forgot password forms allow empty submissions without any client-side check. The login page at least returns a server error, but the forgot password page silently accepts a blank email as if it were valid.

**Labels:** Yellow (Medium), Black (General)

**Trello Card Description:**

```
Severity: Medium
Affected Pages: /login.html, /forgot-password.html
Requirement: General form validation
Related Tests: OT-003, OT-005

Steps to Reproduce:

On Login page:
1. Open /login.html
2. Leave both Login and Password fields empty
3. Click "Sign in"

On Forgot Password page:
1. Open /forgot-password.html
2. Leave the Email field empty
3. Click "Send Password"

Expected: Client-side validation prevents submission and highlights required fields on both forms.

Actual: On the Login page, the form submits to the server with empty fields and the server returns "Login and/or password are wrong." It works but there is no client-side required attribute, causing an unnecessary server round-trip. On the Forgot Password page, the form submits and shows "Your password will be sent to the following email:" with a blank email address. There is no validation at all and the empty submission is treated as successful, which is worse than the login case.

Screenshots: See attached
  - BUG-005-forgot-password-empty-email.png (confirmation page with blank email)
```

---

### BUG-006: SSL certificate broken on HTTPS (login redirect)

When a user logs in, the form posts to an HTTPS endpoint with a broken SSL certificate, causing a visible error page mid-login. The session still gets created, but the user sees a scary browser error before landing on the site.

**Labels:** Orange (High), Black (General)

**Trello Card Description:**

```
Severity: High
Affected Page: /login.html (POST action)
Requirement: General site functionality
Related Tests: OT-001

Steps to Reproduce:
1. Open http://zero.webappsecurity.com/login.html
2. Enter valid credentials (username/password)
3. Click "Sign in"

Expected: Smooth redirect to the homepage or banking area after successful login.

Actual: The login form POSTs to https://zero.webappsecurity.com/ (HTTPS), but the SSL certificate is broken (ERR_SSL_VERSION_OR_CIPHER_MISMATCH). This causes a brief error page before the browser falls back. The login session is established despite this, but the user experience is broken with a visible error during the login flow.
```

---

## Summary by Severity

| Severity | Count | Bug IDs                   |
| -------- | ----- | ------------------------- |
| Critical | 1     | BUG-002                   |
| High     | 3     | BUG-001, BUG-004, BUG-006 |
| Medium   | 2     | BUG-003, BUG-005          |

## Summary by Requirement

| Requirement                  | Bugs             |
| ---------------------------- | ---------------- |
| R1: Navigation               | BUG-001          |
| R2: Mobile Responsiveness    | BUG-004          |
| R3: Feedback Form Validation | BUG-002, BUG-003 |
| General                      | BUG-005, BUG-006 |
