import { test, expect } from '../../../src/fixtures';
import { currencyPurchaseData, currencies } from '../../../src/data';

test.describe('Foreign Currency Purchase', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, payBillsPage }) => {
    await payBillsPage.goto();
    await payBillsPage.switchToPurchaseForeignCurrency();
  });

  test('should display foreign currency form', async ({ foreignCurrencyPage }) => {
    await expect(foreignCurrencyPage.heading).toBeVisible();
    await expect(foreignCurrencyPage.currencyDropdown).toBeVisible();
    await expect(foreignCurrencyPage.purchaseButton).toBeVisible();
  });

  test('should list all available currencies', async ({ foreignCurrencyPage }) => {
    for (const currency of currencies) {
      await expect(
        foreignCurrencyPage.currencyDropdown.getByRole('option', { name: currency }),
      ).toBeAttached();
    }
  });

  test('should calculate conversion rate', async ({ foreignCurrencyPage, page }) => {
    await foreignCurrencyPage.selectCurrency(currencyPurchaseData.currency);
    await foreignCurrencyPage.setAmount(currencyPurchaseData.amount);
    await foreignCurrencyPage.selectUSD();
    await foreignCurrencyPage.calculateCosts();
    await expect(page.locator('#sp_sell_rate')).not.toHaveText('');
  });

  test('should purchase foreign currency', async ({ foreignCurrencyPage }) => {
    await foreignCurrencyPage.selectCurrency(currencyPurchaseData.currency);
    await foreignCurrencyPage.setAmount(currencyPurchaseData.amount);
    await foreignCurrencyPage.selectUSD();
    await foreignCurrencyPage.calculateCosts();
    await foreignCurrencyPage.purchase();
    await expect(foreignCurrencyPage.successMessage).toBeVisible();
  });
});
