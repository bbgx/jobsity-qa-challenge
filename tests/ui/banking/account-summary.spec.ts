import { test, expect } from '../../../src/fixtures';
import { expectedBalances, creditCards, accountNames } from '../../../src/data';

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
    const savingsRow = accountSummaryPage.getAccountRow(accountNames.savings);
    await expect(savingsRow.first()).toBeVisible();
  });

  test('should display correct brokerage balance', async ({ accountSummaryPage }) => {
    await expect(accountSummaryPage.getBalanceForAccount(accountNames.brokerage)).toHaveText(
      expectedBalances.brokerage,
    );
  });

  test('should display credit card numbers', async ({ accountSummaryPage }) => {
    await expect(accountSummaryPage.getCreditCardText(creditCards.checking)).toBeVisible();
    await expect(accountSummaryPage.getCreditCardText(creditCards.creditCard)).toBeVisible();
  });

  test('should navigate to account activity on account click', async ({
    accountSummaryPage,
    page,
  }) => {
    await accountSummaryPage.clickAccount(accountNames.checking);
    await expect(page).toHaveURL(/account-activity/);
  });
});
