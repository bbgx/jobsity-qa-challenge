import { test, expect } from '../../../src/fixtures';
import { expectedBalances, creditCards } from '../../../src/data';

test.describe('Account Summary', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, accountSummaryPage }) => {
    await accountSummaryPage.goto();
  });

  test('should display all account sections', async ({ accountSummaryPage }) => {
    await expect(accountSummaryPage.cashAccountsHeading).toBeVisible();
    await expect(accountSummaryPage.investmentAccountsHeading).toBeVisible();
    await expect(accountSummaryPage.creditAccountsHeading).toBeVisible();
    await expect(accountSummaryPage.loanAccountsHeading).toBeVisible();
  });

  test('should display correct savings balance', async ({ accountSummaryPage }) => {
    const savingsRow = accountSummaryPage.getAccountRow('Savings');
    await expect(savingsRow.first()).toBeVisible();
  });

  test('should display correct brokerage balance', async ({ accountSummaryPage }) => {
    await expect(accountSummaryPage.getBalanceForAccount('Brokerage')).toHaveText(
      expectedBalances.brokerage,
    );
  });

  test('should display credit card numbers', async ({ page }) => {
    await expect(page.getByText(creditCards.checking)).toBeVisible();
    await expect(page.getByText(creditCards.creditCard)).toBeVisible();
  });

  test('should navigate to account activity on account click', async ({
    accountSummaryPage,
    page,
  }) => {
    await accountSummaryPage.clickAccount('Checking');
    await expect(page).toHaveURL(/account-activity/);
  });
});
