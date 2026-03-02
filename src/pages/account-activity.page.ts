import { type Locator, type Page } from '@playwright/test';

export class AccountActivityPage {
  readonly showTransactionsTab: Locator;
  readonly findTransactionsTab: Locator;
  readonly accountDropdown: Locator;
  readonly transactionsTable: Locator;
  readonly descriptionInput: Locator;
  readonly datesFromInput: Locator;
  readonly datesToInput: Locator;
  readonly amountsFromInput: Locator;
  readonly amountsToInput: Locator;
  readonly typeDropdown: Locator;
  readonly findButton: Locator;

  constructor(private readonly page: Page) {
    this.showTransactionsTab = page.getByRole('link', { name: 'Show Transactions' });
    this.findTransactionsTab = page.getByRole('link', { name: 'Find Transactions' });
    this.accountDropdown = page.getByRole('combobox', { name: 'Account' });
    this.transactionsTable = page.locator('#all_transactions_for_account table');
    this.descriptionInput = page.getByRole('textbox', { name: 'Description' });
    this.datesFromInput = page.getByRole('textbox', { name: 'Dates' });
    this.datesToInput = page.locator('#ui-tabs-2').getByRole('textbox', { name: 'To' });
    this.amountsFromInput = page.getByRole('textbox', { name: 'Amounts' });
    this.amountsToInput = page
      .locator('#ui-tabs-2 .control-group')
      .last()
      .getByRole('textbox', { name: 'To' });
    this.typeDropdown = page.getByRole('combobox', { name: 'Type' });
    this.findButton = page.getByRole('button', { name: 'Find' });
  }

  async goto() {
    await this.page.goto('/bank/account-activity.html');
  }

  async selectAccount(account: string) {
    await this.accountDropdown.selectOption(account);
  }

  async switchToFindTransactions() {
    await this.findTransactionsTab.click();
  }

  async switchToShowTransactions() {
    await this.showTransactionsTab.click();
  }

  async findByDescription(description: string) {
    await this.descriptionInput.fill(description);
    await this.findButton.click();
  }

  async findByDateRange(from: string, to: string) {
    await this.datesFromInput.fill(from);
    await this.datesToInput.fill(to);
    await this.findButton.click();
  }

  async findByAmountRange(from: string, to: string) {
    await this.amountsFromInput.fill(from);
    await this.amountsToInput.fill(to);
    await this.findButton.click();
  }

  async findByType(type: string) {
    await this.typeDropdown.selectOption(type);
    await this.findButton.click();
  }

  getTransactionRows() {
    return this.transactionsTable.getByRole('row');
  }
}
