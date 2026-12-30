import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { RegistrationUser } from '@utils/testUserFactory';

export class CheckoutPage extends BasePage {
  readonly addressDetailsHeading: Locator;
  readonly reviewOrderHeading: Locator;
  readonly deliveryAddressList: Locator;
  readonly billingAddressList: Locator;
  readonly orderRows: Locator;
  readonly orderProductNames: Locator;
  readonly orderDescriptions: Locator;
  readonly orderPrices: Locator;
  readonly orderQuantities: Locator;
  readonly orderTotals: Locator;
  readonly totalAmount: Locator;
  readonly orderCommentInput: Locator;
  readonly placeOrderLink: Locator;

  constructor(page: Page) {
    super(page);
    this.addressDetailsHeading = page.getByRole('heading', { name: /address details/i });
    this.reviewOrderHeading = page.getByRole('heading', { name: /review your order/i });
    this.deliveryAddressList = page.locator('#address_delivery');
    this.billingAddressList = page.locator('#address_invoice');
    this.orderRows = page.locator('#cart_info tbody tr').filter({ has: page.locator('.cart_description') });
    this.orderProductNames = page.locator('#cart_info tbody tr .cart_description h4 a');
    this.orderDescriptions = page.locator('#cart_info tbody tr .cart_description p');
    this.orderPrices = page.locator('#cart_info tbody tr .cart_price p');
    this.orderQuantities = page.locator('#cart_info tbody tr .cart_quantity button');
    this.orderTotals = page.locator('#cart_info tbody tr .cart_total p');
    this.totalAmount = page.locator('#cart_info tbody tr').filter({ has: page.getByRole('heading', { name: /total amount/i }) }).locator('p');
    this.orderCommentInput = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.getByRole('link', { name: /place order/i });
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout/i);
    await expect(this.addressDetailsHeading).toBeVisible();
    await expect(this.reviewOrderHeading).toBeVisible();
  }

  async verifyAddressDetails(user: RegistrationUser): Promise<void> {
    await expect(this.deliveryAddressList).toContainText(`${user.firstName} ${user.lastName}`);
    await expect(this.deliveryAddressList).toContainText(user.company);
    await expect(this.deliveryAddressList).toContainText(user.address);
    await expect(this.deliveryAddressList).toContainText(`${user.city} ${user.state} ${user.zipcode}`);
    await expect(this.deliveryAddressList).toContainText(user.country);
    await expect(this.deliveryAddressList).toContainText(user.mobileNumber);

    await expect(this.billingAddressList).toContainText(`${user.firstName} ${user.lastName}`);
    await expect(this.billingAddressList).toContainText(user.company);
    await expect(this.billingAddressList).toContainText(user.address);
    await expect(this.billingAddressList).toContainText(`${user.city} ${user.state} ${user.zipcode}`);
    await expect(this.billingAddressList).toContainText(user.country);
    await expect(this.billingAddressList).toContainText(user.mobileNumber);
  }

  async verifyOrderSummary(productName: string, description: string, price: string, quantity: string, total: string): Promise<void> {
    await expect(this.orderRows.first()).toBeVisible();
    await expect(this.orderProductNames.first()).toHaveText(productName);
    await expect(this.orderDescriptions.first()).toHaveText(description);
    await expect(this.orderPrices.first()).toHaveText(price);
    await expect(this.orderQuantities.first()).toHaveText(quantity);
    await expect(this.orderTotals.first()).toHaveText(total);
    await expect(this.totalAmount).toHaveText(total);
  }
}
