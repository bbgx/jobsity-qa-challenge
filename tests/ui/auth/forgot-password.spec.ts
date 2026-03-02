import { test, expect } from '../../../src/fixtures';

test.describe('Forgot Password', () => {
  test('should display forgot password page', async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.goto();
    await expect(forgotPasswordPage.heading).toBeVisible();
    await expect(forgotPasswordPage.emailInput).toBeVisible();
    await expect(forgotPasswordPage.sendPasswordButton).toBeVisible();
  });

  test('should submit email for password recovery', async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.goto();
    await forgotPasswordPage.submitEmail('test@example.com');
    await expect(forgotPasswordPage.pageBody).toContainText('email');
  });
});
