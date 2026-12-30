# Product Search, Add/Remove Products from Cart Test Plan

## Application Overview

Practical, atomic Playwright test scenarios for Automation Exercise product discovery and cart management. The plan focuses on product search, adding products from listing and product details pages, cart verification, and item removal. Scenarios assume a blank browser state and align with the repository guidance to keep tests thin, use page objects, and use fresh new users only when authentication or persisted account/cart state matters.

## Test Scenarios

### 1. Products and Cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. Search returns matching products for a valid keyword

**File:** `tests/products/product-search-displays-matching-results.spec.ts`

**Steps:**
  1. Start from a blank browser state and navigate to the home page, then open the Products page.
    - expect: The Products page loads successfully.
    - expect: The search input and search submit button are visible.
  2. Enter a valid product keyword such as "Blue Top" in the product search field and submit the search.
    - expect: The page updates to a searched results state.
    - expect: A heading such as "Searched Products" is visible.
  3. Review the visible product cards in the results area.
    - expect: At least one result is shown.
    - expect: Each visible result matches the search intent, including the known product "Blue Top".

#### 1.2. Search with a non-matching keyword shows no product cards

**File:** `tests/products/product-search-no-results.spec.ts`

**Steps:**
  1. Start from a blank browser state and open the Products page.
    - expect: The Products page is displayed with the search controls available.
  2. Enter a unique non-matching keyword such as "no-such-product-12345" and submit the search.
    - expect: The searched results state is displayed.
  3. Inspect the results grid after the search completes.
    - expect: No product cards are displayed in the results area.
    - expect: No unrelated products remain visible in the searched results section.

#### 1.3. Search with an empty keyword preserves stable page behavior

**File:** `tests/products/product-search-empty-keyword.spec.ts`

**Steps:**
  1. Start from a blank browser state and open the Products page.
    - expect: The Products page loads normally.
  2. Leave the search field empty and activate the search action.
    - expect: The application remains stable without crashes or broken navigation.
    - expect: The page either keeps the full product list or shows an empty searched state consistently.
  3. Verify the resulting page state and URL.
    - expect: The URL and visible content reflect a handled empty-search case.
    - expect: No blocking error dialog is shown.

#### 1.4. Add a single product to cart from the product listing

**File:** `tests/products/add-single-product-from-listing-to-cart.spec.ts`

**Steps:**
  1. Start from a blank browser state and open the Products page.
    - expect: The product listing is visible.
  2. Hover the first product card if needed and click its Add to cart action.
    - expect: A confirmation modal appears.
    - expect: The modal confirms the product was added to the cart.
  3. From the confirmation modal, choose View Cart.
    - expect: The cart page opens successfully.
    - expect: The cart contains exactly one row for the selected product.
    - expect: The product name, unit price, quantity of 1, and line total are visible.

#### 1.5. Add two different products from the listing and verify both in cart

**File:** `tests/products/add-two-products-from-listing-to-cart.spec.ts`

**Steps:**
  1. Start from a blank browser state and open the Products page.
    - expect: The product listing is visible.
  2. Add the first product from the listing to the cart and choose Continue Shopping in the confirmation modal.
    - expect: The first add action succeeds and the modal can be dismissed.
  3. Add a second, different product from the listing and choose View Cart from the confirmation modal.
    - expect: The cart page opens successfully.
  4. Review the cart table.
    - expect: Two distinct cart rows are displayed.
    - expect: Each row shows the expected product name, unit price, quantity, and line total.
    - expect: The cart does not merge different products into one row.

#### 1.6. Add a product to cart directly from searched results

**File:** `tests/products/add-product-from-search-results-to-cart.spec.ts`

**Steps:**
  1. Start from a blank browser state, open the Products page, search for a known product such as "Blue Top", and wait for searched results to appear.
    - expect: The searched results section is visible with the matching product.
  2. Add the matching product to the cart from the searched results area.
    - expect: A confirmation modal appears and confirms the add action.
  3. Open the cart from the modal.
    - expect: The cart contains the searched product.
    - expect: The product shown in cart matches the product selected from search results.

#### 1.7. Add a product from product details with a custom quantity

**File:** `tests/products/add-product-from-details-with-custom-quantity.spec.ts`

**Steps:**
  1. Start from a blank browser state and open a product details page from the Products listing.
    - expect: The product details page loads successfully.
    - expect: The product name, category, availability, condition, brand, quantity input, and Add to cart button are visible.
  2. Replace the default quantity with a custom value such as 3 and click Add to cart.
    - expect: A confirmation modal appears and confirms the product was added.
  3. Open the cart from the confirmation modal and inspect the matching cart row.
    - expect: The selected product is present in the cart.
    - expect: The quantity shown in cart matches the custom quantity entered.
    - expect: The line total reflects the unit price multiplied by the selected quantity.

#### 1.8. Remove a single product from cart and verify empty-cart state

**File:** `tests/products/remove-single-product-from-cart.spec.ts`

**Steps:**
  1. Start from a blank browser state, add one product to the cart, and open the cart page.
    - expect: The cart contains one product row before removal.
  2. Click the remove/delete control for the cart row.
    - expect: The product row is removed from the cart table.
  3. Inspect the cart page after removal completes.
    - expect: The cart shows an empty-cart message.
    - expect: No product rows remain visible.
    - expect: The page remains usable for continuing shopping.

#### 1.9. Remove one item from a multi-product cart without affecting the other item

**File:** `tests/products/remove-one-of-multiple-products-from-cart.spec.ts`

**Steps:**
  1. Start from a blank browser state, add two different products to the cart, and open the cart page.
    - expect: Two cart rows are visible before removal.
  2. Remove only one of the cart rows.
    - expect: Exactly one row is removed.
    - expect: The other product remains in the cart.
  3. Verify the remaining cart contents.
    - expect: The remaining row still shows the correct product name, quantity, and total.
    - expect: The cart does not become empty after removing only one of two items.

#### 1.10. Cart contents remain available after login with a freshly created user

**File:** `tests/products/cart-persists-after-login-with-fresh-user.spec.ts`

**Steps:**
  1. Start from a blank browser state, add one product to the cart as a guest, and note the selected product.
    - expect: The guest cart contains the selected product.
  2. Navigate to Signup / Login and create a brand-new user using the project user factory or equivalent unique test data utility.
    - expect: Account creation completes successfully for the fresh user.
    - expect: The user is shown as logged in.
  3. Open the cart page after login.
    - expect: The previously added product is still present in the cart after authentication.
    - expect: The product details in cart remain correct.
  4. Optionally delete the created account as cleanup if the implemented flow supports it.
    - expect: Cleanup completes without affecting the test assertion outcome.

#### 1.11. Header Cart navigation opens the current cart after adding a product

**File:** `tests/products/cart-access-from-header-after-add.spec.ts`

**Steps:**
  1. Start from a blank browser state and add one product to the cart from the Products page.
    - expect: The add-to-cart confirmation is shown.
  2. Dismiss the modal with Continue Shopping instead of opening the cart from the modal.
    - expect: The user returns to the Products page.
  3. Use the header Cart navigation link to open the cart.
    - expect: The cart page opens successfully.
    - expect: The recently added product is present in the cart.
