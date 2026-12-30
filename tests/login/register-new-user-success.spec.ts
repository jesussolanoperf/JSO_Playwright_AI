// spec: testplans/login_2.md
// seed: tests/seed.spec.ts

import { test, expect } from '@fixtures/testFixtures';
import { expectNoAccessibilityViolations } from '@utils/axeHelper';
import type { RegistrationUser } from '@utils/testUserFactory';
import { createRegistrationUser } from '@utils/testUserFactory';

test.describe('Authentication - Fresh User Registration', () => {
  test.describe.configure({ timeout: 45_000 });

  const shouldCaptureVisuals = () => test.info().project.name === 'chromium-qa';

  let registrationUser: RegistrationUser;

  test.beforeEach(async ({ homePage, loginPage }) => {
    registrationUser = createRegistrationUser();
    await homePage.open();
    await homePage.goToLogin();
    await loginPage.verifyLoaded();
  });

  test.afterEach(async ({ page, homePage, accountDeletedPage }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      return;
    }

    const hasDeleteAccountLink = await homePage.deleteAccountLink.isVisible().catch(() => false);
    if (!hasDeleteAccountLink) {
      return;
    }

    await homePage.deleteAccount();
    await accountDeletedPage.verifyAccountDeleted();
    await accountDeletedPage.continue();
    await page.waitForURL(/\/$/);
  });

  test('Register a brand-new user successfully and verify authenticated state', async ({
    page,
    loginPage,
    signupPage,
    accountCreatedPage,
    homePage
  }) => {
    await test.step('Arrange: start registration from the login page', async () => {
      await loginPage.signup(registrationUser.name, registrationUser.email);
      await signupPage.verifyLoaded();
      await expectNoAccessibilityViolations(page, { timeoutMs: 5000 });

      if (shouldCaptureVisuals()) {
        await expect(page).toHaveScreenshot('login-registration-account-information-page.png', { fullPage: true });
      }
    });

    await test.step('Act: complete registration and land on the account created page', async () => {
      await signupPage.completeRegistration(registrationUser);
      await accountCreatedPage.verifyAccountCreated();
      await accountCreatedPage.verifySuccessMessage();
      await expectNoAccessibilityViolations(page, { timeoutMs: 5000 });

      if (shouldCaptureVisuals()) {
        await expect(page).toHaveScreenshot('login-registration-account-created-page.png', { fullPage: true });
      }
    });

    await test.step('Assert: continue to the authenticated home page', async () => {
      await accountCreatedPage.continue();
      await expect(page).toHaveURL(/\/$/);
      await homePage.verifyLoaded();
      await homePage.verifyAuthenticatedNavigation();
      await homePage.verifyLoggedInAs(registrationUser.name);
      await expectNoAccessibilityViolations(page, { timeoutMs: 5000 });

      if (shouldCaptureVisuals()) {
        await expect(page).toHaveScreenshot('login-registration-authenticated-home-page.png', { fullPage: true });
      }
    });
  });
});
