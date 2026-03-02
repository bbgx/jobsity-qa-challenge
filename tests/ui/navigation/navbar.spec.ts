import { test, expect } from '../../../src/fixtures';

test.describe('Navigation Bar', () => {
  test('should navigate to online banking page', async ({ homePage, page }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.goto();
    });
    await test.step('Click Online Banking link', async () => {
      await homePage.clickOnlineBanking();
    });
    await test.step('Verify redirect to Online Banking page', async () => {
      await expect(page).toHaveURL(/online-banking/);
    });
  });

  test('should navigate to feedback page', async ({ homePage, feedbackPage }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.goto();
    });
    await test.step('Click Feedback link', async () => {
      await homePage.clickFeedback();
    });
    await test.step('Verify feedback page is displayed', async () => {
      await expect(feedbackPage.heading).toBeVisible();
    });
  });

  test('should display signin button on home page', async ({ homePage }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.goto();
    });
    await test.step('Verify signin button is visible', async () => {
      await expect(homePage.signinButton).toBeVisible();
    });
  });
});
