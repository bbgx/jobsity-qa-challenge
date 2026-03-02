import { test as base } from '@playwright/test';
import { type PageFixtures, createPageFixtures } from './pages.fixture';
import { authenticateUser } from './auth.fixture';
import { validUser } from '../data';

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
      await authenticateUser(page, validUser.username, validUser.password);
      await use();
    },
    { auto: false },
  ],
});

export { expect } from '@playwright/test';
