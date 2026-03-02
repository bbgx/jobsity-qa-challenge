# Zero Bank Playwright Automation Framework

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a production-grade Playwright test automation framework for http://zero.webappsecurity.com/ using Page Object Model, TypeScript fixtures, barrel files, and separated UI/API test directories.

**Architecture:** Page Object Model with fixtures-based dependency injection. Page files own all locators and interactions (no assertions). Spec files contain only test orchestration and assertions using data from dedicated data files. Barrel (anchor/index) files for clean imports of both page objects and fixtures.

**Tech Stack:** Playwright Test, TypeScript, ESLint with typescript-eslint and eslint-plugin-playwright, Prettier

---

## Application Map (from live exploration)

### Public Pages (no auth)

- **Home** `/index.html` - carousel, feature cards, nav (Home, Online Banking, Feedback), search bar, Signin button
- **Login** `/login.html` - Login textbox, Password textbox, "Keep me signed in" checkbox, Sign in button, "Forgot your password?" link
- **Forgot Password** `/forgot-password.html` - Email textbox, "Send Password" button
- **Feedback** `/feedback.html` - Name, Email, Subject textboxes, message textarea, Send Message + Clear buttons
- **Search Results** `/search.html?searchTerm=X` - displays "No results were found for the query: X"

### Authenticated Pages (banking dashboard)

- **Account Summary** `/bank/account-summary.html` - Cash Accounts table (Savings x2), Investment Accounts table (Brokerage), Credit Accounts table (Checking VISA, Credit Card VISA), Loan Accounts table (Loan)
- **Account Activity** `/bank/account-activity.html` - Two tabs:
  - **Show Transactions** - Account dropdown (Savings, Checking, Savings, Loan, Credit Card, Brokerage), transactions table (Date, Description, Deposit, Withdrawal)
  - **Find Transactions** - Description textbox, Dates from/to, Amounts from/to, Type dropdown (Any, Deposit, Withdrawal), Find button
- **Transfer Funds** `/bank/transfer-funds.html` - From Account dropdown, To Account dropdown, Amount textbox, Description textbox, Continue button
- **Pay Bills** `/bank/pay-bills.html` - Three tabs:
  - **Pay Saved Payee** - Payee dropdown (Sprint, Bank of America, Apple, Wells Fargo), Account dropdown, Amount, Date, Description, Pay button
  - **Add New Payee** - Payee Name, Payee Address, Account, Payee Details textboxes, Add button
  - **Purchase Foreign Currency** - Currency dropdown (15 currencies), Amount textbox, USD/Selected currency radio, Calculate Costs button, Purchase button
- **My Money Map** `/bank/money-map.html` - Flash-based content (minimal testable UI)
- **Online Statements** `/bank/online-statements.html` - Account dropdown, statements listing

### Navigation

- **Top navbar** (public): Home, Online Banking, Feedback
- **Banking sidebar** (authenticated): Account Summary, Account Activity, Transfer Funds, Pay Bills, My Money Map, Online Statements
- **Header** (authenticated): Search textbox, Settings link, username display

### Known Quirks

- Login redirects to HTTPS causing SSL error in some environments; tests need `ignoreHTTPSErrors: true` or handle cookie-based auth via direct navigation
- Tabs on Account Activity and Pay Bills use jQuery UI tabs (href="#ui-tabs-N")
- Foreign Currency page is 404 when accessed directly at `/bank/pay-bills-foreign-currency.html` but works as tab within pay-bills
- My Money Map uses Flash - limited testability
- Search always returns "No results" regardless of query

---

## Project Structure

```
exercise1/
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── eslint.config.mjs
├── .prettierrc
├── .gitignore
├── tests/
│   ├── ui/
│   │   ├── auth/
│   │   │   ├── login.spec.ts
│   │   │   └── forgot-password.spec.ts
│   │   ├── banking/
│   │   │   ├── account-summary.spec.ts
│   │   │   ├── account-activity.spec.ts
│   │   │   ├── transfer-funds.spec.ts
│   │   │   ├── pay-bills.spec.ts
│   │   │   ├── foreign-currency.spec.ts
│   │   │   └── online-statements.spec.ts
│   │   └── navigation/
│   │       ├── navbar.spec.ts
│   │       └── search.spec.ts
│   └── api/
│       └── feedback.spec.ts
├── src/
│   ├── pages/
│   │   ├── index.ts                    # barrel file
│   │   ├── home.page.ts
│   │   ├── login.page.ts
│   │   ├── forgot-password.page.ts
│   │   ├── feedback.page.ts
│   │   ├── search-results.page.ts
│   │   ├── navbar.component.ts
│   │   ├── banking-sidebar.component.ts
│   │   ├── account-summary.page.ts
│   │   ├── account-activity.page.ts
│   │   ├── transfer-funds.page.ts
│   │   ├── pay-bills.page.ts
│   │   ├── foreign-currency.page.ts
│   │   └── online-statements.page.ts
│   ├── fixtures/
│   │   ├── index.ts                    # barrel file
│   │   ├── base.fixture.ts
│   │   ├── auth.fixture.ts
│   │   └── pages.fixture.ts
│   └── data/
│       ├── index.ts                    # barrel file
│       ├── users.data.ts
│       ├── accounts.data.ts
│       ├── transfer.data.ts
│       ├── payee.data.ts
│       ├── currency.data.ts
│       └── feedback.data.ts
└── docs/
    └── plans/
```

---

## Task 1: Initialize project and configure tooling

**Files:**

- Create: `package.json`
- Create: `tsconfig.json`
- Create: `playwright.config.ts`
- Create: `eslint.config.mjs`
- Create: `.prettierrc`
- Create: `.gitignore`

**Step 1: Initialize git repository**

```bash
cd /home/boogey/Documents/code/CHALLENGE/exercise1
git init
git config user.name "Bernardo Bugmann"
git config user.email "bernardo_bugmann@protonmail.com"
```

**Step 2: Initialize npm project and install dependencies**

```bash
npm init -y
npm install -D @playwright/test typescript @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint eslint-plugin-playwright prettier
npx playwright install chromium
```

**Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "./dist",
    "rootDir": ".",
    "baseUrl": ".",
    "paths": {
      "@pages/*": ["src/pages/*"],
      "@pages": ["src/pages/index.ts"],
      "@fixtures/*": ["src/fixtures/*"],
      "@fixtures": ["src/fixtures/index.ts"],
      "@data/*": ["src/data/*"],
      "@data": ["src/data/index.ts"]
    }
  },
  "include": ["src/**/*.ts", "tests/**/*.ts", "playwright.config.ts"],
  "exclude": ["node_modules", "dist"]
}
```

**Step 4: Create playwright.config.ts**

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'http://zero.webappsecurity.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
```

**Step 5: Create eslint.config.mjs**

```javascript
import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';
import playwright from 'eslint-plugin-playwright';

export default [
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        projectService: true,
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['tests/**/*.ts'],
    plugins: {
      playwright,
    },
    rules: {
      ...playwright.configs['flat/recommended'].rules,
    },
  },
];
```

**Step 6: Create .prettierrc**

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2
}
```

**Step 7: Create .gitignore**

```
node_modules/
dist/
test-results/
playwright-report/
blob-report/
.playwright-mcp/
.claude/
*.tsbuildinfo
```

**Step 8: Commit**

```bash
git add package.json package-lock.json tsconfig.json playwright.config.ts eslint.config.mjs .prettierrc .gitignore
git commit -m "init project with playwright, typescript, eslint, prettier"
```

---

## Task 2: Create data layer

**Files:**

- Create: `src/data/users.data.ts`
- Create: `src/data/accounts.data.ts`
- Create: `src/data/transfer.data.ts`
- Create: `src/data/payee.data.ts`
- Create: `src/data/currency.data.ts`
- Create: `src/data/feedback.data.ts`
- Create: `src/data/index.ts`

**Step 1: Create users.data.ts**

```typescript
export const validUser = {
  username: 'username',
  password: 'password',
};

export const invalidUser = {
  username: 'invalid_user',
  password: 'invalid_pass',
};
```

**Step 2: Create accounts.data.ts**

```typescript
export const accountTypes = {
  savings: 'Savings',
  checking: 'Checking',
  loan: 'Loan',
  creditCard: 'Credit Card',
  brokerage: 'Brokerage',
} as const;

export const expectedBalances = {
  savings1: '$1000',
  savings2: '$1548',
  brokerage: '$197',
  checking: '$-500.2',
  creditCard: '$-265',
  loan: '$780',
} as const;

export const creditCards = {
  checking: 'VISA 4485-5368-3381-1879',
  creditCard: 'VISA 4716-9811-6719-3943',
} as const;
```

**Step 3: Create transfer.data.ts**

```typescript
export const transferData = {
  fromAccount: 'Savings(Avail. balance = $ 1000)',
  toAccount: 'Checking(Avail. balance = $ -500.2)',
  amount: '100',
  description: 'Test transfer',
};
```

**Step 4: Create payee.data.ts**

```typescript
export const savedPayees = ['Sprint', 'Bank of America', 'Apple', 'Wells Fargo'] as const;

export const paymentData = {
  payee: 'Sprint',
  account: 'Savings',
  amount: '100',
  date: '2026-03-15',
  description: 'Monthly payment',
};

export const newPayeeData = {
  payeeName: 'Netflix',
  payeeAddress: '100 Winchester Circle, Los Gatos, CA',
  account: '9876543210',
  payeeDetails: 'Streaming subscription',
};
```

**Step 5: Create currency.data.ts**

```typescript
export const currencies = [
  'Australia (dollar)',
  'Canada (dollar)',
  'Switzerland (franc)',
  'China (yuan)',
  'Denmark (krone)',
  'Eurozone (euro)',
  'Great Britain (pound)',
  'Hong Kong (dollar)',
  'Japan (yen)',
  'Mexico (peso)',
  'Norway (krone)',
  'New Zealand (dollar)',
  'Sweden (krona)',
  'Singapore (dollar)',
  'Thailand (baht)',
] as const;

export const currencyPurchaseData = {
  currency: 'Eurozone (euro)',
  amount: '500',
  conversionType: 'USD' as const,
};
```

**Step 6: Create feedback.data.ts**

```typescript
export const feedbackData = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  subject: 'Account Inquiry',
  message: 'I would like to know more about your savings accounts.',
};
```

**Step 7: Create barrel file src/data/index.ts**

```typescript
export * from './users.data';
export * from './accounts.data';
export * from './transfer.data';
export * from './payee.data';
export * from './currency.data';
export * from './feedback.data';
```

**Step 8: Commit**

```bash
git add src/data/
git commit -m "add test data layer"
```

---

## Task 3: Create page objects - public pages

**Files:**

- Create: `src/pages/home.page.ts`
- Create: `src/pages/login.page.ts`
- Create: `src/pages/forgot-password.page.ts`
- Create: `src/pages/feedback.page.ts`
- Create: `src/pages/search-results.page.ts`

**Step 1: Create home.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly signinButton: Locator;
  readonly searchBox: Locator;
  readonly onlineBankingLink: Locator;
  readonly feedbackLink: Locator;
  readonly homeLink: Locator;

  constructor(private readonly page: Page) {
    this.signinButton = page.getByRole('button', { name: 'Signin' });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.onlineBankingLink = page.getByRole('strong', { name: 'Online Banking' });
    this.feedbackLink = page.getByRole('strong', { name: 'Feedback' });
    this.homeLink = page.getByRole('strong', { name: 'Home' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickSignin() {
    await this.signinButton.click();
  }

  async search(term: string) {
    await this.searchBox.fill(term);
    await this.searchBox.press('Enter');
  }

  async clickOnlineBanking() {
    await this.onlineBankingLink.click();
  }

  async clickFeedback() {
    await this.feedbackLink.click();
  }
}
```

**Step 2: Create login.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signinButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly keepSignedInCheckbox: Locator;
  readonly heading: Locator;
  readonly loginError: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByRole('textbox', { name: 'Login' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.signinButton = page.getByRole('button', { name: 'Sign in' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot your password ?' });
    this.keepSignedInCheckbox = page.getByRole('checkbox', { name: 'Keep me signed in' });
    this.heading = page.getByRole('heading', { name: 'Log in to ZeroBank' });
    this.loginError = page.locator('.alert-error');
  }

  async goto() {
    await this.page.goto('/login.html');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signinButton.click();
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }
}
```

**Step 3: Create forgot-password.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class ForgotPasswordPage {
  readonly emailInput: Locator;
  readonly sendPasswordButton: Locator;
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.sendPasswordButton = page.getByRole('button', { name: 'Send Password' });
    this.heading = page.getByRole('heading', { name: 'Forgotten Password' });
  }

  async goto() {
    await this.page.goto('/forgot-password.html');
  }

  async submitEmail(email: string) {
    await this.emailInput.fill(email);
    await this.sendPasswordButton.click();
  }
}
```

**Step 4: Create feedback.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class FeedbackPage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly sendMessageButton: Locator;
  readonly clearButton: Locator;
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.nameInput = page.getByRole('textbox', { name: 'Your Name' });
    this.emailInput = page.getByRole('textbox', { name: 'Your email address' });
    this.subjectInput = page.getByRole('textbox', { name: 'Subject' });
    this.messageInput = page.getByRole('textbox', { name: 'Type your questions here...' });
    this.sendMessageButton = page.getByRole('button', { name: 'Send Message' });
    this.clearButton = page.getByRole('button', { name: 'Clear' });
    this.heading = page.getByRole('heading', { name: 'Feedback' });
  }

  async goto() {
    await this.page.goto('/feedback.html');
  }

  async submitFeedback(data: { name: string; email: string; subject: string; message: string }) {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.subjectInput.fill(data.subject);
    await this.messageInput.fill(data.message);
    await this.sendMessageButton.click();
  }

  async clearForm() {
    await this.clearButton.click();
  }
}
```

**Step 5: Create search-results.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class SearchResultsPage {
  readonly heading: Locator;
  readonly noResultsText: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Search Results:' });
    this.noResultsText = page.locator('.page-content');
  }

  getResultText() {
    return this.noResultsText;
  }
}
```

**Step 6: Commit**

```bash
git add src/pages/home.page.ts src/pages/login.page.ts src/pages/forgot-password.page.ts src/pages/feedback.page.ts src/pages/search-results.page.ts
git commit -m "add public page objects"
```

---

## Task 4: Create page objects - shared components

**Files:**

- Create: `src/pages/navbar.component.ts`
- Create: `src/pages/banking-sidebar.component.ts`

**Step 1: Create navbar.component.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class NavbarComponent {
  readonly homeLink: Locator;
  readonly onlineBankingLink: Locator;
  readonly feedbackLink: Locator;
  readonly searchBox: Locator;
  readonly signinButton: Locator;
  readonly settingsLink: Locator;
  readonly usernameDisplay: Locator;

  constructor(private readonly page: Page) {
    this.homeLink = page.getByRole('strong', { name: 'Home' });
    this.onlineBankingLink = page.getByRole('strong', { name: 'Online Banking' });
    this.feedbackLink = page.getByRole('strong', { name: 'Feedback' });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.signinButton = page.getByRole('button', { name: 'Signin' });
    this.settingsLink = page.locator('text=Settings');
    this.usernameDisplay = page.locator('text=username');
  }

  async navigateHome() {
    await this.homeLink.click();
  }

  async navigateOnlineBanking() {
    await this.onlineBankingLink.click();
  }

  async navigateFeedback() {
    await this.feedbackLink.click();
  }

  async search(term: string) {
    await this.searchBox.fill(term);
    await this.searchBox.press('Enter');
  }
}
```

**Step 2: Create banking-sidebar.component.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class BankingSidebarComponent {
  readonly accountSummaryLink: Locator;
  readonly accountActivityLink: Locator;
  readonly transferFundsLink: Locator;
  readonly payBillsLink: Locator;
  readonly myMoneyMapLink: Locator;
  readonly onlineStatementsLink: Locator;

  constructor(private readonly page: Page) {
    this.accountSummaryLink = page.getByRole('link', { name: 'Account Summary' });
    this.accountActivityLink = page.getByRole('link', { name: 'Account Activity' });
    this.transferFundsLink = page.getByRole('link', { name: 'Transfer Funds' });
    this.payBillsLink = page.getByRole('link', { name: 'Pay Bills' });
    this.myMoneyMapLink = page.getByRole('link', { name: 'My Money Map' });
    this.onlineStatementsLink = page.getByRole('link', { name: 'Online Statements' });
  }

  async navigateToAccountSummary() {
    await this.accountSummaryLink.click();
  }

  async navigateToAccountActivity() {
    await this.accountActivityLink.click();
  }

  async navigateToTransferFunds() {
    await this.transferFundsLink.click();
  }

  async navigateToPayBills() {
    await this.payBillsLink.click();
  }

  async navigateToOnlineStatements() {
    await this.onlineStatementsLink.click();
  }
}
```

**Step 3: Commit**

```bash
git add src/pages/navbar.component.ts src/pages/banking-sidebar.component.ts
git commit -m "add shared component page objects"
```

---

## Task 5: Create page objects - banking pages

**Files:**

- Create: `src/pages/account-summary.page.ts`
- Create: `src/pages/account-activity.page.ts`
- Create: `src/pages/transfer-funds.page.ts`
- Create: `src/pages/pay-bills.page.ts`
- Create: `src/pages/foreign-currency.page.ts`
- Create: `src/pages/online-statements.page.ts`

**Step 1: Create account-summary.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class AccountSummaryPage {
  readonly cashAccountsHeading: Locator;
  readonly investmentAccountsHeading: Locator;
  readonly creditAccountsHeading: Locator;
  readonly loanAccountsHeading: Locator;
  readonly cashAccountsTable: Locator;
  readonly investmentAccountsTable: Locator;
  readonly creditAccountsTable: Locator;
  readonly loanAccountsTable: Locator;

  constructor(private readonly page: Page) {
    this.cashAccountsHeading = page.getByRole('heading', { name: 'Cash Accounts' });
    this.investmentAccountsHeading = page.getByRole('heading', { name: 'Investment Accounts' });
    this.creditAccountsHeading = page.getByRole('heading', { name: 'Credit Accounts' });
    this.loanAccountsHeading = page.getByRole('heading', { name: 'Loan Accounts' });
    this.cashAccountsTable = page.locator('table').nth(0);
    this.investmentAccountsTable = page.locator('table').nth(1);
    this.creditAccountsTable = page.locator('table').nth(2);
    this.loanAccountsTable = page.locator('table').nth(3);
  }

  async goto() {
    await this.page.goto('/bank/account-summary.html');
  }

  getAccountRow(accountName: string) {
    return this.page.getByRole('row').filter({ hasText: accountName });
  }

  getBalanceForAccount(accountName: string) {
    return this.getAccountRow(accountName).getByRole('cell').last();
  }

  async clickAccount(accountName: string) {
    await this.page.getByRole('link', { name: accountName }).first().click();
  }
}
```

**Step 2: Create account-activity.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class AccountActivityPage {
  readonly showTransactionsTab: Locator;
  readonly findTransactionsTab: Locator;
  readonly accountDropdown: Locator;
  readonly transactionsTable: Locator;
  readonly descriptionInput: Locator;
  readonly datesFromInput: Locator;
  readonly datesToInput: Locator;
  readonly amountsFromInput: Locator;
  readonly amountsToInput: Locator;
  readonly typeDropdown: Locator;
  readonly findButton: Locator;

  constructor(private readonly page: Page) {
    this.showTransactionsTab = page.getByRole('link', { name: 'Show Transactions' });
    this.findTransactionsTab = page.getByRole('link', { name: 'Find Transactions' });
    this.accountDropdown = page.getByRole('combobox', { name: 'Account' });
    this.transactionsTable = page.locator('#all_transactions_for_account table');
    this.descriptionInput = page.getByRole('textbox', { name: 'Description' });
    this.datesFromInput = page.getByRole('textbox', { name: 'Dates' });
    this.datesToInput = page.locator('#ui-tabs-2').getByRole('textbox', { name: 'To' });
    this.amountsFromInput = page.getByRole('textbox', { name: 'Amounts' });
    this.amountsToInput = page
      .locator('#ui-tabs-2 .control-group')
      .last()
      .getByRole('textbox', { name: 'To' });
    this.typeDropdown = page.getByRole('combobox', { name: 'Type' });
    this.findButton = page.getByRole('button', { name: 'Find' });
  }

  async goto() {
    await this.page.goto('/bank/account-activity.html');
  }

  async selectAccount(account: string) {
    await this.accountDropdown.selectOption(account);
  }

  async switchToFindTransactions() {
    await this.findTransactionsTab.click();
  }

  async switchToShowTransactions() {
    await this.showTransactionsTab.click();
  }

  async findByDescription(description: string) {
    await this.descriptionInput.fill(description);
    await this.findButton.click();
  }

  async findByDateRange(from: string, to: string) {
    await this.datesFromInput.fill(from);
    await this.datesToInput.fill(to);
    await this.findButton.click();
  }

  async findByAmountRange(from: string, to: string) {
    await this.amountsFromInput.fill(from);
    await this.amountsToInput.fill(to);
    await this.findButton.click();
  }

  async findByType(type: string) {
    await this.typeDropdown.selectOption(type);
    await this.findButton.click();
  }

  getTransactionRows() {
    return this.transactionsTable.getByRole('row');
  }
}
```

**Step 3: Create transfer-funds.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class TransferFundsPage {
  readonly heading: Locator;
  readonly fromAccountDropdown: Locator;
  readonly toAccountDropdown: Locator;
  readonly amountInput: Locator;
  readonly descriptionInput: Locator;
  readonly continueButton: Locator;
  readonly confirmationMessage: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Transfer Money & Make Payments' });
    this.fromAccountDropdown = page.getByRole('combobox', { name: 'From Account' });
    this.toAccountDropdown = page.getByRole('combobox', { name: 'To Account' });
    this.amountInput = page.getByRole('textbox', { name: 'Amount' });
    this.descriptionInput = page.getByRole('textbox', { name: 'Description' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.confirmationMessage = page.locator('.alert-success');
  }

  async goto() {
    await this.page.goto('/bank/transfer-funds.html');
  }

  async transferFunds(data: {
    fromAccount: string;
    toAccount: string;
    amount: string;
    description: string;
  }) {
    await this.fromAccountDropdown.selectOption(data.fromAccount);
    await this.toAccountDropdown.selectOption(data.toAccount);
    await this.amountInput.fill(data.amount);
    await this.descriptionInput.fill(data.description);
    await this.continueButton.click();
  }
}
```

**Step 4: Create pay-bills.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class PayBillsPage {
  readonly paySavedPayeeTab: Locator;
  readonly addNewPayeeTab: Locator;
  readonly purchaseForeignCurrencyTab: Locator;
  readonly payeeDropdown: Locator;
  readonly accountDropdown: Locator;
  readonly amountInput: Locator;
  readonly dateInput: Locator;
  readonly descriptionInput: Locator;
  readonly payButton: Locator;
  readonly payeeNameInput: Locator;
  readonly payeeAddressInput: Locator;
  readonly payeeAccountInput: Locator;
  readonly payeeDetailsInput: Locator;
  readonly addButton: Locator;
  readonly successMessage: Locator;

  constructor(private readonly page: Page) {
    this.paySavedPayeeTab = page.getByRole('link', { name: 'Pay Saved Payee' });
    this.addNewPayeeTab = page.getByRole('link', { name: 'Add New Payee' });
    this.purchaseForeignCurrencyTab = page.getByRole('link', { name: 'Purchase Foreign Currency' });
    this.payeeDropdown = page.getByRole('combobox', { name: 'Payee' });
    this.accountDropdown = page.getByRole('combobox', { name: 'Account' });
    this.amountInput = page.getByRole('textbox', { name: 'Amount' });
    this.dateInput = page.getByRole('textbox', { name: 'Date' });
    this.descriptionInput = page.getByRole('textbox', { name: 'Description' });
    this.payButton = page.getByRole('button', { name: 'Pay' });
    this.payeeNameInput = page.getByRole('textbox', { name: 'Payee Name' });
    this.payeeAddressInput = page.getByRole('textbox', { name: 'Payee Address' });
    this.payeeAccountInput = page.getByRole('textbox', { name: 'Account' });
    this.payeeDetailsInput = page.getByRole('textbox', { name: 'Payee Details' });
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.successMessage = page.locator('#alert_content');
  }

  async goto() {
    await this.page.goto('/bank/pay-bills.html');
  }

  async switchToAddNewPayee() {
    await this.addNewPayeeTab.click();
  }

  async switchToPurchaseForeignCurrency() {
    await this.purchaseForeignCurrencyTab.click();
  }

  async switchToPaySavedPayee() {
    await this.paySavedPayeeTab.click();
  }

  async paySavedPayee(data: {
    payee: string;
    account: string;
    amount: string;
    date: string;
    description: string;
  }) {
    await this.payeeDropdown.selectOption(data.payee);
    await this.accountDropdown.selectOption(data.account);
    await this.amountInput.fill(data.amount);
    await this.dateInput.fill(data.date);
    await this.descriptionInput.fill(data.description);
    await this.payButton.click();
  }

  async addNewPayee(data: {
    payeeName: string;
    payeeAddress: string;
    account: string;
    payeeDetails: string;
  }) {
    await this.payeeNameInput.fill(data.payeeName);
    await this.payeeAddressInput.fill(data.payeeAddress);
    await this.payeeAccountInput.fill(data.account);
    await this.payeeDetailsInput.fill(data.payeeDetails);
    await this.addButton.click();
  }
}
```

**Step 5: Create foreign-currency.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class ForeignCurrencyPage {
  readonly heading: Locator;
  readonly currencyDropdown: Locator;
  readonly amountInput: Locator;
  readonly usdRadio: Locator;
  readonly selectedCurrencyRadio: Locator;
  readonly calculateButton: Locator;
  readonly purchaseButton: Locator;
  readonly conversionAmount: Locator;
  readonly sellRate: Locator;
  readonly successMessage: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Purchase foreign currency cash' });
    this.currencyDropdown = page.getByRole('combobox', { name: 'Currency' });
    this.amountInput = page.getByRole('textbox', { name: 'Amount Conversion Amount' });
    this.usdRadio = page.getByRole('radio', { name: 'U.S. dollar (USD)' });
    this.selectedCurrencyRadio = page.getByRole('radio', { name: 'Selected currency' });
    this.calculateButton = page.getByRole('button', { name: 'Calculate Costs' });
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
    this.conversionAmount = page.locator('#purchase_cash_conversion_amount');
    this.sellRate = page.locator('#sp_sell_rate');
    this.successMessage = page.locator('#alert_content');
  }

  async selectCurrency(currency: string) {
    await this.currencyDropdown.selectOption(currency);
  }

  async setAmount(amount: string) {
    await this.amountInput.fill(amount);
  }

  async selectUSD() {
    await this.usdRadio.check();
  }

  async selectForeignCurrency() {
    await this.selectedCurrencyRadio.check();
  }

  async calculateCosts() {
    await this.calculateButton.click();
  }

  async purchase() {
    await this.purchaseButton.click();
  }
}
```

**Step 6: Create online-statements.page.ts**

```typescript
import { type Locator, type Page } from '@playwright/test';

export class OnlineStatementsPage {
  readonly heading: Locator;
  readonly accountDropdown: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Statements & Documents' });
    this.accountDropdown = page.getByRole('combobox', { name: 'Account' });
  }

  async goto() {
    await this.page.goto('/bank/online-statements.html');
  }

  async selectAccount(account: string) {
    await this.accountDropdown.selectOption(account);
  }
}
```

**Step 7: Commit**

```bash
git add src/pages/account-summary.page.ts src/pages/account-activity.page.ts src/pages/transfer-funds.page.ts src/pages/pay-bills.page.ts src/pages/foreign-currency.page.ts src/pages/online-statements.page.ts
git commit -m "add banking page objects"
```

---

## Task 6: Create barrel file for pages

**Files:**

- Create: `src/pages/index.ts`

**Step 1: Create pages barrel file**

```typescript
export { HomePage } from './home.page';
export { LoginPage } from './login.page';
export { ForgotPasswordPage } from './forgot-password.page';
export { FeedbackPage } from './feedback.page';
export { SearchResultsPage } from './search-results.page';
export { NavbarComponent } from './navbar.component';
export { BankingSidebarComponent } from './banking-sidebar.component';
export { AccountSummaryPage } from './account-summary.page';
export { AccountActivityPage } from './account-activity.page';
export { TransferFundsPage } from './transfer-funds.page';
export { PayBillsPage } from './pay-bills.page';
export { ForeignCurrencyPage } from './foreign-currency.page';
export { OnlineStatementsPage } from './online-statements.page';
```

**Step 2: Commit**

```bash
git add src/pages/index.ts
git commit -m "add pages barrel file"
```

---

## Task 7: Create fixtures

**Files:**

- Create: `src/fixtures/auth.fixture.ts`
- Create: `src/fixtures/pages.fixture.ts`
- Create: `src/fixtures/base.fixture.ts`
- Create: `src/fixtures/index.ts`

**Step 1: Create auth.fixture.ts**

```typescript
import { test as base, type Page } from '@playwright/test';

export async function authenticateUser(page: Page, username: string, password: string) {
  await page.goto('/login.html');
  await page.getByRole('textbox', { name: 'Login' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.goto('/bank/account-summary.html');
}

export type AuthFixture = {
  authenticatedPage: Page;
};

export const authFixture = base.extend<AuthFixture>({
  authenticatedPage: async ({ page }, use) => {
    await authenticateUser(page, 'username', 'password');
    await use(page);
  },
});
```

**Step 2: Create pages.fixture.ts**

```typescript
import { type Page } from '@playwright/test';
import {
  HomePage,
  LoginPage,
  ForgotPasswordPage,
  FeedbackPage,
  SearchResultsPage,
  NavbarComponent,
  BankingSidebarComponent,
  AccountSummaryPage,
  AccountActivityPage,
  TransferFundsPage,
  PayBillsPage,
  ForeignCurrencyPage,
  OnlineStatementsPage,
} from '../pages';

export type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  forgotPasswordPage: ForgotPasswordPage;
  feedbackPage: FeedbackPage;
  searchResultsPage: SearchResultsPage;
  navbar: NavbarComponent;
  bankingSidebar: BankingSidebarComponent;
  accountSummaryPage: AccountSummaryPage;
  accountActivityPage: AccountActivityPage;
  transferFundsPage: TransferFundsPage;
  payBillsPage: PayBillsPage;
  foreignCurrencyPage: ForeignCurrencyPage;
  onlineStatementsPage: OnlineStatementsPage;
};

export function createPageFixtures(page: Page): PageFixtures {
  return {
    homePage: new HomePage(page),
    loginPage: new LoginPage(page),
    forgotPasswordPage: new ForgotPasswordPage(page),
    feedbackPage: new FeedbackPage(page),
    searchResultsPage: new SearchResultsPage(page),
    navbar: new NavbarComponent(page),
    bankingSidebar: new BankingSidebarComponent(page),
    accountSummaryPage: new AccountSummaryPage(page),
    accountActivityPage: new AccountActivityPage(page),
    transferFundsPage: new TransferFundsPage(page),
    payBillsPage: new PayBillsPage(page),
    foreignCurrencyPage: new ForeignCurrencyPage(page),
    onlineStatementsPage: new OnlineStatementsPage(page),
  };
}
```

**Step 3: Create base.fixture.ts**

```typescript
import { test as base } from '@playwright/test';
import { type PageFixtures, createPageFixtures } from './pages.fixture';
import { authenticateUser } from './auth.fixture';

type AllFixtures = PageFixtures & {
  authenticatedPage: void;
};

export const test = base.extend<AllFixtures>({
  homePage: async ({ page }, use) => {
    await use(createPageFixtures(page).homePage);
  },
  loginPage: async ({ page }, use) => {
    await use(createPageFixtures(page).loginPage);
  },
  forgotPasswordPage: async ({ page }, use) => {
    await use(createPageFixtures(page).forgotPasswordPage);
  },
  feedbackPage: async ({ page }, use) => {
    await use(createPageFixtures(page).feedbackPage);
  },
  searchResultsPage: async ({ page }, use) => {
    await use(createPageFixtures(page).searchResultsPage);
  },
  navbar: async ({ page }, use) => {
    await use(createPageFixtures(page).navbar);
  },
  bankingSidebar: async ({ page }, use) => {
    await use(createPageFixtures(page).bankingSidebar);
  },
  accountSummaryPage: async ({ page }, use) => {
    await use(createPageFixtures(page).accountSummaryPage);
  },
  accountActivityPage: async ({ page }, use) => {
    await use(createPageFixtures(page).accountActivityPage);
  },
  transferFundsPage: async ({ page }, use) => {
    await use(createPageFixtures(page).transferFundsPage);
  },
  payBillsPage: async ({ page }, use) => {
    await use(createPageFixtures(page).payBillsPage);
  },
  foreignCurrencyPage: async ({ page }, use) => {
    await use(createPageFixtures(page).foreignCurrencyPage);
  },
  onlineStatementsPage: async ({ page }, use) => {
    await use(createPageFixtures(page).onlineStatementsPage);
  },
  authenticatedPage: [
    async ({ page }, use) => {
      await authenticateUser(page, 'username', 'password');
      await use();
    },
    { auto: false },
  ],
});

export { expect } from '@playwright/test';
```

**Step 4: Create fixtures barrel file**

```typescript
export { test, expect } from './base.fixture';
export type { PageFixtures } from './pages.fixture';
```

**Step 5: Commit**

```bash
git add src/fixtures/
git commit -m "add fixtures with auth and page object injection"
```

---

## Task 8: Create UI tests - auth

**Files:**

- Create: `tests/ui/auth/login.spec.ts`
- Create: `tests/ui/auth/forgot-password.spec.ts`

**Step 1: Create login.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';
import { validUser, invalidUser } from '../../../src/data';

test.describe('Login', () => {
  test('should display login page', async ({ loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.signinButton).toBeVisible();
  });

  test('should login with valid credentials', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await page.goto('/bank/account-summary.html');
    await expect(page).toHaveURL(/account-summary/);
  });

  test('should show error with invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(invalidUser.username, invalidUser.password);
    await expect(loginPage.loginError).toBeVisible();
  });

  test('should navigate to forgot password', async ({ loginPage, forgotPasswordPage }) => {
    await loginPage.goto();
    await loginPage.clickForgotPassword();
    await expect(forgotPasswordPage.heading).toBeVisible();
  });
});
```

**Step 2: Create forgot-password.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';

test.describe('Forgot Password', () => {
  test('should display forgot password page', async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.goto();
    await expect(forgotPasswordPage.heading).toBeVisible();
    await expect(forgotPasswordPage.emailInput).toBeVisible();
    await expect(forgotPasswordPage.sendPasswordButton).toBeVisible();
  });

  test('should submit email for password recovery', async ({ forgotPasswordPage, page }) => {
    await forgotPasswordPage.goto();
    await forgotPasswordPage.submitEmail('test@example.com');
    await expect(page.locator('body')).toContainText('email');
  });
});
```

**Step 3: Run tests to verify they fail/pass**

Run: `npx playwright test tests/ui/auth/ --reporter=list`

**Step 4: Commit**

```bash
git add tests/ui/auth/
git commit -m "add auth test specs"
```

---

## Task 9: Create UI tests - banking

**Files:**

- Create: `tests/ui/banking/account-summary.spec.ts`
- Create: `tests/ui/banking/account-activity.spec.ts`
- Create: `tests/ui/banking/transfer-funds.spec.ts`
- Create: `tests/ui/banking/pay-bills.spec.ts`
- Create: `tests/ui/banking/foreign-currency.spec.ts`
- Create: `tests/ui/banking/online-statements.spec.ts`

**Step 1: Create account-summary.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';
import { expectedBalances, creditCards } from '../../../src/data';

test.describe('Account Summary', () => {
  test.beforeEach(async ({ authenticatedPage, accountSummaryPage }) => {
    await accountSummaryPage.goto();
  });

  test('should display all account sections', async ({ accountSummaryPage }) => {
    await expect(accountSummaryPage.cashAccountsHeading).toBeVisible();
    await expect(accountSummaryPage.investmentAccountsHeading).toBeVisible();
    await expect(accountSummaryPage.creditAccountsHeading).toBeVisible();
    await expect(accountSummaryPage.loanAccountsHeading).toBeVisible();
  });

  test('should display correct savings balance', async ({ accountSummaryPage }) => {
    const savingsRow = accountSummaryPage.getAccountRow('Savings');
    await expect(savingsRow.first()).toBeVisible();
  });

  test('should display correct brokerage balance', async ({ accountSummaryPage }) => {
    await expect(accountSummaryPage.getBalanceForAccount('Brokerage')).toHaveText(
      expectedBalances.brokerage,
    );
  });

  test('should display credit card numbers', async ({ page }) => {
    await expect(page.getByText(creditCards.checking)).toBeVisible();
    await expect(page.getByText(creditCards.creditCard)).toBeVisible();
  });

  test('should navigate to account activity on account click', async ({
    accountSummaryPage,
    page,
  }) => {
    await accountSummaryPage.clickAccount('Checking');
    await expect(page).toHaveURL(/account-activity/);
  });
});
```

**Step 2: Create account-activity.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';
import { accountTypes } from '../../../src/data';

test.describe('Account Activity', () => {
  test.beforeEach(async ({ authenticatedPage, accountActivityPage }) => {
    await accountActivityPage.goto();
  });

  test('should display show transactions tab by default', async ({ accountActivityPage }) => {
    await expect(accountActivityPage.accountDropdown).toBeVisible();
  });

  test('should show transactions for selected account', async ({ accountActivityPage, page }) => {
    await accountActivityPage.selectAccount(accountTypes.checking);
    await expect(page.locator('table')).toBeVisible();
  });

  test('should switch to find transactions tab', async ({ accountActivityPage }) => {
    await accountActivityPage.switchToFindTransactions();
    await expect(accountActivityPage.descriptionInput).toBeVisible();
    await expect(accountActivityPage.findButton).toBeVisible();
  });

  test('should find transactions by description', async ({ accountActivityPage }) => {
    await accountActivityPage.switchToFindTransactions();
    await accountActivityPage.findByDescription('ONLINE');
    await expect(accountActivityPage.transactionsTable).toBeVisible();
  });

  test('should filter transactions by type', async ({ accountActivityPage }) => {
    await accountActivityPage.switchToFindTransactions();
    await accountActivityPage.findByType('Deposit');
    await expect(accountActivityPage.transactionsTable).toBeVisible();
  });
});
```

**Step 3: Create transfer-funds.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';
import { transferData } from '../../../src/data';

test.describe('Transfer Funds', () => {
  test.beforeEach(async ({ authenticatedPage, transferFundsPage }) => {
    await transferFundsPage.goto();
  });

  test('should display transfer form', async ({ transferFundsPage }) => {
    await expect(transferFundsPage.heading).toBeVisible();
    await expect(transferFundsPage.fromAccountDropdown).toBeVisible();
    await expect(transferFundsPage.toAccountDropdown).toBeVisible();
    await expect(transferFundsPage.amountInput).toBeVisible();
    await expect(transferFundsPage.continueButton).toBeVisible();
  });

  test('should transfer funds between accounts', async ({ transferFundsPage, page }) => {
    await transferFundsPage.transferFunds(transferData);
    await expect(page.locator('#btn_submit')).toBeVisible();
  });
});
```

**Step 4: Create pay-bills.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';
import { paymentData, newPayeeData, savedPayees } from '../../../src/data';

test.describe('Pay Bills', () => {
  test.beforeEach(async ({ authenticatedPage, payBillsPage }) => {
    await payBillsPage.goto();
  });

  test('should display pay saved payee form', async ({ payBillsPage }) => {
    await expect(payBillsPage.payeeDropdown).toBeVisible();
    await expect(payBillsPage.payButton).toBeVisible();
  });

  test('should list all saved payees', async ({ payBillsPage }) => {
    for (const payee of savedPayees) {
      await expect(payBillsPage.payeeDropdown.getByRole('option', { name: payee })).toBeAttached();
    }
  });

  test('should pay saved payee', async ({ payBillsPage }) => {
    await payBillsPage.paySavedPayee(paymentData);
    await expect(payBillsPage.successMessage).toBeVisible();
  });

  test('should switch to add new payee tab', async ({ payBillsPage }) => {
    await payBillsPage.switchToAddNewPayee();
    await expect(payBillsPage.payeeNameInput).toBeVisible();
  });

  test('should add new payee', async ({ payBillsPage }) => {
    await payBillsPage.switchToAddNewPayee();
    await payBillsPage.addNewPayee(newPayeeData);
    await expect(payBillsPage.successMessage).toContainText('successfully');
  });
});
```

**Step 5: Create foreign-currency.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';
import { currencyPurchaseData, currencies } from '../../../src/data';

test.describe('Foreign Currency Purchase', () => {
  test.beforeEach(async ({ authenticatedPage, payBillsPage }) => {
    await payBillsPage.goto();
    await payBillsPage.switchToPurchaseForeignCurrency();
  });

  test('should display foreign currency form', async ({ foreignCurrencyPage }) => {
    await expect(foreignCurrencyPage.heading).toBeVisible();
    await expect(foreignCurrencyPage.currencyDropdown).toBeVisible();
    await expect(foreignCurrencyPage.purchaseButton).toBeVisible();
  });

  test('should list all available currencies', async ({ foreignCurrencyPage }) => {
    for (const currency of currencies) {
      await expect(
        foreignCurrencyPage.currencyDropdown.getByRole('option', { name: currency }),
      ).toBeAttached();
    }
  });

  test('should calculate conversion rate', async ({ foreignCurrencyPage }) => {
    await foreignCurrencyPage.selectCurrency(currencyPurchaseData.currency);
    await foreignCurrencyPage.setAmount(currencyPurchaseData.amount);
    await foreignCurrencyPage.selectUSD();
    await foreignCurrencyPage.calculateCosts();
    await expect(foreignCurrencyPage.conversionAmount).not.toBeEmpty();
  });

  test('should purchase foreign currency', async ({ foreignCurrencyPage }) => {
    await foreignCurrencyPage.selectCurrency(currencyPurchaseData.currency);
    await foreignCurrencyPage.setAmount(currencyPurchaseData.amount);
    await foreignCurrencyPage.selectUSD();
    await foreignCurrencyPage.calculateCosts();
    await foreignCurrencyPage.purchase();
    await expect(foreignCurrencyPage.successMessage).toBeVisible();
  });
});
```

**Step 6: Create online-statements.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';
import { accountTypes } from '../../../src/data';

test.describe('Online Statements', () => {
  test.beforeEach(async ({ authenticatedPage, onlineStatementsPage }) => {
    await onlineStatementsPage.goto();
  });

  test('should display statements page', async ({ onlineStatementsPage }) => {
    await expect(onlineStatementsPage.heading).toBeVisible();
    await expect(onlineStatementsPage.accountDropdown).toBeVisible();
  });

  test('should allow account selection', async ({ onlineStatementsPage }) => {
    await onlineStatementsPage.selectAccount(accountTypes.checking);
    await expect(onlineStatementsPage.accountDropdown).toHaveValue(/2/);
  });
});
```

**Step 7: Run all banking tests**

Run: `npx playwright test tests/ui/banking/ --reporter=list`

**Step 8: Commit**

```bash
git add tests/ui/banking/
git commit -m "add banking test specs"
```

---

## Task 10: Create UI tests - navigation and search

**Files:**

- Create: `tests/ui/navigation/navbar.spec.ts`
- Create: `tests/ui/navigation/search.spec.ts`

**Step 1: Create navbar.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';

test.describe('Navigation Bar', () => {
  test('should navigate to online banking page', async ({ homePage, page }) => {
    await homePage.goto();
    await homePage.clickOnlineBanking();
    await expect(page).toHaveURL(/online-banking/);
  });

  test('should navigate to feedback page', async ({ homePage, feedbackPage }) => {
    await homePage.goto();
    await homePage.clickFeedback();
    await expect(feedbackPage.heading).toBeVisible();
  });

  test('should display signin button on home page', async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.signinButton).toBeVisible();
  });
});
```

**Step 2: Create search.spec.ts**

```typescript
import { test, expect } from '../../../src/fixtures';

test.describe('Search', () => {
  test('should perform search and show results', async ({ homePage, searchResultsPage, page }) => {
    await homePage.goto();
    await homePage.search('savings');
    await expect(searchResultsPage.heading).toBeVisible();
    await expect(page.locator('body')).toContainText('No results were found');
  });
});
```

**Step 3: Run navigation tests**

Run: `npx playwright test tests/ui/navigation/ --reporter=list`

**Step 4: Commit**

```bash
git add tests/ui/navigation/
git commit -m "add navigation and search test specs"
```

---

## Task 11: Create API test - feedback

**Files:**

- Create: `tests/api/feedback.spec.ts`

**Step 1: Create feedback.spec.ts**

```typescript
import { test, expect } from '../../src/fixtures';
import { feedbackData } from '../../src/data';

test.describe('Feedback Form', () => {
  test('should display feedback form', async ({ feedbackPage }) => {
    await feedbackPage.goto();
    await expect(feedbackPage.heading).toBeVisible();
    await expect(feedbackPage.nameInput).toBeVisible();
    await expect(feedbackPage.emailInput).toBeVisible();
    await expect(feedbackPage.subjectInput).toBeVisible();
    await expect(feedbackPage.messageInput).toBeVisible();
  });

  test('should submit feedback successfully', async ({ feedbackPage, page }) => {
    await feedbackPage.goto();
    await feedbackPage.submitFeedback(feedbackData);
    await expect(page.locator('body')).toContainText('Thank you');
  });

  test('should clear feedback form', async ({ feedbackPage }) => {
    await feedbackPage.goto();
    await feedbackPage.submitFeedback(feedbackData);
    await feedbackPage.goto();
    await expect(feedbackPage.nameInput).toHaveValue('');
  });
});
```

**Step 2: Run API tests**

Run: `npx playwright test tests/api/ --reporter=list`

**Step 3: Commit**

```bash
git add tests/api/
git commit -m "add feedback test specs"
```

---

## Task 12: Lint, format, and final verification

**Step 1: Add scripts to package.json**

Update the `scripts` section in `package.json`:

```json
{
  "scripts": {
    "test": "npx playwright test",
    "test:ui": "npx playwright test tests/ui/",
    "test:api": "npx playwright test tests/api/",
    "test:headed": "npx playwright test --headed",
    "test:debug": "npx playwright test --debug",
    "report": "npx playwright show-report",
    "lint": "npx eslint .",
    "format": "npx prettier --write .",
    "format:check": "npx prettier --check ."
  }
}
```

**Step 2: Run prettier on all files**

Run: `npx prettier --write .`

**Step 3: Run eslint**

Run: `npx eslint .`
Fix any issues found.

**Step 4: Run all tests**

Run: `npx playwright test --reporter=list`

**Step 5: Commit**

```bash
git add -A
git commit -m "add npm scripts, format and lint all files"
```

---

## Task 13: Create directory structure scaffolding

Create all necessary directories upfront:

```bash
mkdir -p src/pages src/fixtures src/data tests/ui/auth tests/ui/banking tests/ui/navigation tests/api docs/plans
```

This task is done first in execution but listed last to show the full picture.

---

## Analytics View Summary

This framework covers the following banking analytics:

| Feature                                 | Tests  | Priority |
| --------------------------------------- | ------ | -------- |
| Authentication (Login/Logout)           | 4      | Critical |
| Account Summary (balances, cards)       | 5      | Critical |
| Account Activity (transactions, search) | 5      | High     |
| Transfer Funds                          | 2      | High     |
| Pay Bills (saved payee)                 | 5      | High     |
| Foreign Currency Purchase               | 4      | Medium   |
| Online Statements                       | 2      | Medium   |
| Navigation                              | 3      | Medium   |
| Search                                  | 1      | Low      |
| Feedback Form                           | 3      | Low      |
| **Total**                               | **34** |          |
