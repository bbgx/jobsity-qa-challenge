import { type Locator, type Page } from '@playwright/test';

export class NavbarComponent {
  readonly homeLink: Locator;
  readonly onlineBankingLink: Locator;
  readonly feedbackLink: Locator;
  readonly searchBox: Locator;
  readonly signinButton: Locator;
  readonly settingsLink: Locator;
  readonly usernameDisplay: Locator;

  constructor(private readonly page: Page) {
    this.homeLink = this.page.locator('#homeMenu');
    this.onlineBankingLink = this.page.locator('#onlineBankingMenu');
    this.feedbackLink = this.page.locator('#feedback');
    this.searchBox = this.page.getByRole('textbox', { name: 'Search' });
    this.signinButton = this.page.getByRole('button', { name: 'Signin' });
    this.settingsLink = this.page.locator('text=Settings');
    this.usernameDisplay = this.page.locator('text=username');
  }

  async navigateHome() {
    await this.homeLink.click();
  }

  async navigateOnlineBanking() {
    await this.onlineBankingLink.click();
  }

  async navigateFeedback() {
    await this.feedbackLink.click();
  }

  async search(term: string) {
    await this.searchBox.fill(term);
    await this.searchBox.press('Enter');
  }
}
