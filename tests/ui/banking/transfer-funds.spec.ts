import { test, expect } from '../../../src/fixtures';
import { transferData } from '../../../src/data';

test.describe('Transfer Funds', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, transferFundsPage }) => {
    await transferFundsPage.goto();
  });

  test('should display transfer form', async ({ transferFundsPage }) => {
    await expect(transferFundsPage.heading).toBeVisible();
    await expect(transferFundsPage.fromAccountDropdown).toBeVisible();
    await expect(transferFundsPage.toAccountDropdown).toBeVisible();
    await expect(transferFundsPage.amountInput).toBeVisible();
    await expect(transferFundsPage.continueButton).toBeVisible();
  });

  test('should transfer funds between accounts', async ({ transferFundsPage, page }) => {
    await transferFundsPage.transferFunds(transferData);
    await expect(page.locator('#btn_submit')).toBeVisible();
  });
});
