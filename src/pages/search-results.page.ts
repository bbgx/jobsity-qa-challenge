import { type Locator, type Page } from '@playwright/test';

export class SearchResultsPage {
  readonly heading: Locator;
  readonly noResultsText: Locator;
  readonly pageBody: Locator;

  constructor(private readonly page: Page) {
    this.heading = this.page.getByRole('heading', { name: 'Search Results:' });
    this.noResultsText = this.page.locator('.page-content');
    this.pageBody = this.page.locator('body');
  }

  getResultText() {
    return this.noResultsText;
  }
}
