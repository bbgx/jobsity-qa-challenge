import { test, expect } from '../../../src/fixtures';

test.describe('Mobile Responsive Layout', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('should display mobile navigation on home page', async ({ homePage, page }) => {
    await homePage.goto();
    await expect(page.locator('.navbar')).toBeVisible();
  });

  test('should adapt layout on login page for mobile', async ({ loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.signinButton).toBeVisible();
  });

  test('should adapt layout on feedback page for mobile', async ({ feedbackPage }) => {
    await feedbackPage.goto();
    await expect(feedbackPage.heading).toBeVisible();
    await expect(feedbackPage.nameInput).toBeVisible();
    await expect(feedbackPage.sendMessageButton).toBeVisible();
  });
});
