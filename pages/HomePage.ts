import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly signupLoginLink: Locator;
  readonly cartLink: Locator;
  readonly loggedInAsLabel: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;

  constructor(page: Page) {
    super(page);
    this.signupLoginLink = page.getByRole('link', { name: /signup \/ login/i });
    this.cartLink = page.locator('a[href="/view_cart"]').filter({ hasText: /cart/i }).first();
    this.loggedInAsLabel = page.locator('li:has(i.fa-user)');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
  }

  async open(): Promise<void> {
    await this.goto('/');
    await expect(this.page).toHaveTitle(/Automation Exercise/i);
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(/Automation Exercise/i);
    await expect(this.page.locator('body')).toBeVisible();
  }

  async goToLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }

  async goToCart(): Promise<void> {
    await expect(this.addedModalOrOverlay()).toHaveCount(0);
    await expect(this.cartLink).toBeVisible();
    await this.cartLink.click();
  }

  private addedModalOrOverlay(): Locator {
    return this.page.locator('#cartModal.in, #cartModal.show, .modal-backdrop');
  }

  async verifyLoggedInAs(name: string): Promise<void> {
    await expect(this.loggedInAsLabel).toContainText(name);
  }

  async verifyAuthenticatedNavigation(): Promise<void> {
    await expect(this.logoutLink).toBeVisible();
    await expect(this.deleteAccountLink).toBeVisible();
  }

  async verifyUnauthenticatedNavigation(): Promise<void> {
    await expect(this.logoutLink).toHaveCount(0);
    await expect(this.deleteAccountLink).toHaveCount(0);
    await expect(this.signupLoginLink).toBeVisible();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  async deleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
  }
}
