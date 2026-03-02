import { test, expect } from '../../../src/fixtures';

test.describe('Mobile Responsive Layout', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('should display mobile navigation on home page', async ({ homePage }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.goto();
    });
    await test.step('Verify navigation bar is visible at mobile viewport', async () => {
      await expect(homePage.navbar).toBeVisible();
    });
  });

  test('should adapt layout on login page for mobile', async ({ loginPage }) => {
    await test.step('Navigate to login page', async () => {
      await loginPage.goto();
    });
    await test.step('Verify login elements are visible at mobile viewport', async () => {
      await expect(loginPage.heading).toBeVisible();
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.signinButton).toBeVisible();
    });
  });

  test('should adapt layout on feedback page for mobile', async ({ feedbackPage }) => {
    await test.step('Navigate to feedback page', async () => {
      await feedbackPage.goto();
    });
    await test.step('Verify feedback elements are visible at mobile viewport', async () => {
      await expect(feedbackPage.heading).toBeVisible();
      await expect(feedbackPage.nameInput).toBeVisible();
      await expect(feedbackPage.sendMessageButton).toBeVisible();
    });
  });
});
