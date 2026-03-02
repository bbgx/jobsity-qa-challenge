import { test, expect } from '../../../src/fixtures';
import { searchData } from '../../../src/data';

test.describe('Search', () => {
  test('should perform search and show results', async ({ homePage, searchResultsPage }) => {
    await homePage.goto();
    await homePage.search(searchData.term);
    await expect(searchResultsPage.heading).toBeVisible();
    await expect(searchResultsPage.pageBody).toContainText(searchData.noResultsText);
  });
});
