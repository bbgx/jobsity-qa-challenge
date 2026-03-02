import { test, expect } from '../../../src/fixtures';
import { currencyPurchaseData, currencies } from '../../../src/data';

test.describe('Foreign Currency Purchase', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, payBillsPage }) => {
    await payBillsPage.goto();
    await payBillsPage.switchToPurchaseForeignCurrency();
  });

  test('should display foreign currency form', async ({ foreignCurrencyPage }) => {
    await test.step('Verify foreign currency form elements are visible', async () => {
      await expect(foreignCurrencyPage.heading).toBeVisible();
      await expect(foreignCurrencyPage.currencyDropdown).toBeVisible();
      await expect(foreignCurrencyPage.purchaseButton).toBeVisible();
    });
  });

  test('should list all available currencies', async ({ foreignCurrencyPage }) => {
    await test.step('Verify all currencies are listed in dropdown', async () => {
      for (const currency of currencies) {
        await expect(foreignCurrencyPage.getCurrencyOption(currency)).toBeAttached();
      }
    });
  });

  test('should calculate conversion rate', async ({ foreignCurrencyPage }) => {
    await test.step('Select currency and enter amount', async () => {
      await foreignCurrencyPage.selectCurrency(currencyPurchaseData.currency);
      await foreignCurrencyPage.setAmount(currencyPurchaseData.amount);
      await foreignCurrencyPage.selectUSD();
    });
    await test.step('Calculate conversion costs', async () => {
      await foreignCurrencyPage.calculateCosts();
    });
    await test.step('Verify sell rate is displayed', async () => {
      await expect(foreignCurrencyPage.sellRate).not.toHaveText('');
    });
  });

  test('should purchase foreign currency', async ({ foreignCurrencyPage }) => {
    await test.step('Select currency and enter amount', async () => {
      await foreignCurrencyPage.selectCurrency(currencyPurchaseData.currency);
      await foreignCurrencyPage.setAmount(currencyPurchaseData.amount);
      await foreignCurrencyPage.selectUSD();
    });
    await test.step('Calculate costs and purchase', async () => {
      await foreignCurrencyPage.calculateCosts();
      await foreignCurrencyPage.purchase();
    });
    await test.step('Verify purchase success message', async () => {
      await expect(foreignCurrencyPage.successMessage).toBeVisible();
    });
  });
});
