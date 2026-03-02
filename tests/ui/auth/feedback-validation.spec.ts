import { test, expect } from '../../../src/fixtures';
import { feedbackData } from '../../../src/data';

test.describe('Feedback Form Validation', () => {
  test.beforeEach(async ({ feedbackPage }) => {
    await feedbackPage.goto();
  });

  test('should require name field', async ({ feedbackPage, page }) => {
    await feedbackPage.emailInput.fill(feedbackData.email);
    await feedbackPage.subjectInput.fill(feedbackData.subject);
    await feedbackPage.messageInput.fill(feedbackData.message);
    await feedbackPage.sendMessageButton.click();
    await expect(page.locator('body')).not.toContainText('Thank you');
  });

  test('should require email field', async ({ feedbackPage, page }) => {
    await feedbackPage.nameInput.fill(feedbackData.name);
    await feedbackPage.subjectInput.fill(feedbackData.subject);
    await feedbackPage.messageInput.fill(feedbackData.message);
    await feedbackPage.sendMessageButton.click();
    await expect(page.locator('body')).not.toContainText('Thank you');
  });

  test('should require subject field', async ({ feedbackPage, page }) => {
    await feedbackPage.nameInput.fill(feedbackData.name);
    await feedbackPage.emailInput.fill(feedbackData.email);
    await feedbackPage.messageInput.fill(feedbackData.message);
    await feedbackPage.sendMessageButton.click();
    await expect(page.locator('body')).not.toContainText('Thank you');
  });

  test('should require message field', async ({ feedbackPage, page }) => {
    await feedbackPage.nameInput.fill(feedbackData.name);
    await feedbackPage.emailInput.fill(feedbackData.email);
    await feedbackPage.subjectInput.fill(feedbackData.subject);
    await feedbackPage.sendMessageButton.click();
    await expect(page.locator('body')).not.toContainText('Thank you');
  });

  test('should clear all fields when clear button is clicked', async ({ feedbackPage }) => {
    await feedbackPage.nameInput.fill(feedbackData.name);
    await feedbackPage.emailInput.fill(feedbackData.email);
    await feedbackPage.subjectInput.fill(feedbackData.subject);
    await feedbackPage.messageInput.fill(feedbackData.message);
    await feedbackPage.clearForm();
    await expect(feedbackPage.nameInput).toHaveValue('');
    await expect(feedbackPage.emailInput).toHaveValue('');
    await expect(feedbackPage.subjectInput).toHaveValue('');
    await expect(feedbackPage.messageInput).toHaveValue('');
  });
});
