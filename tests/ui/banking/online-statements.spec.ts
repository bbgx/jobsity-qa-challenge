import { test, expect } from '../../../src/fixtures';
import { accountTypes } from '../../../src/data';

test.describe('Online Statements', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, onlineStatementsPage }) => {
    await onlineStatementsPage.goto();
  });

  test('should display statements page', async ({ onlineStatementsPage }) => {
    await test.step('Verify statements page elements are visible', async () => {
      await expect(onlineStatementsPage.heading).toBeVisible();
      await expect(onlineStatementsPage.accountDropdown).toBeVisible();
    });
  });

  test('should allow account selection', async ({ onlineStatementsPage }) => {
    await test.step('Select checking account', async () => {
      await onlineStatementsPage.selectAccount(accountTypes.checking);
    });
    await test.step('Verify account is selected', async () => {
      await expect(onlineStatementsPage.accountDropdown).toHaveValue(/2/);
    });
  });
});
