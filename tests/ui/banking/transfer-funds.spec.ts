import { test, expect } from '../../../src/fixtures';
import { transferData } from '../../../src/data';

test.describe('Transfer Funds', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, transferFundsPage }) => {
    await transferFundsPage.goto();
  });

  test('should display transfer form', async ({ transferFundsPage }) => {
    await test.step('Verify transfer form elements are visible', async () => {
      await expect(transferFundsPage.heading).toBeVisible();
      await expect(transferFundsPage.fromAccountDropdown).toBeVisible();
      await expect(transferFundsPage.toAccountDropdown).toBeVisible();
      await expect(transferFundsPage.amountInput).toBeVisible();
      await expect(transferFundsPage.continueButton).toBeVisible();
    });
  });

  test('should transfer funds between accounts', async ({ transferFundsPage }) => {
    await test.step('Fill and submit transfer form', async () => {
      await transferFundsPage.transferFunds(transferData);
    });
    await test.step('Verify submit button is displayed', async () => {
      await expect(transferFundsPage.submitButton).toBeVisible();
    });
  });
});
