import { type Locator, type Page } from '@playwright/test';

export class OnlineStatementsPage {
  readonly heading: Locator;
  readonly accountDropdown: Locator;

  constructor(private readonly page: Page) {
    this.heading = this.page.getByRole('heading', { name: 'Statements & Documents' });
    this.accountDropdown = this.page.getByRole('combobox', { name: 'Account' });
  }

  async goto() {
    await this.page.goto('/bank/online-statements.html');
  }

  async selectAccount(account: string) {
    await this.accountDropdown.selectOption(account);
  }
}
