import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signinButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly keepSignedInCheckbox: Locator;
  readonly heading: Locator;
  readonly loginError: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = this.page.getByRole('textbox', { name: 'Login' });
    this.passwordInput = this.page.getByRole('textbox', { name: 'Password' });
    this.signinButton = this.page.getByRole('button', { name: 'Sign in' });
    this.forgotPasswordLink = this.page.getByRole('link', { name: 'Forgot your password ?' });
    this.keepSignedInCheckbox = this.page.getByRole('checkbox', { name: 'Keep me signed in' });
    this.heading = this.page.getByRole('heading', { name: 'Log in to ZeroBank' });
    this.loginError = this.page.locator('.alert-error');
  }

  async goto() {
    await this.page.goto('/login.html');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signinButton.click().catch(() => {});
    await this.page.waitForLoadState('domcontentloaded').catch(() => {});
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }
}
