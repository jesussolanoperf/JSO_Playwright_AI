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

  test('Search returns matching products for a valid keyword', async ({ page, productsPage }) => {
    // 1. Start from a blank browser state and navigate to the home page, then open the Products page.
    await productsPage.open();
    await productsPage.verifyLoaded();
    await productsPage.verifySearchControlsVisible();
    await productsPage.prepareForVisualSnapshot();
    await expect(page).toHaveScreenshot('products-page.png');

    const productsPageAccessibilityScan = await analyzeAccessibility(page, { timeoutMs: 5000 });
    test.info().annotations.push({
      type: 'accessibility',
      description: productsPageAccessibilityScan
        ? `Products page violations found: ${productsPageAccessibilityScan.violations.length}`
        : 'Products page accessibility scan skipped after timeout'
    });

    // 2. Enter a valid product keyword such as "Blue Top" in the product search field and submit the search.
    await productsPage.searchForProduct('Blue Top');
    await productsPage.verifySearchedProductsHeadingVisible();
    await productsPage.prepareForVisualSnapshot();
    await expect(page).toHaveScreenshot('products-search-blue-top.png');

    const searchedProductsAccessibilityScan = await analyzeAccessibility(page, { timeoutMs: 5000 });
    test.info().annotations.push({
      type: 'accessibility',
      description: searchedProductsAccessibilityScan
        ? `Searched products violations found: ${searchedProductsAccessibilityScan.violations.length}`
        : 'Searched products accessibility scan skipped after timeout'
    });

    // 3. Review the visible product cards in the results area.
    await productsPage.verifySearchResultsContainProduct('Blue Top');
    const visibleProductNames = await productsPage.getVisibleProductNames();
    expect(visibleProductNames.length).toBeGreaterThan(0);
    expect(visibleProductNames).toContain('Blue Top');
    expect(visibleProductNames.every((productName) => productName.toLowerCase().includes('blue top'))).toBeTruthy();
  });
});