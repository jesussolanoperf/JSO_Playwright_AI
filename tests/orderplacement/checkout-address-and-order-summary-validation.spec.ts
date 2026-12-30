import { test, expect } from '@fixtures/testFixtures';
import type { RegistrationUser } from '@utils/testUserFactory';
import { createRegistrationUser } from '@utils/testUserFactory';

const PRODUCT_DESCRIPTION = 'Women > Tops';
const PRODUCT_QUANTITY = '1';
const CHROMIUM_PROJECT_NAME = 'chromium-qa';

test.describe('Checkout address and order summary validation', () => {
  let registrationUser: RegistrationUser;
  let productName: string;
  let productPrice: string;

  test.beforeEach(async ({ homePage, productsPage }) => {
    registrationUser = createRegistrationUser();
    productName = '';
    productPrice = '';

    await homePage.open();
    await homePage.verifyLoaded();
    await productsPage.open();
    await productsPage.verifyLoaded();

    const firstProduct = await productsPage.getFirstProductSummary();
    productName = firstProduct.name;
    productPrice = firstProduct.price;
  });

  test.afterEach(async ({ page, homePage, accountDeletedPage }) => {
    await page.goto('/');

    const hasDeleteAccountLink = await homePage.deleteAccountLink.isVisible().catch(() => false);
    if (!hasDeleteAccountLink) {
      return;
    }

    await homePage.deleteAccount();
    await accountDeletedPage.verifyAccountDeleted();
    await accountDeletedPage.continue();
    await homePage.verifyUnauthenticatedNavigation();
  });

  test('fresh-user-checkout-shows-delivery-billing-and-order-review-details', async ({
    productsPage,
    cartPage,
    loginPage,
    signupPage,
    accountCreatedPage,
    homePage,
    checkoutPage
  }) => {
    // 1. Create a fresh user through the checkout entry flow.
    await productsPage.addFirstProductToCart();
    await productsPage.openCartFromAddedModal();
    await cartPage.verifyLoaded();
    await cartPage.verifyHasProducts();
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
    await cartPage.proceedToCheckout();

    // 2. Reach the authenticated checkout page.
    await checkoutPage.verifyLoaded();

    // 3. Verify `Address Details` is visible.
    await expect(checkoutPage.addressDetailsHeading).toBeVisible();

    // 4. Verify both delivery and billing sections are shown.
    await expect(checkoutPage.deliveryAddressList).toBeVisible();
    await expect(checkoutPage.billingAddressList).toBeVisible();

    // 5. Verify the registered name, company, street, city/state/zipcode, country, and mobile number appear in both address sections.
    await checkoutPage.verifyAddressDetails(registrationUser);

    // 6. Verify `Review Your Order` is visible.
    await expect(checkoutPage.reviewOrderHeading).toBeVisible();

    // 7. Verify the selected product appears in the order table.
    await expect(checkoutPage.orderProductNames.first()).toHaveText(productName);

    // 8. Verify the product price, quantity, line total, and total amount are correct.
    await checkoutPage.verifyOrderSummary(productName, PRODUCT_DESCRIPTION, productPrice, PRODUCT_QUANTITY, productPrice);
    if (test.info().project.name === CHROMIUM_PROJECT_NAME) {
      await expect(checkoutPage.deliveryAddressList).toHaveScreenshot('checkout-delivery-address.chromium.png');
      await expect(checkoutPage.billingAddressList).toHaveScreenshot('checkout-billing-address.chromium.png');
      await expect(checkoutPage.orderRows.first()).toHaveScreenshot('checkout-order-row.chromium.png');
    }
  });
});
