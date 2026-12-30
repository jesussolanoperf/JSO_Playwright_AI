import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountDeletedPage extends BasePage {
  readonly accountDeletedHeader: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.accountDeletedHeader = page.getByRole('heading', { name: /account deleted!/i });
    this.continueButton = page.getByRole('link', { name: /continue/i });
  }

  async verifyAccountDeleted(): Promise<void> {
    if (this.page.url().includes('google_vignette')) {
      await this.page.goto('/delete_account');
    }
    await expect(this.accountDeletedHeader).toBeVisible();
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }
}
