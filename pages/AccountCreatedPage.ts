import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountCreatedPage extends BasePage {
  readonly accountCreatedHeader: Locator;
  readonly continueButton: Locator;
  readonly logoutLink: Locator;
  readonly signupLoginLink: Locator;

  constructor(page: Page) {
    super(page);
    this.accountCreatedHeader = page.getByRole('heading', { name: /account created!/i });
    this.continueButton = page.getByRole('link', { name: /continue/i });
    this.logoutLink = page.locator('a[href="/logout"]');
    this.signupLoginLink = page.getByRole('link', { name: /signup \/ login/i });
  }

  async verifyAccountCreated(): Promise<void> {
    await expect(this.accountCreatedHeader).toBeVisible();
  }

  async verifySuccessMessage(): Promise<void> {
    await expect(this.page.getByText(/congratulations! your new account has been successfully created!/i)).toBeVisible();
  }

  async continue(): Promise<void> {
    await expect(this.continueButton).toBeVisible();
    await this.continueButton.click();
  }
}
