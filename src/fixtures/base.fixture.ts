import { test as base } from '@playwright/test';
import { type PageFixtures } from './pages.fixture';
import { authenticateUser } from './auth.fixture';
import { validUser } from '../data';
import {
  HomePage,
  LoginPage,
  ForgotPasswordPage,
  FeedbackPage,
  SearchResultsPage,
  BankingSidebarComponent,
  AccountSummaryPage,
  AccountActivityPage,
  TransferFundsPage,
  PayBillsPage,
  ForeignCurrencyPage,
  OnlineStatementsPage,
} from '../pages';

type AllFixtures = PageFixtures & {
  authenticatedPage: void;
};

export const test = base.extend<AllFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },
  feedbackPage: async ({ page }, use) => {
    await use(new FeedbackPage(page));
  },
  searchResultsPage: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
  bankingSidebar: async ({ page }, use) => {
    await use(new BankingSidebarComponent(page));
  },
  accountSummaryPage: async ({ page }, use) => {
    await use(new AccountSummaryPage(page));
  },
  accountActivityPage: async ({ page }, use) => {
    await use(new AccountActivityPage(page));
  },
  transferFundsPage: async ({ page }, use) => {
    await use(new TransferFundsPage(page));
  },
  payBillsPage: async ({ page }, use) => {
    await use(new PayBillsPage(page));
  },
  foreignCurrencyPage: async ({ page }, use) => {
    await use(new ForeignCurrencyPage(page));
  },
  onlineStatementsPage: async ({ page }, use) => {
    await use(new OnlineStatementsPage(page));
  },
  authenticatedPage: [
    async ({ page }, use) => {
      await authenticateUser(page, validUser.username, validUser.password);
      await use();
    },
    { auto: false },
  ],
});

export { expect } from '@playwright/test';
