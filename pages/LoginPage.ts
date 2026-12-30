import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly loginForm: Locator;
  readonly signupForm: Locator;
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginHeader: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly signupHeader: Locator;
  readonly loginErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.loginForm = page.locator('div.login-form');
    this.signupForm = page.locator('div.signup-form');
    this.loginEmailInput = this.loginForm.locator('input[data-qa="login-email"]');
    this.loginPasswordInput = this.loginForm.locator('input[data-qa="login-password"]');
    this.loginButton = this.loginForm.locator('button[data-qa="login-button"]');
    this.loginHeader = this.loginForm.getByRole('heading', { name: /login to your account/i });
    this.signupNameInput = this.signupForm.locator('input[data-qa="signup-name"]');
    this.signupEmailInput = this.signupForm.locator('input[data-qa="signup-email"]');
    this.signupButton = this.signupForm.locator('button[data-qa="signup-button"]');
    this.signupHeader = this.signupForm.getByRole('heading', { name: /new user signup!/i });
    this.loginErrorMessage = this.loginForm.getByText(/your email or password is incorrect!/i);
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/i);
    await expect(this.loginHeader).toBeVisible();
    await expect(this.signupHeader).toBeVisible();
  }

  async login(email: string, password: string): Promise<void> {
    await this.verifyLoaded();
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginFailed(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/i);
    await expect(this.loginErrorMessage).toBeVisible();
  }

  async signup(name: string, email: string): Promise<void> {
    await this.verifyLoaded();
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
    await expect(this.page).toHaveURL(/\/signup/i);
  }
}

