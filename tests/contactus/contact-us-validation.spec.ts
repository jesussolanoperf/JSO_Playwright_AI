// spec: testplans/contactus.md
// seed: tests/seed.spec.ts

import { test, expect } from '@fixtures/testFixtures';
import type { RegistrationUser } from '@utils/testUserFactory';
import { createRegistrationUser } from '@utils/testUserFactory';

test.describe('Contact Us Form Validation', () => {
  const shouldCaptureVisuals = () => test.info().project.name === 'chromium-qa';

  let contactUser: RegistrationUser;

  test.beforeEach(async ({ contactUsPage }) => {
    contactUser = createRegistrationUser();
    await contactUsPage.open();
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
    await page.context().clearPermissions();
    await page.goto('/');
  });

  test('contact-us-requires-all-mandatory-fields', async ({ page, contactUsPage }) => {
    // 1. Start from a fresh browser session, navigate to https://automationexercise.com/, and open the Contact Us page.
    await contactUsPage.verifyLoaded();
    await contactUsPage.verifyFormControlsVisible();
    await contactUsPage.prepareForVisualSnapshot();

    if (shouldCaptureVisuals()) {
      await expect(page).toHaveScreenshot('contact-us-empty-form.png', { fullPage: true });
    }

    // 2. Leave all form fields empty and submit the form.
    await contactUsPage.submit();
    await contactUsPage.verifyRequiredFieldValidationTriggered('email');
    await contactUsPage.verifyNoSuccessConfirmation();

    if (shouldCaptureVisuals()) {
      await expect(page).toHaveScreenshot('contact-us-empty-form-validation.png', { fullPage: true });
    }
  });

  test('contact-us-validates-email-format', async ({ page, contactUsPage }) => {
    // 1. Start from a fresh browser session, navigate to the Contact Us page, and prepare a new unique user identity for the test.
    await contactUsPage.verifyLoaded();
    await expect(contactUser.email).toMatch(/pw-user-\d+@pw\d+\.testautomation\.local/);

    // 2. Enter the new user's name, an invalid email format, a subject, and a message, then submit the form.
    await contactUsPage.fillContactForm({
      name: contactUser.name,
      email: 'invalid-email-format',
      subject: 'Contact form invalid email validation',
      message: 'This message verifies invalid email validation on the contact us form.'
    });
    await contactUsPage.prepareForVisualSnapshot();

    if (shouldCaptureVisuals()) {
      await expect(page).toHaveScreenshot('contact-us-invalid-email-filled.png', { fullPage: true });
    }

    await contactUsPage.submit();
    await contactUsPage.verifyInvalidEmailValidationTriggered();
    await contactUsPage.verifyNoSuccessConfirmation();

    if (shouldCaptureVisuals()) {
      await expect(page).toHaveScreenshot('contact-us-invalid-email-validation.png', { fullPage: true });
    }
  });
});
