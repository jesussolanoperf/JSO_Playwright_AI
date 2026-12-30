# User Registration, Login, and Logout Test Plan

## Application Overview

Test plan for Automation Exercise user authentication flows, focused on fresh-user registration, login, logout, and cleanup behavior. The plan is based on direct browser exploration of https://automationexercise.com/. Scenarios are atomic, assume a blank/fresh starting state, and are structured to support page-object-based Playwright automation under pages/. The plan emphasizes generating unique user data per test to avoid state collisions and includes cleanup through account deletion where applicable.

## Test Scenarios

### 1. Authentication - Fresh User Registration, Login, Logout

**Seed:** `tests/seed.spec.ts`

#### 1.1. Register a brand-new user successfully and verify authenticated state

**File:** `tests/auth/register-new-user-success.spec.ts`

**Steps:**
  1. Start from a blank/fresh browser state and navigate to the home page.
    - expect: Home page loads successfully.
    - expect: Top navigation includes the Signup / Login entry.
  2. Open Signup / Login.
    - expect: The Signup / Login page is displayed.
    - expect: The page shows both the Login to your account form and the New User Signup form.
  3. Generate a unique new user name and email address for this test run.
    - expect: The generated email has not been used before.
    - expect: Test data is unique enough to avoid collisions with parallel or prior runs.
  4. Enter the unique name and email in the New User Signup form and submit.
    - expect: The Enter Account Information page is displayed.
    - expect: The email field is prefilled and disabled on the account information page.
  5. Complete the account information form with valid required values, including title, password, date of birth, first name, last name, address, country, state, city, zipcode, and mobile number.
    - expect: All required fields accept valid input.
    - expect: No validation block prevents submission when required fields are completed.
  6. Submit the Create Account action.
    - expect: The Account Created! confirmation page is displayed.
    - expect: A Continue action is available.
  7. Select Continue.
    - expect: The user returns to the home page in an authenticated state.
    - expect: Navigation shows Logout and Delete Account.
    - expect: The page shows Logged in as <new user name>.

#### 1.2. Log out immediately after successful registration

**File:** `tests/auth/logout-after-registration.spec.ts`

**Steps:**
  1. Start from a blank/fresh browser state and register a unique new user through the signup flow.
    - expect: Account creation succeeds.
    - expect: The authenticated home page is reached after Continue.
  2. Select Logout from the top navigation.
    - expect: The browser navigates to the Signup / Login page.
    - expect: The login form is visible.
    - expect: Authenticated-only navigation items such as Logout and Delete Account are no longer shown.
  3. Do not reuse any existing account data from prior tests.
    - expect: This scenario remains independent and does not depend on another test having created a user.

#### 1.3. Log in with a newly created user after logging out

**File:** `tests/auth/login-with-newly-created-user.spec.ts`

**Steps:**
  1. Start from a blank/fresh browser state and create a unique new user account.
    - expect: The account is created successfully.
  2. From the authenticated state, log out.
    - expect: The Signup / Login page is displayed.
  3. Enter the same newly created email and password in the login form and submit.
    - expect: Login succeeds.
    - expect: The browser returns to the home page.
    - expect: The page shows Logged in as <new user name>.
    - expect: Navigation shows Logout and Delete Account.
  4. Record the created credentials only within the test scope for immediate reuse in this scenario.
    - expect: The scenario stays atomic and self-contained.
    - expect: No shared cross-test dependency is introduced.

#### 1.4. Delete a newly created account after successful login

**File:** `tests/auth/delete-account-after-login.spec.ts`

**Steps:**
  1. Start from a blank/fresh browser state and create a unique new user account.
    - expect: The account is created successfully and the user is authenticated.
  2. If needed, log out and log back in with the same newly created credentials to confirm the account is usable.
    - expect: Login succeeds with the newly created credentials.
  3. Select Delete Account from the top navigation.
    - expect: The Account Deleted! confirmation page is displayed.
    - expect: A Continue action is available.
  4. Select Continue.
    - expect: The user is returned to the home page.
    - expect: The deleted account can no longer be used in future runs, reducing state collisions.

#### 1.5. Reject signup when the email address already exists

**File:** `tests/auth/register-duplicate-email-rejected.spec.ts`

**Steps:**
  1. Start from a blank/fresh browser state and create a unique new user account.
    - expect: The account is created successfully.
  2. Cleanly return to the Signup / Login page while preserving knowledge of the created email address for this scenario only.
    - expect: The Signup / Login page is displayed.
  3. In the New User Signup form, enter a different name but reuse the same email address from the account created earlier in this scenario, then submit.
    - expect: Signup is rejected.
    - expect: The page shows the error Email Address already exist! or equivalent duplicate-account feedback.
    - expect: No second account is created for the reused email address.
  4. Delete the originally created account before ending the scenario when possible.
    - expect: Test data is cleaned up.
    - expect: Future runs remain isolated.

#### 1.6. Reject login with an incorrect password for a newly created user

**File:** `tests/auth/login-invalid-password-for-new-user.spec.ts`

**Steps:**
  1. Start from a blank/fresh browser state and create a unique new user account.
    - expect: The account is created successfully.
  2. Log out to return to the Signup / Login page.
    - expect: The login form is visible.
  3. Enter the newly created email with an incorrect password and submit the login form.
    - expect: Login is rejected.
    - expect: The page shows Your email or password is incorrect! or equivalent authentication error.
    - expect: The user remains unauthenticated on the Signup / Login page.
  4. Optionally log in with the correct password afterward only to perform cleanup through Delete Account.
    - expect: Cleanup can be completed without changing the primary assertion of the scenario.

#### 1.7. Reject login for a user that does not exist

**File:** `tests/auth/login-nonexistent-user-rejected.spec.ts`

**Steps:**
  1. Start from a blank/fresh browser state and navigate to Signup / Login.
    - expect: The login form is visible.
  2. Generate a unique email address that has not been registered in this scenario and enter it with any password.
    - expect: The credentials represent a nonexistent user.
  3. Submit the login form.
    - expect: Login is rejected.
    - expect: The page shows Your email or password is incorrect! or equivalent authentication error.
    - expect: The browser remains on the Signup / Login page.

#### 1.8. Prevent account creation when required registration fields are incomplete

**File:** `tests/auth/register-missing-required-fields.spec.ts`

**Steps:**
  1. Start from a blank/fresh browser state and open Signup / Login.
    - expect: The signup form is visible.
  2. Enter a unique name and email in the New User Signup form and submit to reach the account information page.
    - expect: The Enter Account Information page is displayed.
  3. Leave one required field blank at a time, such as password, first name, address, state, city, zipcode, or mobile number, then attempt to create the account.
    - expect: Account creation does not complete successfully while required data is missing.
    - expect: The browser stays on the signup/account information flow or native validation prevents submission.
    - expect: No Account Created! confirmation is shown.
  4. Repeat as separate data-driven cases rather than combining multiple missing fields in one assertion-heavy test.
    - expect: Coverage remains atomic and failures are easy to diagnose.

#### 1.9. Verify logged-out users cannot rely on authenticated navigation state after logout

**File:** `tests/auth/logout-idempotent-navigation-guard.spec.ts`

**Steps:**
  1. Start from a blank/fresh browser state and create a unique new user account.
    - expect: The user reaches an authenticated home page.
  2. Select Logout.
    - expect: The Signup / Login page is displayed.
    - expect: Authenticated indicators are removed.
  3. Attempt to continue as a logged-out user by using normal navigation back to Home and then returning to Signup / Login.
    - expect: The session remains logged out.
    - expect: The page does not show Logged in as <user name>.
    - expect: Logout and Delete Account are not available until the user logs in again.
  4. Log back in with the same credentials only if needed for cleanup, then delete the account.
    - expect: Cleanup succeeds without changing the main logout assertions.
