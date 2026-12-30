import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly allProductsHeader: Locator;
  readonly searchedProductsHeader: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly firstProductCard: Locator;
  readonly firstProductName: Locator;
  readonly firstProductPrice: Locator;
  readonly firstAddToCartButton: Locator;
  readonly addedModal: Locator;
  readonly addedModalMessage: Locator;
  readonly viewCartLink: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.allProductsHeader = page.getByRole('heading', { name: /all products/i });
    this.searchedProductsHeader = page.getByRole('heading', { name: /searched products/i });
    this.searchInput = page.getByRole('textbox', { name: /search product/i });
    this.searchButton = page.locator('#submit_search');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.productNames = page.locator('.features_items .productinfo p');
    this.firstProductCard = this.productCards.first();
    this.firstProductName = this.firstProductCard.locator('.productinfo p').first();
    this.firstProductPrice = this.firstProductCard.locator('.productinfo h2').first();
    this.firstAddToCartButton = this.firstProductCard.locator('.product-overlay a.add-to-cart, .productinfo a.add-to-cart').first();
    this.addedModal = page.locator('#cartModal');
    this.addedModalMessage = this.addedModal.getByText(/your product has been added to cart\./i);
    this.viewCartLink = this.addedModal.getByRole('link', { name: /view cart/i });
    this.continueShoppingButton = this.addedModal.getByRole('button', { name: /continue shopping/i });
  }

  async open(): Promise<void> {
    await this.goto('/products');
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.allProductsHeader).toBeVisible();
  }

  async verifySearchControlsVisible(): Promise<void> {
    await expect(this.searchInput).toBeVisible();
    await expect(this.searchButton).toBeVisible();
  }

  async prepareForVisualSnapshot(): Promise<void> {
    await this.page.locator('iframe, ins.adsbygoogle').evaluateAll((elements) => {
      for (const element of elements) {
        (element as HTMLElement).style.visibility = 'hidden';
      }
    });
  }

  async searchForProduct(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async verifySearchedProductsHeadingVisible(): Promise<void> {
    await expect(this.searchedProductsHeader).toBeVisible();
  }

  async verifySearchResultsContainProduct(productName: string): Promise<void> {
    await expect(this.productNames.filter({ hasText: productName })).toHaveCount(1);
  }

  async getVisibleProductNames(): Promise<string[]> {
    const names = await this.productNames.allTextContents();
    return names.map((name) => name.trim()).filter(Boolean);
  }

  async getFirstProductSummary(): Promise<{ name: string; price: string }> {
    const name = (await this.firstProductName.textContent())?.trim() ?? '';
    const price = (await this.firstProductPrice.textContent())?.trim() ?? '';

    return { name, price };
  }

  async addFirstProductToCart(): Promise<void> {
    await expect(async () => {
      await this.firstProductCard.hover();
      await this.firstAddToCartButton.click();
      await expect(this.addedModal).toBeVisible();
      await expect(this.addedModalMessage).toBeVisible();
    }).toPass({ timeout: 15000 });
  }

  async openCartFromAddedModal(): Promise<void> {
    await expect(this.addedModal).toBeVisible();
    await this.viewCartLink.click();
    await expect(this.page).toHaveURL(/\/view_cart/i);
  }
}
