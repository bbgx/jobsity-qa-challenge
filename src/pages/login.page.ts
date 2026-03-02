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
    this.usernameInput = page.getByRole('textbox', { name: 'Login' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.signinButton = page.getByRole('button', { name: 'Sign in' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot your password ?' });
    this.keepSignedInCheckbox = page.getByRole('checkbox', { name: 'Keep me signed in' });
    this.heading = page.getByRole('heading', { name: 'Log in to ZeroBank' });
    this.loginError = page.locator('.alert-error');
  }

  async goto() {
    await this.page.goto('/login.html');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signinButton.click().catch(() => {});
    await this.page.waitForTimeout(500);
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }
}
