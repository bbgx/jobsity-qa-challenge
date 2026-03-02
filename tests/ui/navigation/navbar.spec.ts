import { test, expect } from '../../../src/fixtures';

test.describe('Navigation Bar', () => {
  test('should navigate to online banking page', async ({ homePage, page }) => {
    await homePage.goto();
    await homePage.clickOnlineBanking();
    await expect(page).toHaveURL(/online-banking/);
  });

  test('should navigate to feedback page', async ({ homePage, feedbackPage }) => {
    await homePage.goto();
    await homePage.clickFeedback();
    await expect(feedbackPage.heading).toBeVisible();
  });

  test('should display signin button on home page', async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.signinButton).toBeVisible();
  });
});
