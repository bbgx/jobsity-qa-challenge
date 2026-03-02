import { test, expect } from '../../../src/fixtures';
import { accountTypes } from '../../../src/data';

test.describe('Online Statements', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, onlineStatementsPage }) => {
    await onlineStatementsPage.goto();
  });

  test('should display statements page', async ({ onlineStatementsPage }) => {
    await expect(onlineStatementsPage.heading).toBeVisible();
    await expect(onlineStatementsPage.accountDropdown).toBeVisible();
  });

  test('should allow account selection', async ({ onlineStatementsPage }) => {
    await onlineStatementsPage.selectAccount(accountTypes.checking);
    await expect(onlineStatementsPage.accountDropdown).toHaveValue(/2/);
  });
});
