import { type Locator, type Page } from '@playwright/test';

export class ForgotPasswordPage {
  readonly emailInput: Locator;
  readonly sendPasswordButton: Locator;
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.sendPasswordButton = page.getByRole('button', { name: 'Send Password' });
    this.heading = page.getByRole('heading', { name: 'Forgotten Password' });
  }

  async goto() {
    await this.page.goto('/forgot-password.html');
  }

  async submitEmail(email: string) {
    await this.emailInput.fill(email);
    await this.sendPasswordButton.click();
  }
}
