import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly signinButton: Locator;
  readonly searchBox: Locator;
  readonly onlineBankingLink: Locator;
  readonly feedbackLink: Locator;
  readonly homeLink: Locator;
  readonly navbar: Locator;

  constructor(private readonly page: Page) {
    this.signinButton = this.page.getByRole('button', { name: 'Signin' });
    this.searchBox = this.page.getByRole('textbox', { name: 'Search' });
    this.onlineBankingLink = this.page.locator('#onlineBankingMenu');
    this.feedbackLink = this.page.locator('#feedback');
    this.homeLink = this.page.locator('#homeMenu');
    this.navbar = this.page.locator('.navbar');
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickSignin() {
    await this.signinButton.click();
  }

  async search(term: string) {
    await this.searchBox.fill(term);
    await this.searchBox.press('Enter');
  }

  async clickOnlineBanking() {
    await this.onlineBankingLink.click();
  }

  async clickFeedback() {
    await this.feedbackLink.click();
  }
}
