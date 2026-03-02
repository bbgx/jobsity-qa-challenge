import { test, expect } from '../../../src/fixtures';
import { searchData } from '../../../src/data';

test.describe('Search', () => {
  test('should perform search and show results', async ({ homePage, searchResultsPage }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.goto();
    });
    await test.step('Enter search term and submit', async () => {
      await homePage.search(searchData.term);
    });
    await test.step('Verify search results are displayed', async () => {
      await expect(searchResultsPage.heading).toBeVisible();
      await expect(searchResultsPage.pageBody).toContainText(searchData.noResultsText);
    });
  });
});
