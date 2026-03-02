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
    this.homeLink = page.getByRole('strong', { name: 'Home' });
    this.onlineBankingLink = page.getByRole('strong', { name: 'Online Banking' });
    this.feedbackLink = page.getByRole('strong', { name: 'Feedback' });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.signinButton = page.getByRole('button', { name: 'Signin' });
    this.settingsLink = page.locator('text=Settings');
    this.usernameDisplay = page.locator('text=username');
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
