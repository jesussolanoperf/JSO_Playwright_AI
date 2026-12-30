import { test, expect } from '@fixtures/testFixtures';
import type { RegistrationUser } from '@utils/testUserFactory';
import { createRegistrationUser } from '@utils/testUserFactory';

const PRODUCT_NAME = 'Blue Top';
const PRODUCT_DESCRIPTION = 'Women > Tops';
const PRODUCT_PRICE = 'Rs. 500';
const PRODUCT_QUANTITY = '1';
const PRODUCT_TOTAL = 'Rs. 500';

test.describe('Checkout Flow - Address and order review', () => {
  test.describe.configure({ timeout: 60_000, mode: 'serial' });

  let registrationUser: RegistrationUser;

  test.beforeEach(async ({ homePage, productsPage }) => {
    registrationUser = createRegistrationUser();
    await homePage.open();
    await productsPage.open();
    await productsPage.verifyLoaded();
  });

  test.afterEach(async ({ page, homePage, accountDeletedPage }) => {
    const hasDeleteAccountLink = await homePage.deleteAccountLink.isVisible().catch(() => false);
    if (!hasDeleteAccountLink) {
      return;
    }

    await homePage.deleteAccount();
    await accountDeletedPage.verifyAccountDeleted();
    await accountDeletedPage.continue();
    await page.waitForURL(/\/$/);
  });

  test('Fresh user checkout shows delivery, billing, and order review details', async ({
    productsPage,
    cartPage,
    loginPage,
    signupPage,
    accountCreatedPage,
    homePage,
    checkoutPage
  }) => {
    await test.step('Arrange: add a product and create a fresh user through checkout', async () => {
      await productsPage.addFirstProductToCart();
      await productsPage.openCartFromAddedModal();
      await cartPage.verifyLoaded();
      await cartPage.proceedToCheckout();
      await cartPage.verifyRegisterLoginPromptVisible();
      await cartPage.goToRegisterLoginFromCheckoutPrompt();
      await loginPage.verifyLoaded();
      await loginPage.signup(registrationUser.name, registrationUser.email);
      await signupPage.completeRegistration(registrationUser);
      await accountCreatedPage.verifyAccountCreated();
      await accountCreatedPage.continue();
      await homePage.verifyAuthenticatedNavigation();
      await homePage.goToCart();
      await cartPage.verifyLoaded();
      await cartPage.verifyHasProducts();
      await cartPage.proceedToCheckout();
    });

    await test.step('Assert: checkout shows address details and order review', async () => {
      await checkoutPage.verifyLoaded();
      await checkoutPage.verifyAddressDetails(registrationUser);
      await checkoutPage.verifyOrderSummary(
        PRODUCT_NAME,
        PRODUCT_DESCRIPTION,
        PRODUCT_PRICE,
        PRODUCT_QUANTITY,
        PRODUCT_TOTAL
      );
      if (test.info().project.name === 'chromium-qa') {
        await expect(checkoutPage.deliveryAddressList).toHaveScreenshot('checkout-delivery-address.chromium.png');
        await expect(checkoutPage.billingAddressList).toHaveScreenshot('checkout-billing-address.chromium.png');
        await expect(checkoutPage.orderRows.first()).toHaveScreenshot('checkout-order-row.chromium.png');
      }
    });
  });
});
