import { type Locator, type Page } from '@playwright/test';

export class SearchResultsPage {
  readonly heading: Locator;
  readonly noResultsText: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Search Results:' });
    this.noResultsText = page.locator('.page-content');
  }

  getResultText() {
    return this.noResultsText;
  }
}
