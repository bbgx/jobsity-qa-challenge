import { test as base, type Page } from '@playwright/test';

export async function authenticateUser(page: Page, username: string, password: string) {
  await page.goto('/login.html');
  await page.getByRole('textbox', { name: 'Login' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page
    .getByRole('button', { name: 'Sign in' })
    .click()
    .catch(() => {});
  await page.waitForTimeout(500);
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
