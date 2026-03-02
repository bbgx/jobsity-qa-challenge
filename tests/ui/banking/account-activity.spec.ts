import { test, expect } from '../../../src/fixtures';
import { accountTypes, transactionSearchData } from '../../../src/data';

test.describe('Account Activity', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, accountActivityPage }) => {
    await accountActivityPage.goto();
  });

  test('should display show transactions tab by default', async ({ accountActivityPage }) => {
    await test.step('Verify account dropdown is visible', async () => {
      await expect(accountActivityPage.accountDropdown).toBeVisible();
    });
  });

  test('should show transactions for selected account', async ({ accountActivityPage }) => {
    await test.step('Select checking account', async () => {
      await accountActivityPage.selectAccount(accountTypes.checking);
    });
    await test.step('Verify transactions table is visible', async () => {
      await expect(accountActivityPage.showTransactionsTable).toBeVisible();
    });
  });

  test('should switch to find transactions tab', async ({ accountActivityPage }) => {
    await test.step('Switch to Find Transactions tab', async () => {
      await accountActivityPage.switchToFindTransactions();
    });
    await test.step('Verify find transactions form is displayed', async () => {
      await expect(accountActivityPage.descriptionInput).toBeVisible();
      await expect(accountActivityPage.findButton).toBeVisible();
    });
  });

  test('should find transactions by description', async ({ accountActivityPage }) => {
    await test.step('Switch to Find Transactions tab', async () => {
      await accountActivityPage.switchToFindTransactions();
    });
    await test.step('Search by description', async () => {
      await accountActivityPage.findByDescription(transactionSearchData.description);
    });
    await test.step('Verify filtered results are displayed', async () => {
      await expect(accountActivityPage.filteredTransactionsTable).toBeVisible();
    });
  });

  test('should filter transactions by type', async ({ accountActivityPage }) => {
    await test.step('Switch to Find Transactions tab', async () => {
      await accountActivityPage.switchToFindTransactions();
    });
    await test.step('Filter by transaction type', async () => {
      await accountActivityPage.findByType(transactionSearchData.type);
    });
    await test.step('Verify filtered results are displayed', async () => {
      await expect(accountActivityPage.filteredTransactionsTable).toBeVisible();
    });
  });
});
