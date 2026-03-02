import { test as base, type Page } from '@playwright/test';
import { LoginPage } from '../pages';

export async function authenticateUser(page: Page, username: string, password: string) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);
  await page.goto('http://zero.webappsecurity.com/bank/account-summary.html');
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
