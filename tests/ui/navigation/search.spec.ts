import { test, expect } from '../../../src/fixtures';

test.describe('Search', () => {
  test('should perform search and show results', async ({ homePage, searchResultsPage, page }) => {
    await homePage.goto();
    await homePage.search('savings');
    await expect(searchResultsPage.heading).toBeVisible();
    await expect(page.locator('body')).toContainText('No results were found');
  });
});
