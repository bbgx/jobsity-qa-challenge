import { type Locator, type Page } from '@playwright/test';

export class ForgotPasswordPage {
  readonly emailInput: Locator;
  readonly sendPasswordButton: Locator;
  readonly heading: Locator;
  readonly pageBody: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = this.page.getByRole('textbox', { name: 'Email' });
    this.sendPasswordButton = this.page.getByRole('button', { name: 'Send Password' });
    this.heading = this.page.getByRole('heading', { name: 'Forgotten Password' });
    this.pageBody = this.page.locator('body');
  }

  async goto() {
    await this.page.goto('/forgot-password.html');
  }

  async submitEmail(email: string) {
    await this.emailInput.fill(email);
    await this.sendPasswordButton.click().catch(() => {});
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }
}
