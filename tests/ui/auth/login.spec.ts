import { test, expect } from '../../../src/fixtures';
import { validUser, invalidUser } from '../../../src/data';

test.describe('Login', () => {
  test('should display login page', async ({ loginPage }) => {
    await test.step('Navigate to login page', async () => {
      await loginPage.goto();
    });
    await test.step('Verify form elements are visible', async () => {
      await expect(loginPage.heading).toBeVisible();
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.signinButton).toBeVisible();
    });
  });

  test('should login with valid credentials', async ({ loginPage, accountSummaryPage, page }) => {
    await test.step('Navigate to login page', async () => {
      await loginPage.goto();
    });
    await test.step('Log in with valid credentials', async () => {
      await loginPage.login(validUser.username, validUser.password);
    });
    await test.step('Verify redirect to Account Summary', async () => {
      await accountSummaryPage.goto();
      await expect(page).toHaveURL(/account-summary/);
    });
  });

  test('should show error with invalid credentials', async ({ loginPage }) => {
    await test.step('Navigate to login page', async () => {
      await loginPage.goto();
    });
    await test.step('Enter invalid credentials', async () => {
      await loginPage.login(invalidUser.username, invalidUser.password);
    });
    await test.step('Verify error message is displayed', async () => {
      await expect(loginPage.loginError).toBeVisible();
    });
  });

  test('should navigate to forgot password', async ({ loginPage, forgotPasswordPage }) => {
    await test.step('Navigate to login page', async () => {
      await loginPage.goto();
    });
    await test.step('Click forgot password link', async () => {
      await loginPage.clickForgotPassword();
    });
    await test.step('Verify forgot password page is displayed', async () => {
      await expect(forgotPasswordPage.heading).toBeVisible();
    });
  });
});
