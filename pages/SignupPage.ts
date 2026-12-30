import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { RegistrationUser } from '@utils/testUserFactory';

export class SignupPage extends BasePage {
  readonly accountInfoHeader: Locator;
  readonly titleMrRadio: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly daysSelect: Locator;
  readonly monthsSelect: Locator;
  readonly yearsSelect: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly addressInput: Locator;
  readonly countrySelect: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;
  readonly loginErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.accountInfoHeader = page.getByRole('heading', { name: /enter account information/i });
    this.titleMrRadio = page.locator('#id_gender1');
    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.daysSelect = page.locator('#days');
    this.monthsSelect = page.locator('#months');
    this.yearsSelect = page.locator('#years');
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.companyInput = page.locator('#company');
    this.addressInput = page.locator('#address1');
    this.countrySelect = page.locator('#country');
    this.stateInput = page.locator('#state');
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileNumberInput = page.locator('#mobile_number');
    this.createAccountButton = page.getByRole('button', { name: /create account/i });
    this.loginErrorMessage = page.getByText(/your email or password is incorrect!/i);
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/signup/i);
    await expect(this.accountInfoHeader).toBeVisible();
    await expect(this.emailInput).toBeDisabled();
  }

  async completeRegistration(user: RegistrationUser): Promise<void> {
    await this.verifyLoaded();
    await this.titleMrRadio.check();
    await this.passwordInput.fill(user.password);
    await this.daysSelect.selectOption(user.birthDay);
    await this.monthsSelect.selectOption(user.birthMonth);
    await this.yearsSelect.selectOption(user.birthYear);
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.addressInput.fill(user.address);
    await this.countrySelect.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileNumberInput.fill(user.mobileNumber);
    await this.createAccountButton.click();
    await this.verifyRegistrationSubmitted();
  }

  async verifyRegistrationSubmitted(): Promise<void> {
    await expect(this.page).toHaveURL(/\/account_created/i);
  }
}
