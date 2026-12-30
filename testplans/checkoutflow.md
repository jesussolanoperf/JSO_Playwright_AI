# Checkout Flow Test Plan

## Overview

Checkout coverage for https://automationexercise.com focused on fresh new users. Each scenario should create its own new account during the flow, complete checkout independently, and clean up by deleting the created account when possible.

## Assumptions

- Tests start with an anonymous browser context.
- Each test uses a unique email address for registration.
- Products are added from the catalog before checkout.
- Payment uses non-sensitive dummy card data accepted by the site.
- Tests should verify account cleanup with the Delete Account flow after order completion.

## Shared test data guidance

- Generate a unique user per test run.
- Recommended registration data:
  - Name: `Checkout Fresh User`
  - Password: `Password123!`
  - Address: `123 Checkout Street`
  - State: `Texas`
  - City: `Austin`
  - Zipcode: `73301`
  - Country: `United States`
  - Mobile: `5125550101`
- Recommended payment data:
  - Name on card: `Checkout Fresh User`
  - Card number: `4111111111111111`
  - CVC: `311`
  - Expiration month: `12`
  - Expiration year: `2030`

## Suites and scenarios

### 1. Guest starts checkout and registers a fresh user

**Goal:** Verify a guest can add a product, register during checkout, and return authenticated to continue the purchase.

**Steps**
1. Open the home page.
2. Navigate to Products.
3. Add a product to the cart.
4. Open View Cart from the add-to-cart modal.
5. Verify the cart shows the selected product, unit price, quantity, and total.
6. Start checkout from the cart.
7. Verify the guest is prompted to sign up or log in.
8. Register a brand-new user with a unique email.
9. Verify `Account Created!` is shown.
10. Continue to the authenticated home page.
11. Verify `Logged in as <new user>` is visible.
12. Return to Cart.
13. Start checkout again.
14. Verify the checkout page opens successfully.

**Expected results**
- The cart retains the product after registration.
- The new account is authenticated after account creation.
- The user can reach the checkout page after registering.

### 2. Fresh user checkout shows delivery, billing, and order review details

**Goal:** Verify checkout displays the newly registered user details and the correct order summary.

**Steps**
1. Create a fresh user through the checkout entry flow.
2. Reach the authenticated checkout page.
3. Verify `Address Details` is visible.
4. Verify both delivery and billing sections show the registered address.
5. Verify the name, street, city/state/zipcode, country, and mobile number match the registration data.
6. Verify `Review Your Order` is visible.
7. Verify the selected product appears in the order table.
8. Verify the product price, quantity, line total, and total amount are correct.

**Expected results**
- Delivery and billing addresses match the newly created account.
- The order review matches the cart contents.
- The total amount is consistent with the product line items.

### 3. Fresh user can place an order with an order comment

**Goal:** Verify a newly registered user can complete payment and place an order successfully.

**Steps**
1. Create a fresh user and reach the checkout page.
2. Enter an order comment in the message box.
3. Click `Place Order`.
4. Verify the payment page opens.
5. Fill the payment form with dummy card data.
6. Submit `Pay and Confirm Order`.
7. Verify the order confirmation page opens.
8. Verify `Order Placed!` is visible.
9. Verify the confirmation message `Congratulations! Your order has been confirmed!` is visible.

**Expected results**
- The payment page accepts the dummy card data.
- The order is completed successfully.
- The order confirmation page is displayed.

### 4. Fresh user can download the invoice after placing an order

**Goal:** Verify invoice download is available immediately after a successful order.

**Steps**
1. Complete a successful order as a fresh user.
2. On the order confirmation page, click `Download Invoice`.
3. Verify the file download starts.
4. Verify the downloaded file is not empty.
5. Verify the invoice content references the created user and purchase total.

**Expected results**
- Invoice download is available on the order confirmation page.
- The downloaded file contains meaningful order text.
- The invoice content matches the placed order at a basic level.

### 5. Fresh user can continue after order completion and delete the account

**Goal:** Verify post-order navigation works and the test user can be cleaned up.

**Steps**
1. Complete a successful order as a fresh user.
2. Click `Continue` on the order confirmation page.
3. Verify the user returns to the home page still authenticated.
4. Click `Delete Account`.
5. Verify `Account Deleted!` is visible.
6. Verify the account deletion success message is shown.
7. Click `Continue`.
8. Verify the user returns to the home page logged out.

**Expected results**
- Continue returns the user to the home page.
- The created account can be deleted successfully.
- Cleanup leaves no authenticated session for the deleted user.

## Notes from live exploration

- The cart page exposes `Proceed To Checkout` as an anchor with CSS class `btn btn-default check_out`; text-only targeting may miss the actual clickable element.
- Anonymous users are redirected into the signup/login flow before they can continue checkout.
- After account creation, the site returns the user to the home page, and the cart item remains available when navigating back to Cart.
- The checkout page includes delivery address, billing address, order review, a comment box, and a `Place Order` link to `/payment`.
- Successful payment leads to an order confirmation page with `Order Placed!`, `Download Invoice`, and `Continue`.
- Invoice download currently produces a text file similar to: `Hi Checkout User, Your total purchase amount is 500. Thank you`.

## Recommended implementation notes

- Keep scenarios atomic even if setup overlaps.
- Use page objects for Home, Products, Cart, Signup/Login, Signup, Checkout, Payment, Order Confirmation, and Account Deleted pages.
- Centralize fresh-user generation in a helper or fixture.
- Add cleanup in `finally`-style logic when possible so failed tests do not leave accounts behind.
