import { type Locator, type Page } from '@playwright/test';

export class TransferFundsPage {
  readonly heading: Locator;
  readonly fromAccountDropdown: Locator;
  readonly toAccountDropdown: Locator;
  readonly amountInput: Locator;
  readonly descriptionInput: Locator;
  readonly continueButton: Locator;
  readonly confirmationMessage: Locator;
  readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = this.page.getByRole('heading', { name: 'Transfer Money & Make Payments' });
    this.fromAccountDropdown = this.page.getByRole('combobox', { name: 'From Account' });
    this.toAccountDropdown = this.page.getByRole('combobox', { name: 'To Account' });
    this.amountInput = this.page.getByRole('textbox', { name: 'Amount' });
    this.descriptionInput = this.page.getByRole('textbox', { name: 'Description' });
    this.continueButton = this.page.getByRole('button', { name: 'Continue' });
    this.confirmationMessage = this.page.locator('.alert-success');
    this.submitButton = this.page.locator('#btn_submit');
  }

  async goto() {
    await this.page.goto('/bank/transfer-funds.html');
  }

  async transferFunds(data: {
    fromAccount: string;
    toAccount: string;
    amount: string;
    description: string;
  }) {
    await this.fromAccountDropdown.selectOption(data.fromAccount);
    await this.toAccountDropdown.selectOption(data.toAccount);
    await this.amountInput.fill(data.amount);
    await this.descriptionInput.fill(data.description);
    await this.continueButton.click();
  }
}
