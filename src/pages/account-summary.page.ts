import { type Locator, type Page } from '@playwright/test';

export class AccountSummaryPage {
  readonly cashAccountsHeading: Locator;
  readonly investmentAccountsHeading: Locator;
  readonly creditAccountsHeading: Locator;
  readonly loanAccountsHeading: Locator;
  readonly cashAccountsTable: Locator;
  readonly investmentAccountsTable: Locator;
  readonly creditAccountsTable: Locator;
  readonly loanAccountsTable: Locator;

  constructor(private readonly page: Page) {
    this.cashAccountsHeading = this.page.getByRole('heading', { name: 'Cash Accounts' });
    this.investmentAccountsHeading = this.page.getByRole('heading', {
      name: 'Investment Accounts',
    });
    this.creditAccountsHeading = this.page.getByRole('heading', { name: 'Credit Accounts' });
    this.loanAccountsHeading = this.page.getByRole('heading', { name: 'Loan Accounts' });
    this.cashAccountsTable = this.page.locator('table').nth(0);
    this.investmentAccountsTable = this.page.locator('table').nth(1);
    this.creditAccountsTable = this.page.locator('table').nth(2);
    this.loanAccountsTable = this.page.locator('table').nth(3);
  }

  async goto() {
    await this.page.goto('/bank/account-summary.html');
  }

  getAccountRow(accountName: string) {
    return this.page.getByRole('row').filter({ hasText: accountName });
  }

  getBalanceForAccount(accountName: string) {
    return this.getAccountRow(accountName).getByRole('cell').last();
  }

  getCreditCardText(cardNumber: string) {
    return this.page.getByText(cardNumber);
  }

  async clickAccount(accountName: string) {
    await this.page.getByRole('link', { name: accountName }).first().click();
  }
}
