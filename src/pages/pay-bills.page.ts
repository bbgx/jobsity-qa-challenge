import { type Locator, type Page } from '@playwright/test';

export class PayBillsPage {
  readonly paySavedPayeeTab: Locator;
  readonly addNewPayeeTab: Locator;
  readonly purchaseForeignCurrencyTab: Locator;
  readonly payeeDropdown: Locator;
  readonly accountDropdown: Locator;
  readonly amountInput: Locator;
  readonly dateInput: Locator;
  readonly descriptionInput: Locator;
  readonly payButton: Locator;
  readonly payeeNameInput: Locator;
  readonly payeeAddressInput: Locator;
  readonly payeeAccountInput: Locator;
  readonly payeeDetailsInput: Locator;
  readonly addButton: Locator;
  readonly successMessage: Locator;

  constructor(private readonly page: Page) {
    this.paySavedPayeeTab = this.page.getByRole('link', { name: 'Pay Saved Payee' });
    this.addNewPayeeTab = this.page.getByRole('link', { name: 'Add New Payee' });
    this.purchaseForeignCurrencyTab = this.page.getByRole('link', {
      name: 'Purchase Foreign Currency',
    });
    this.payeeDropdown = this.page.getByRole('combobox', { name: 'Payee' });
    this.accountDropdown = this.page.getByRole('combobox', { name: 'Account' });
    this.amountInput = this.page.getByRole('textbox', { name: 'Amount' });
    this.dateInput = this.page.getByRole('textbox', { name: 'Date' });
    this.descriptionInput = this.page.getByRole('textbox', { name: 'Description' });
    this.payButton = this.page.getByRole('button', { name: 'Pay' });
    this.payeeNameInput = this.page.getByRole('textbox', { name: 'Payee Name' });
    this.payeeAddressInput = this.page.getByRole('textbox', { name: 'Payee Address' });
    this.payeeAccountInput = this.page.getByRole('textbox', { name: 'Account' });
    this.payeeDetailsInput = this.page.getByRole('textbox', { name: 'Payee Details' });
    this.addButton = this.page.getByRole('button', { name: 'Add' });
    this.successMessage = this.page.locator('#alert_content');
  }

  async goto() {
    await this.page.goto('/bank/pay-bills.html');
  }

  async switchToAddNewPayee() {
    await this.addNewPayeeTab.click();
  }

  async switchToPurchaseForeignCurrency() {
    await this.purchaseForeignCurrencyTab.click();
  }

  async switchToPaySavedPayee() {
    await this.paySavedPayeeTab.click();
  }

  async paySavedPayee(data: {
    payee: string;
    account: string;
    amount: string;
    date: string;
    description: string;
  }) {
    await this.payeeDropdown.selectOption(data.payee);
    await this.accountDropdown.selectOption(data.account);
    await this.amountInput.fill(data.amount);
    await this.dateInput.fill(data.date);
    await this.descriptionInput.fill(data.description);
    await this.payButton.click();
  }

  getPayeeOption(name: string): Locator {
    return this.payeeDropdown.getByRole('option', { name });
  }

  async addNewPayee(data: {
    payeeName: string;
    payeeAddress: string;
    account: string;
    payeeDetails: string;
  }) {
    await this.payeeNameInput.fill(data.payeeName);
    await this.payeeAddressInput.fill(data.payeeAddress);
    await this.payeeAccountInput.fill(data.account);
    await this.payeeDetailsInput.fill(data.payeeDetails);
    await this.addButton.click();
  }
}
