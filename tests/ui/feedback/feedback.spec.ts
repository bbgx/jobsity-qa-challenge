import { test, expect } from '../../../src/fixtures';
import { feedbackData } from '../../../src/data';

test.describe('Feedback Form', () => {
  test('should display feedback form', async ({ feedbackPage }) => {
    await test.step('Navigate to feedback page', async () => {
      await feedbackPage.goto();
    });
    await test.step('Verify form elements are visible', async () => {
      await expect(feedbackPage.heading).toBeVisible();
      await expect(feedbackPage.nameInput).toBeVisible();
      await expect(feedbackPage.emailInput).toBeVisible();
      await expect(feedbackPage.subjectInput).toBeVisible();
      await expect(feedbackPage.messageInput).toBeVisible();
    });
  });

  test('should submit feedback successfully', async ({ feedbackPage }) => {
    await test.step('Navigate to feedback page', async () => {
      await feedbackPage.goto();
    });
    await test.step('Fill and submit feedback form', async () => {
      await feedbackPage.submitFeedback(feedbackData);
    });
    await test.step('Verify thank you message is displayed', async () => {
      await expect(feedbackPage.pageBody).toContainText('Thank you');
    });
  });

  test('should clear feedback form', async ({ feedbackPage }) => {
    await test.step('Submit feedback', async () => {
      await feedbackPage.goto();
      await feedbackPage.submitFeedback(feedbackData);
    });
    await test.step('Navigate back to feedback page', async () => {
      await feedbackPage.goto();
    });
    await test.step('Verify form fields are empty', async () => {
      await expect(feedbackPage.nameInput).toHaveValue('');
    });
  });
});
