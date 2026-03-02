import { type Locator, type Page } from '@playwright/test';

export class ForeignCurrencyPage {
  readonly heading: Locator;
  readonly currencyDropdown: Locator;
  readonly amountInput: Locator;
  readonly usdRadio: Locator;
  readonly selectedCurrencyRadio: Locator;
  readonly calculateButton: Locator;
  readonly purchaseButton: Locator;
  readonly conversionAmount: Locator;
  readonly sellRate: Locator;
  readonly successMessage: Locator;

  constructor(private readonly page: Page) {
    this.heading = this.page.getByRole('heading', { name: 'Purchase foreign currency cash' });
    this.currencyDropdown = this.page.getByRole('combobox', { name: 'Currency' });
    this.amountInput = this.page.getByRole('textbox', { name: 'Amount Conversion Amount' });
    this.usdRadio = this.page.getByRole('radio', { name: 'U.S. dollar (USD)' });
    this.selectedCurrencyRadio = this.page.getByRole('radio', { name: 'Selected currency' });
    this.calculateButton = this.page.getByRole('button', { name: 'Calculate Costs' });
    this.purchaseButton = this.page.getByRole('button', { name: 'Purchase' });
    this.conversionAmount = this.page.locator('#purchase_cash_conversion_amount');
    this.sellRate = this.page.locator('#sp_sell_rate');
    this.successMessage = this.page.locator('#alert_content');
  }

  getCurrencyOption(name: string): Locator {
    return this.currencyDropdown.getByRole('option', { name });
  }

  async selectCurrency(currency: string) {
    await this.currencyDropdown.selectOption(currency);
  }

  async setAmount(amount: string) {
    await this.amountInput.fill(amount);
  }

  async selectUSD() {
    await this.usdRadio.check();
  }

  async selectForeignCurrency() {
    await this.selectedCurrencyRadio.check();
  }

  async calculateCosts() {
    await this.calculateButton.click();
  }

  async purchase() {
    await this.purchaseButton.click();
  }
}
