import { type Page } from '@playwright/test';
import { LoginPage } from '../pages';

export async function authenticateUser(page: Page, username: string, password: string) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);
  await page.goto('/bank/account-summary.html');
}
