# Order Placement Validation Test Plan

## Overview

Order placement validation coverage for https://automationexercise.com focused on fresh new users. Each scenario should create its own unique account, validate checkout and payment behavior independently, and delete the created account when cleanup is reachable.

## Assumptions

- Tests start from a clean anonymous browser context.
- Every test generates a unique email address for registration.
- Products are added through the storefront UI before checkout.
- Payment uses dummy non-sensitive card data accepted by the site.
- Tests should clean up with the `Delete Account` flow whenever the scenario reaches an authenticated post-order state.

## Shared fresh-user data guidance

- Generate a unique user per test.
- Recommended registration data:
  - Name: `Order Validation User`
  - Password: `Password123!`
  - First name: `Order`
  - Last name: `Validation`
  - Company: `QA Labs`
  - Address: `123 Test Street`
  - State: `Texas`
  - City: `Austin`
  - Zipcode: `73301`
  - Country: `United States`
  - Mobile: `5551234567`
- Recommended payment data:
  - Name on card: `Order Validation User`
  - Card number: `4111111111111111`
  - CVC: `123`
  - Expiration month: `12`
  - Expiration year: `2030`

## Suites and scenarios

### 1. Guest registration during checkout

**Goal:** Validate that a guest can begin checkout, register a fresh account, and resume the order flow without losing the cart.

**Steps**
1. Open the home page.
2. Add the first featured product to the cart.
3. Open `View Cart` from the add-to-cart confirmation.
4. Verify the cart shows the selected product, price, quantity, and total.
5. Click `Proceed To Checkout`.
6. Verify the guest is redirected to `Signup / Login`.
7. Register a brand-new user with a unique email address.
8. Complete the account information form and create the account.
9. Verify `Account Created!` is visible.
10. Continue to the home page.
11. Verify `Logged in as <new user>` is visible.
12. Return to the cart.
13. Click `Proceed To Checkout` again.
14. Verify the checkout page opens successfully.

**Expected results**
- The cart item remains available after registration.
- The new account is authenticated after account creation.
- The user can resume checkout after registering.

### 2. Checkout address and order summary validation

**Goal:** Validate that checkout shows the newly registered user details and the correct order summary before payment.

**Steps**
1. Create a fresh user through the checkout entry flow.
2. Reach the authenticated checkout page.
3. Verify `Address Details` is visible.
4. Verify both delivery and billing sections are shown.
5. Verify the registered name, company, street, city/state/zipcode, country, and mobile number appear in both address sections.
6. Verify `Review Your Order` is visible.
7. Verify the selected product appears in the order table.
8. Verify the product price, quantity, line total, and total amount are correct.

**Expected results**
- Delivery and billing addresses match the registration data.
- The order review matches the cart contents.
- The total amount is consistent with the product line item.

### 3. Order comment and payment form validation

**Goal:** Validate that a fresh user can move from checkout to payment and submit valid payment details.

**Steps**
1. Create a fresh user and reach the checkout page.
2. Enter an order comment in the message box.
3. Click `Place Order`.
4. Verify the payment page opens.
5. Verify the payment form shows fields for `Name on Card`, `Card Number`, `CVC`, `MM`, and `YYYY`.
6. Fill the payment form with dummy card data.
7. Move focus away from the final year field.
8. Click `Pay and Confirm Order`.

**Expected results**
- The payment page is reachable from checkout.
- All expected payment fields are available.
- Valid dummy payment data can be submitted successfully.

### 4. Successful order confirmation validation

**Goal:** Validate that a fresh user can place an order and see the expected confirmation details.

**Steps**
1. Complete a successful order as a fresh user.
2. Verify the order confirmation page opens.
3. Verify `Order Placed!` is visible.
4. Verify `Congratulations! Your order has been confirmed!` is visible.
5. Verify `Download Invoice` is available.
6. Verify `Continue` is available.

**Expected results**
- The order completes successfully.
- The confirmation page shows the expected success messaging.
- Post-order actions are available.

### 5. Invoice availability after order placement

**Goal:** Validate that invoice download is available immediately after a successful order.

**Steps**
1. Complete a successful order as a fresh user.
2. Click `Download Invoice` on the confirmation page.
3. Verify the file download starts.
4. Verify the downloaded file is not empty.
5. Verify the invoice content includes the created user name and purchase amount.

**Expected results**
- Invoice download is available on the confirmation page.
- The downloaded file contains meaningful order text.
- The invoice content matches the placed order at a basic level.

### 6. Post-order cleanup for fresh users

**Goal:** Validate that the created user can be deleted after order completion so tests remain isolated.

**Steps**
1. Complete a successful order as a fresh user.
2. Click `Delete Account`.
3. Verify `Account Deleted!` is visible.
4. Verify the account deletion success message is shown.
5. Click `Continue`.
6. Verify the user returns to the home page logged out.

**Expected results**
- The created account can be deleted successfully.
- Cleanup removes the authenticated session.
- The next test can start with a fresh user.

## Notes from live exploration

- The site redirects anonymous users to `Signup / Login` when they try to continue checkout.
- After account creation, the user returns to the home page and the cart item remains available.
- The checkout page includes `Address Details`, `Review Your Order`, a comment textbox, and a `Place Order` link.
- The payment page accepts dummy card data, but submission was only reliable after moving focus away from the final `YYYY` field before clicking `Pay and Confirm Order`.
- Successful payment leads to an order confirmation page with `Order Placed!`, `Download Invoice`, and `Continue`.
- The authenticated header exposes `Delete Account`, which leads to `Account Deleted!` and supports cleanup for fresh-user scenarios.

## Recommended implementation notes

- Keep scenarios atomic and independent.
- Use page objects for Home, Cart, Signup/Login, Signup, Checkout, Payment, Order Confirmation, and Account Deleted pages.
- Centralize unique user generation in a helper or fixture.
- Add cleanup in `finally`-style logic when possible so failed tests do not leave accounts behind.
