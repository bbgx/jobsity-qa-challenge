import { test, expect } from '../../../src/fixtures';
import { paymentData, newPayeeData, savedPayees } from '../../../src/data';

test.describe('Pay Bills', () => {
  test.beforeEach(async ({ authenticatedPage: _authenticatedPage, payBillsPage }) => {
    await payBillsPage.goto();
  });

  test('should display pay saved payee form', async ({ payBillsPage }) => {
    await test.step('Verify pay saved payee form elements are visible', async () => {
      await expect(payBillsPage.payeeDropdown).toBeVisible();
      await expect(payBillsPage.payButton).toBeVisible();
    });
  });

  test('should list all saved payees', async ({ payBillsPage }) => {
    await test.step('Verify all saved payees are listed in dropdown', async () => {
      for (const payee of savedPayees) {
        await expect(payBillsPage.getPayeeOption(payee)).toBeAttached();
      }
    });
  });

  test('should pay saved payee', async ({ payBillsPage }) => {
    await test.step('Submit payment to saved payee', async () => {
      await payBillsPage.paySavedPayee(paymentData);
    });
    await test.step('Verify success message is displayed', async () => {
      await expect(payBillsPage.successMessage).toBeVisible();
    });
  });

  test('should switch to add new payee tab', async ({ payBillsPage }) => {
    await test.step('Switch to Add New Payee tab', async () => {
      await payBillsPage.switchToAddNewPayee();
    });
    await test.step('Verify new payee form is displayed', async () => {
      await expect(payBillsPage.payeeNameInput).toBeVisible();
    });
  });

  test('should add new payee', async ({ payBillsPage }) => {
    await test.step('Switch to Add New Payee tab', async () => {
      await payBillsPage.switchToAddNewPayee();
    });
    await test.step('Fill and submit new payee form', async () => {
      await payBillsPage.addNewPayee(newPayeeData);
    });
    await test.step('Verify payee was added successfully', async () => {
      await expect(payBillsPage.successMessage).toContainText('successfully');
    });
  });
});
