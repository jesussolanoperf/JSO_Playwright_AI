// spec: testplans/login_2.md
// seed: tests/seed.spec.ts

import { test, expect } from '@fixtures/testFixtures';
import { expectNoAccessibilityViolations } from '@utils/axeHelper';
import type { RegistrationUser } from '@utils/testUserFactory';
import { createRegistrationUser } from '@utils/testUserFactory';

test.describe('Authentication - Fresh User Logout', () => {
  const shouldCaptureVisuals = () => test.info().project.name === 'chromium-qa';

  let registrationUser: RegistrationUser;

  test.beforeEach(async ({ homePage, loginPage, signupPage, accountCreatedPage }) => {
    registrationUser = createRegistrationUser();
    await homePage.open();
    await homePage.goToLogin();
    await loginPage.verifyLoaded();
    await loginPage.signup(registrationUser.name, registrationUser.email);
    await signupPage.verifyLoaded();
    await signupPage.completeRegistration(registrationUser);
    await accountCreatedPage.verifyAccountCreated();
    await accountCreatedPage.continue();
    await homePage.verifyLoaded();
    await homePage.verifyAuthenticatedNavigation();
    await homePage.verifyLoggedInAs(registrationUser.name);
  });

  test.afterEach(async ({ page, homePage, accountDeletedPage, loginPage }) => {
    const onLoginPage = /\/login/i.test(page.url());

    if (onLoginPage) {
      await loginPage.login(registrationUser.email, registrationUser.password);
      await homePage.verifyLoaded();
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

  test('Log out immediately after successful registration', async ({ page, homePage, loginPage }) => {
    await test.step('Arrange: verify the authenticated home page is accessible', async () => {
      await expectNoAccessibilityViolations(page, { timeoutMs: 5000 });

      if (shouldCaptureVisuals()) {
        await expect(page).toHaveScreenshot('login-logout-authenticated-home-page.png', { fullPage: true });
      }
    });

    await test.step('Act and assert: log out and verify the login page is accessible', async () => {
      await homePage.logout();
      await loginPage.verifyLoaded();
      await expect(loginPage.loginForm).toBeVisible();
      await homePage.verifyUnauthenticatedNavigation();
      await expectNoAccessibilityViolations(page, { timeoutMs: 5000 });

      if (shouldCaptureVisuals()) {
        await expect(page).toHaveScreenshot('login-logout-login-page.png', { fullPage: true });
      }
    });
  });
});
