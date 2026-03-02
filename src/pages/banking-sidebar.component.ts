import { type Locator, type Page } from '@playwright/test';

export class BankingSidebarComponent {
  readonly accountSummaryLink: Locator;
  readonly accountActivityLink: Locator;
  readonly transferFundsLink: Locator;
  readonly payBillsLink: Locator;
  readonly myMoneyMapLink: Locator;
  readonly onlineStatementsLink: Locator;

  constructor(private readonly page: Page) {
    this.accountSummaryLink = this.page.getByRole('link', { name: 'Account Summary' });
    this.accountActivityLink = this.page.getByRole('link', { name: 'Account Activity' });
    this.transferFundsLink = this.page.getByRole('link', { name: 'Transfer Funds' });
    this.payBillsLink = this.page.getByRole('link', { name: 'Pay Bills' });
    this.myMoneyMapLink = this.page.getByRole('link', { name: 'My Money Map' });
    this.onlineStatementsLink = this.page.getByRole('link', { name: 'Online Statements' });
  }

  async navigateToAccountSummary() {
    await this.accountSummaryLink.click();
  }

  async navigateToAccountActivity() {
    await this.accountActivityLink.click();
  }

  async navigateToTransferFunds() {
    await this.transferFundsLink.click();
  }

  async navigateToPayBills() {
    await this.payBillsLink.click();
  }

  async navigateToOnlineStatements() {
    await this.onlineStatementsLink.click();
  }
}
