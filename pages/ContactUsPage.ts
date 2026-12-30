import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export class ContactUsPage extends BasePage {
  readonly contactUsLink: Locator;
  readonly getInTouchHeading: Locator;
  readonly contactForm: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly fileUploadInput: Locator;
  readonly submitButton: Locator;
  readonly successAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.contactUsLink = page.locator('a[href="/contact_us"]').first();
    this.getInTouchHeading = page.getByRole('heading', { name: /get in touch/i });
    this.contactForm = page.locator('form[action="/contact_us"]');
    this.nameInput = this.contactForm.locator('input[data-qa="name"]');
    this.emailInput = this.contactForm.locator('input[data-qa="email"]');
    this.subjectInput = this.contactForm.locator('input[data-qa="subject"]');
    this.messageInput = this.contactForm.locator('textarea[data-qa="message"]');
    this.fileUploadInput = this.contactForm.locator('input[type="file"]');
    this.submitButton = this.contactForm.locator('input[data-qa="submit-button"]');
    this.successAlert = page.locator('.status.alert.alert-success');
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.contactUsLink.click();
    await this.verifyLoaded();
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/contact_us/i);
    await expect(this.getInTouchHeading).toBeVisible();
    await expect(this.contactForm).toBeVisible();
  }

  async verifyFormControlsVisible(): Promise<void> {
    await expect(this.nameInput).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.subjectInput).toBeVisible();
    await expect(this.messageInput).toBeVisible();
    await expect(this.fileUploadInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async prepareForVisualSnapshot(): Promise<void> {
    await this.page.locator('iframe, ins.adsbygoogle').evaluateAll((elements) => {
      for (const element of elements) {
        (element as HTMLElement).style.visibility = 'hidden';
      }
    });
  }

  async fillContactForm(data: ContactFormData): Promise<void> {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.subjectInput.fill(data.subject);
    await this.messageInput.fill(data.message);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async verifyRequiredFieldValidationTriggered(field: 'name' | 'email' | 'subject' | 'message'): Promise<void> {
    const targetField = this.getField(field);
    await expect(targetField).toBeFocused();
    const validationMessage = await targetField.evaluate((element) => (element as HTMLInputElement | HTMLTextAreaElement).validationMessage);
    expect(validationMessage).not.toBe('');
  }

  async verifyInvalidEmailValidationTriggered(): Promise<void> {
    await expect(this.emailInput).toBeFocused();
    const validityState = await this.emailInput.evaluate((element) => {
      const input = element as HTMLInputElement;
      return {
        validationMessage: input.validationMessage,
        valid: input.validity.valid,
        typeMismatch: input.validity.typeMismatch
      };
    });

    expect(validityState.validationMessage).not.toBe('');
    expect(validityState.valid).toBeFalsy();
    expect(validityState.typeMismatch).toBeTruthy();
  }

  async verifyNoSuccessConfirmation(): Promise<void> {
    await expect(this.successAlert).not.toBeVisible();
    await expect(this.successAlert).toHaveText('');
    await expect(this.page.getByText(/success! your details have been submitted successfully/i)).toHaveCount(0);
    await expect(this.page).toHaveURL(/\/contact_us/i);
  }

  private getField(field: 'name' | 'email' | 'subject' | 'message'): Locator {
    switch (field) {
      case 'name':
        return this.nameInput;
      case 'email':
        return this.emailInput;
      case 'subject':
        return this.subjectInput;
      case 'message':
        return this.messageInput;
    }
  }
}
