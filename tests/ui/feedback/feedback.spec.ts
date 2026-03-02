import { test, expect } from '../../../src/fixtures';
import { feedbackData } from '../../../src/data';

test.describe('Feedback Form', () => {
  test('should display feedback form', async ({ feedbackPage }) => {
    await feedbackPage.goto();
    await expect(feedbackPage.heading).toBeVisible();
    await expect(feedbackPage.nameInput).toBeVisible();
    await expect(feedbackPage.emailInput).toBeVisible();
    await expect(feedbackPage.subjectInput).toBeVisible();
    await expect(feedbackPage.messageInput).toBeVisible();
  });

  test('should submit feedback successfully', async ({ feedbackPage }) => {
    await feedbackPage.goto();
    await feedbackPage.submitFeedback(feedbackData);
    await expect(feedbackPage.pageBody).toContainText('Thank you');
  });

  test('should clear feedback form', async ({ feedbackPage }) => {
    await feedbackPage.goto();
    await feedbackPage.submitFeedback(feedbackData);
    await feedbackPage.goto();
    await expect(feedbackPage.nameInput).toHaveValue('');
  });
});
