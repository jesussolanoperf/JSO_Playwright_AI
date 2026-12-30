import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly breadcrumb: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly registerLoginPrompt: Locator;
  readonly registerLoginLink: Locator;
  readonly cartRows: Locator;
  readonly productNames: Locator;
  readonly productDescriptions: Locator;
  readonly productPrices: Locator;
  readonly productQuantities: Locator;
  readonly productTotals: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.breadcrumb = page.getByText(/shopping cart/i);
    this.proceedToCheckoutButton = page.locator('a.btn.btn-default.check_out');
    this.registerLoginPrompt = page.getByText(/register \/ login account to proceed on checkout\./i);
    this.registerLoginLink = page.getByRole('link', { name: /register \/ login/i });
    this.cartRows = page.locator('#cart_info_table tbody tr').filter({ has: page.locator('.cart_description') });
    this.productNames = page.locator('#cart_info_table tbody tr .cart_description h4 a');
    this.productDescriptions = page.locator('#cart_info_table tbody tr .cart_description p');
    this.productPrices = page.locator('#cart_info_table tbody tr .cart_price p');
    this.productQuantities = page.locator('#cart_info_table tbody tr .cart_quantity button');
    this.productTotals = page.locator('#cart_info_table tbody tr .cart_total p');
    this.emptyCartMessage = page.getByText(/cart is empty/i);
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/view_cart/i);
    await expect(this.breadcrumb).toBeVisible();
  }

  async verifyHasProducts(): Promise<void> {
    await expect(this.cartRows.first()).toBeVisible();
  }

  async verifyProductSummary(productName: string, description: string, price: string, quantity: string, total: string): Promise<void> {
    await expect(this.productNames.first()).toHaveText(productName);
    await expect(this.productDescriptions.first()).toHaveText(description);
    await expect(this.productPrices.first()).toHaveText(price);
    await expect(this.productQuantities.first()).toHaveText(quantity);
    await expect(this.productTotals.first()).toHaveText(total);
  }

  async proceedToCheckout(): Promise<void> {
    await expect(this.proceedToCheckoutButton).toBeVisible();
    await this.proceedToCheckoutButton.click();
  }

  async verifyRegisterLoginPromptVisible(): Promise<void> {
    await expect(this.registerLoginPrompt).toBeVisible();
    await expect(this.registerLoginLink).toBeVisible();
  }

  async goToRegisterLoginFromCheckoutPrompt(): Promise<void> {
    await expect(this.registerLoginLink).toBeVisible();
    await this.registerLoginLink.click();
  }

  async isEmpty(): Promise<boolean> {
    return this.emptyCartMessage.isVisible().catch(() => false);
  }
}
