import { test, expect } from '../../../src/fixtures';
import { feedbackData } from '../../../src/data';

test.describe('Feedback Form Validation', () => {
  test.beforeEach(async ({ feedbackPage }) => {
    await feedbackPage.goto();
  });

  test('should require name field', async ({ feedbackPage }) => {
    await test.step('Fill all fields except name', async () => {
      await feedbackPage.emailInput.fill(feedbackData.email);
      await feedbackPage.subjectInput.fill(feedbackData.subject);
      await feedbackPage.messageInput.fill(feedbackData.message);
    });
    await test.step('Submit form', async () => {
      await feedbackPage.sendMessageButton.click();
    });
    await test.step('Verify form was not submitted successfully', async () => {
      await expect(feedbackPage.pageBody).not.toContainText('Thank you');
    });
  });

  test('should require email field', async ({ feedbackPage }) => {
    await test.step('Fill all fields except email', async () => {
      await feedbackPage.nameInput.fill(feedbackData.name);
      await feedbackPage.subjectInput.fill(feedbackData.subject);
      await feedbackPage.messageInput.fill(feedbackData.message);
    });
    await test.step('Submit form', async () => {
      await feedbackPage.sendMessageButton.click();
    });
    await test.step('Verify form was not submitted successfully', async () => {
      await expect(feedbackPage.pageBody).not.toContainText('Thank you');
    });
  });

  test('should require subject field', async ({ feedbackPage }) => {
    await test.step('Fill all fields except subject', async () => {
      await feedbackPage.nameInput.fill(feedbackData.name);
      await feedbackPage.emailInput.fill(feedbackData.email);
      await feedbackPage.messageInput.fill(feedbackData.message);
    });
    await test.step('Submit form', async () => {
      await feedbackPage.sendMessageButton.click();
    });
    await test.step('Verify form was not submitted successfully', async () => {
      await expect(feedbackPage.pageBody).not.toContainText('Thank you');
    });
  });

  test('should require message field', async ({ feedbackPage }) => {
    await test.step('Fill all fields except message', async () => {
      await feedbackPage.nameInput.fill(feedbackData.name);
      await feedbackPage.emailInput.fill(feedbackData.email);
      await feedbackPage.subjectInput.fill(feedbackData.subject);
    });
    await test.step('Submit form', async () => {
      await feedbackPage.sendMessageButton.click();
    });
    await test.step('Verify form was not submitted successfully', async () => {
      await expect(feedbackPage.pageBody).not.toContainText('Thank you');
    });
  });

  test('should clear all fields when clear button is clicked', async ({ feedbackPage }) => {
    await test.step('Fill all form fields', async () => {
      await feedbackPage.nameInput.fill(feedbackData.name);
      await feedbackPage.emailInput.fill(feedbackData.email);
      await feedbackPage.subjectInput.fill(feedbackData.subject);
      await feedbackPage.messageInput.fill(feedbackData.message);
    });
    await test.step('Click clear button', async () => {
      await feedbackPage.clearForm();
    });
    await test.step('Verify all fields are empty', async () => {
      await expect(feedbackPage.nameInput).toHaveValue('');
      await expect(feedbackPage.emailInput).toHaveValue('');
      await expect(feedbackPage.subjectInput).toHaveValue('');
      await expect(feedbackPage.messageInput).toHaveValue('');
    });
  });
});
