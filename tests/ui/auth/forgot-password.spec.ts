import { test, expect } from '../../../src/fixtures';
import { forgotPasswordData } from '../../../src/data';

test.describe('Forgot Password', () => {
  test('should display forgot password page', async ({ forgotPasswordPage }) => {
    await test.step('Navigate to forgot password page', async () => {
      await forgotPasswordPage.goto();
    });
    await test.step('Verify form elements are visible', async () => {
      await expect(forgotPasswordPage.heading).toBeVisible();
      await expect(forgotPasswordPage.emailInput).toBeVisible();
      await expect(forgotPasswordPage.sendPasswordButton).toBeVisible();
    });
  });

  test('should submit email for password recovery', async ({ forgotPasswordPage }) => {
    await test.step('Navigate to forgot password page', async () => {
      await forgotPasswordPage.goto();
    });
    await test.step('Submit email for recovery', async () => {
      await forgotPasswordPage.submitEmail(forgotPasswordData.email);
    });
    await test.step('Verify confirmation response', async () => {
      await expect(forgotPasswordPage.pageBody).toContainText('email');
    });
  });
});
