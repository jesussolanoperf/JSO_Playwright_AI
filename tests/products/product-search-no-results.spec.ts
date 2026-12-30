// spec: testplans/products.md
// seed: tests/seed.spec.ts

import { test, expect } from '@fixtures/testFixtures';
import { analyzeAccessibility } from '@utils/axeHelper';

test.describe('Products and Cart', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test.afterEach(async () => {
    // No cleanup required for anonymous product search scenarios.
  });

  test('Search with a non-matching keyword shows no product cards', async ({ page, productsPage }) => {
    // 1. Start from a blank browser state and open the Products page.
    await productsPage.open();
    await productsPage.verifyLoaded();
    await productsPage.verifySearchControlsVisible();

    // 2. Enter a unique non-matching keyword such as "no-such-product-12345" and submit the search.
    await productsPage.searchForProduct('no-such-product-12345');
    await productsPage.verifySearchedProductsHeadingVisible();
    await productsPage.prepareForVisualSnapshot();
    await expect(page).toHaveScreenshot('products-search-no-results.png');

    const noResultsAccessibilityScan = await analyzeAccessibility(page, { timeoutMs: 5000 });
    test.info().annotations.push({
      type: 'accessibility',
      description: noResultsAccessibilityScan
        ? `No-results search violations found: ${noResultsAccessibilityScan.violations.length}`
        : 'No-results search accessibility scan skipped after timeout'
    });

    // 3. Inspect the results grid after the search completes.
    await expect(productsPage.productCards).toHaveCount(0);
    await expect(productsPage.productNames).toHaveCount(0);
  });
});