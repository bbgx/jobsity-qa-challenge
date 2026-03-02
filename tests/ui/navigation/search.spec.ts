import { test, expect } from '../../../src/fixtures';

test.describe('Search', () => {
  test('should perform search and show results', async ({ homePage, searchResultsPage }) => {
    await homePage.goto();
    await homePage.search('savings');
    await expect(searchResultsPage.heading).toBeVisible();
    await expect(searchResultsPage.pageBody).toContainText('No results were found');
  });
});
