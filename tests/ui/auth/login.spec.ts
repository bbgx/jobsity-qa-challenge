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
    await page.goto('http://zero.webappsecurity.com/bank/account-summary.html');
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
