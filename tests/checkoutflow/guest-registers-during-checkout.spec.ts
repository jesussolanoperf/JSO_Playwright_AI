import { test, expect } from '@fixtures/testFixtures';
import type { RegistrationUser } from '@utils/testUserFactory';
import { createRegistrationUser } from '@utils/testUserFactory';

const PRODUCT_NAME = 'Blue Top';
const PRODUCT_DESCRIPTION = 'Women > Tops';
const PRODUCT_PRICE = 'Rs. 500';
const PRODUCT_QUANTITY = '1';
const PRODUCT_TOTAL = 'Rs. 500';

test.describe('Checkout Flow - Guest registration during checkout', () => {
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
    await expect(page).toHaveURL(/\/$/);
  });

  test('Guest can register during checkout and continue as an authenticated user', async ({
    page,
    productsPage,
    cartPage,
    homePage,
    loginPage,
    signupPage,
    accountCreatedPage,
    checkoutPage
  }) => {
    await test.step('Arrange: add a product to the cart as a guest', async () => {
      await productsPage.addFirstProductToCart();
      await productsPage.openCartFromAddedModal();
      await cartPage.verifyLoaded();
      await cartPage.verifyHasProducts();
      await cartPage.verifyProductSummary(
        PRODUCT_NAME,
        PRODUCT_DESCRIPTION,
        PRODUCT_PRICE,
        PRODUCT_QUANTITY,
        PRODUCT_TOTAL
      );
      if (test.info().project.name === 'chromium-qa') {
        await expect(cartPage.cartRows.first()).toHaveScreenshot('guest-checkout-cart-row.chromium.png');
      }
    });
    await test.step('Act: start checkout and register a fresh user', async () => {
      await cartPage.proceedToCheckout();
      await cartPage.verifyRegisterLoginPromptVisible();
      await cartPage.goToRegisterLoginFromCheckoutPrompt();
      await loginPage.verifyLoaded();
      await loginPage.signup(registrationUser.name, registrationUser.email);
      await signupPage.completeRegistration(registrationUser);
      await accountCreatedPage.verifyAccountCreated();
      await accountCreatedPage.continue();
    });

    await test.step('Assert: user is authenticated, cart is retained, and checkout opens', async () => {
      await expect(page).toHaveURL(/\/$/);
      await homePage.verifyLoaded();
      await homePage.verifyAuthenticatedNavigation();
      await homePage.verifyLoggedInAs(registrationUser.name);
      await homePage.goToCart();
      await cartPage.verifyLoaded();
      await cartPage.verifyHasProducts();
      await cartPage.verifyProductSummary(
        PRODUCT_NAME,
        PRODUCT_DESCRIPTION,
        PRODUCT_PRICE,
        PRODUCT_QUANTITY,
        PRODUCT_TOTAL
      );
      if (test.info().project.name === 'chromium-qa') {
        await expect(cartPage.cartRows.first()).toHaveScreenshot('authenticated-checkout-cart-row.chromium.png');
      }
      await cartPage.proceedToCheckout();
      await checkoutPage.verifyLoaded();
      if (test.info().project.name === 'chromium-qa') {
        await expect(checkoutPage.orderRows.first()).toHaveScreenshot('guest-checkout-order-row.chromium.png');
      }
    });
  });
});
