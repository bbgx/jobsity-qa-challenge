import { test, expect } from '../../../src/fixtures';
import { paymentData, newPayeeData, savedPayees } from '../../../src/data';

test.describe('Pay Bills', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, payBillsPage }) => {
    await payBillsPage.goto();
  });

  test('should display pay saved payee form', async ({ payBillsPage }) => {
    await expect(payBillsPage.payeeDropdown).toBeVisible();
    await expect(payBillsPage.payButton).toBeVisible();
  });

  test('should list all saved payees', async ({ payBillsPage }) => {
    for (const payee of savedPayees) {
      await expect(payBillsPage.payeeDropdown.getByRole('option', { name: payee })).toBeAttached();
    }
  });

  test('should pay saved payee', async ({ payBillsPage }) => {
    await payBillsPage.paySavedPayee(paymentData);
    await expect(payBillsPage.successMessage).toBeVisible();
  });

  test('should switch to add new payee tab', async ({ payBillsPage }) => {
    await payBillsPage.switchToAddNewPayee();
    await expect(payBillsPage.payeeNameInput).toBeVisible();
  });

  test('should add new payee', async ({ payBillsPage }) => {
    await payBillsPage.switchToAddNewPayee();
    await payBillsPage.addNewPayee(newPayeeData);
    await expect(payBillsPage.successMessage).toContainText('successfully');
  });
});
