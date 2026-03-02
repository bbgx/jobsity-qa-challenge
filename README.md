# ZeroBank QA Automation Suite

Playwright end to end test suite for [ZeroBank](http://zero.webappsecurity.com/), a demo online banking application. The suite validates authentication flows, account management, fund transfers, bill payments, foreign currency operations, and general navigation across multiple browsers and viewports.

## Prerequisites

| Program | Version | Purpose |
| ------- | ------- | ------- |
| [Node.js](https://nodejs.org/) | >= 20 | JavaScript runtime |
| [pnpm](https://pnpm.io/) | >= 9 | Package manager |
| [Docker](https://www.docker.com/) | >= 24 | Containerized execution (optional) |
| [Allure CLI](https://docs.qameta.io/allure/) | >= 2.27 | Allure report generation (optional) |

## Setup

```bash
pnpm install
npx playwright install --with-deps
```

## Running Tests

```bash
pnpm test                 # all tests, all browsers
pnpm test:ui              # UI tests only
pnpm test:headed          # watch tests run in a real browser
pnpm test:debug           # step through tests with the Playwright inspector
pnpm report               # open the HTML report from the last run
pnpm allure:generate      # generate Allure report from results
pnpm allure:open          # open Allure report in browser
pnpm lint                 # run ESLint
pnpm format               # format all files with Prettier
pnpm format:check         # check formatting without writing
```

To run a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project=mobile-chrome
```

## Project Structure

```
src/
  data/                          Test data constants (accounts, currencies, payees, users)
    accounts.data.ts
    currency.data.ts
    feedback.data.ts
    payee.data.ts
    search.data.ts
    transfer.data.ts
    users.data.ts
    index.ts                     Barrel export for all data modules
  pages/                         Page Object Model classes
    login.page.ts
    home.page.ts
    feedback.page.ts
    forgot-password.page.ts
    search-results.page.ts
    account-summary.page.ts
    account-activity.page.ts
    transfer-funds.page.ts
    pay-bills.page.ts
    foreign-currency.page.ts
    online-statements.page.ts
    banking-sidebar.component.ts Shared sidebar navigation component
    index.ts                     Barrel export for all page objects
  fixtures/                      Playwright custom fixtures
    auth.fixture.ts              Authentication helper
    pages.fixture.ts             Page object factory
    base.fixture.ts              Extended test with all fixtures wired up
    index.ts                     Barrel export for test, expect, and fixtures
tests/
  ui/
    auth/                        Login, forgot password, form validation
    banking/                     Account activity, summaries, transfers, bills, currency
    feedback/                    Feedback form submission
    navigation/                  Navbar, search, mobile responsive layout
```

## Architecture

**Page Object Model.** Every page and reusable component has its own class under `src/pages/`. Locators are defined exclusively inside page objects. Test specs never construct locators directly, they only call methods and reference properties exposed by the page object. This keeps tests readable and makes locator maintenance a single point of change.

**Fixture based injection.** Page objects are instantiated through Playwright fixtures defined in `src/fixtures/`. Each test receives only the page objects it needs through destructuring. Authentication is handled by a dedicated fixture that logs in before any banking test runs.

**Separated data layer.** All test data lives in `src/data/` as typed constants. Spec files import what they need rather than hardcoding values. This makes it straightforward to update test data in one place when application behavior changes.

**Barrel files everywhere.** Each layer (pages, fixtures, data) has an `index.ts` that re exports everything. Imports stay clean and refactoring paths is painless.

**No comments, no noise.** The codebase follows a strict no comments policy. Code is written to be self documenting through clear naming and small focused methods.

## Browser Matrix

| Project       | Engine          | Viewport            | Scope                        |
| ------------- | --------------- | ------------------- | ---------------------------- |
| chromium      | Chromium        | 1280 x 720          | All tests except mobile      |
| firefox       | Firefox         | 1280 x 720          | All tests except mobile      |
| webkit        | WebKit (Safari) | 1280 x 720          | All tests except mobile      |
| mobile-chrome | Chromium        | 393 x 851 (Pixel 5) | Mobile responsive tests only |

## Test Coverage

| Area                | Tests  | What is verified                                                      |
| ------------------- | ------ | --------------------------------------------------------------------- |
| Authentication      | 4      | Login form, valid and invalid credentials, forgot password navigation |
| Forgot Password     | 2      | Form display, email submission                                        |
| Feedback Validation | 5      | Required fields, form clearing                                        |
| Feedback Submission | 3      | Form display, submit, clear                                           |
| Account Summary     | 5      | Balance sections, credit cards, account navigation                    |
| Account Activity    | 5      | Transaction display, tab switching, search by description and type    |
| Transfer Funds      | 2      | Form display, successful transfer                                     |
| Pay Bills           | 5      | Payee listing, payment, new payee creation                            |
| Foreign Currency    | 4      | Currency listing, conversion rate, purchase                           |
| Online Statements   | 2      | Page display, account selection                                       |
| Navigation          | 3      | Online banking link, feedback link, signin button                     |
| Search              | 1      | Search submission and results page                                    |
| Mobile Responsive   | 3      | Home, login, and feedback page layout on mobile viewport              |
| **Total**           | **44** |                                                                       |

## Docker

```bash
docker compose up --build
```

This spins up four containers that each run a quarter of the test suite in parallel using Playwright's built in sharding. Results and reports are written to shared volumes in the project root.

To run without compose:

```bash
docker build -t zerobank-tests .
docker run --rm zerobank-tests
```

## Continuous Integration

The repository includes a GitHub Actions workflow at `.github/workflows/playwright.yml` that runs on every push and pull request to main or master. Tests execute across four parallel shards. After all shards finish, a second job merges the individual blob reports into a single HTML report, generates an Allure report from the combined results, and deploys the Allure report to GitHub Pages on the `gh-pages` branch. The Allure history is preserved across runs, keeping the last 20 reports for trend analysis.

The merged Playwright HTML report is also uploaded as a build artifact and retained for 30 days.
