import { test, expect } from '@fixtures/testFixtures';
import type { RegistrationUser } from '@utils/testUserFactory';
import { createRegistrationUser } from '@utils/testUserFactory';

const PRODUCT_DESCRIPTION = 'Women > Tops';
const PRODUCT_QUANTITY = '1';
const CHROMIUM_PROJECT_NAME = 'chromium-qa';

test.describe('Guest registration during checkout', () => {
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

  test('guest-can-register-during-checkout-and-resume-order-flow', async ({
    page,
    productsPage,
    cartPage,
    loginPage,
    signupPage,
    accountCreatedPage,
    homePage,
    checkoutPage
  }) => {
    // 1. Open the home page.
    await expect(page).toHaveURL(/\/products/i);

    // 2. Add the first featured product to the cart.
    await productsPage.addFirstProductToCart();

    // 3. Open `View Cart` from the add-to-cart confirmation.
    await productsPage.openCartFromAddedModal();

    // 4. Verify the cart shows the selected product, price, quantity, and total.
    await cartPage.verifyLoaded();
    await cartPage.verifyHasProducts();
    await cartPage.verifyProductSummary(productName, PRODUCT_DESCRIPTION, productPrice, PRODUCT_QUANTITY, productPrice);
    if (test.info().project.name === CHROMIUM_PROJECT_NAME) {
      await expect(cartPage.cartRows.first()).toHaveScreenshot('guest-checkout-cart-row.chromium.png');
    }

    // 5. Click `Proceed To Checkout`.
    await cartPage.proceedToCheckout();

    // 6. Verify the guest is redirected to `Signup / Login`.
    await cartPage.verifyRegisterLoginPromptVisible();
    await cartPage.goToRegisterLoginFromCheckoutPrompt();
    await loginPage.verifyLoaded();

    // 7. Register a brand-new user with a unique email address.
    await loginPage.signup(registrationUser.name, registrationUser.email);

    // 8. Complete the account information form and create the account.
    await signupPage.completeRegistration(registrationUser);

    // 9. Verify `Account Created!` is visible.
    await accountCreatedPage.verifyAccountCreated();
    await accountCreatedPage.verifySuccessMessage();

    // 10. Continue to the home page.
    await accountCreatedPage.continue();

    // 11. Verify `Logged in as <new user>` is visible.
    await homePage.verifyAuthenticatedNavigation();
    await homePage.verifyLoggedInAs(registrationUser.name);

    // 12. Return to the cart.
    await homePage.goToCart();

    // 13. Click `Proceed To Checkout` again.
    await cartPage.verifyLoaded();
    await cartPage.verifyHasProducts();
    await cartPage.verifyProductSummary(productName, PRODUCT_DESCRIPTION, productPrice, PRODUCT_QUANTITY, productPrice);
    if (test.info().project.name === CHROMIUM_PROJECT_NAME) {
      await expect(cartPage.cartRows.first()).toHaveScreenshot('authenticated-checkout-cart-row.chromium.png');
    }
    await cartPage.proceedToCheckout();

    // 14. Verify the checkout page opens successfully.
    await checkoutPage.verifyLoaded();
    await expect(checkoutPage.addressDetailsHeading).toBeVisible();
    await expect(checkoutPage.reviewOrderHeading).toBeVisible();
    if (test.info().project.name === CHROMIUM_PROJECT_NAME) {
      await expect(checkoutPage.orderRows.first()).toHaveScreenshot('guest-checkout-order-row.chromium.png');
    }
  });
});
