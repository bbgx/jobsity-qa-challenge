import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly signinButton: Locator;
  readonly searchBox: Locator;
  readonly onlineBankingLink: Locator;
  readonly feedbackLink: Locator;
  readonly homeLink: Locator;

  constructor(private readonly page: Page) {
    this.signinButton = page.getByRole('button', { name: 'Signin' });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.onlineBankingLink = page.locator('#onlineBankingMenu');
    this.feedbackLink = page.locator('#feedback');
    this.homeLink = page.locator('#homeMenu');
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
