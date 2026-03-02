import { test, expect } from '../../../src/fixtures';
import { accountTypes } from '../../../src/data';

test.describe('Account Activity', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, accountActivityPage }) => {
    await accountActivityPage.goto();
  });

  test('should display show transactions tab by default', async ({ accountActivityPage }) => {
    await expect(accountActivityPage.accountDropdown).toBeVisible();
  });

  test('should show transactions for selected account', async ({ accountActivityPage, page }) => {
    await accountActivityPage.selectAccount(accountTypes.checking);
    await expect(page.locator('table')).toBeVisible();
  });

  test('should switch to find transactions tab', async ({ accountActivityPage }) => {
    await accountActivityPage.switchToFindTransactions();
    await expect(accountActivityPage.descriptionInput).toBeVisible();
    await expect(accountActivityPage.findButton).toBeVisible();
  });

  test('should find transactions by description', async ({ accountActivityPage, page }) => {
    await accountActivityPage.switchToFindTransactions();
    await accountActivityPage.findByDescription('ONLINE');
    await expect(page.locator('#filtered_transactions_for_account')).toBeVisible();
  });

  test('should filter transactions by type', async ({ accountActivityPage, page }) => {
    await accountActivityPage.switchToFindTransactions();
    await accountActivityPage.findByType('Deposit');
    await expect(page.locator('#filtered_transactions_for_account')).toBeVisible();
  });
});
