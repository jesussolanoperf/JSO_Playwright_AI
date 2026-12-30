# User Registration/Login and Logout Test Plan

## Application Overview

Comprehensive Playwright test plan for Automation Exercise authentication flows, based on live MCP browser exploration of https://automationexercise.com/. Exploration confirmed the primary entry point is the header link labeled "Signup / Login", the login page contains separate "Login to your account" and "New User Signup!" forms, empty form submission relies on browser HTML5 required validation, signup continues to a multi-step account details page at /signup with account and address fields, and practical automation preconditions include generating unique emails for registration and using page objects under pages/ with atomic Arrange-Act-Assert tests.

## Test Scenarios

### 1. Registration

**Seed:** `tests/seed.spec.ts`

#### 1.1. Register a new user from Signup / Login and reach account creation confirmation

**File:** `tests/auth/registration-new-user-happy-path.spec.ts`

**Steps:**
  1. Arrange: Open the home page in a fresh browser context using the HomePage page object and verify the header link labeled "Signup / Login" is visible.
    - expect: Home page loads successfully.
    - expect: The "Signup / Login" navigation link is visible and enabled.
  2. Act: Navigate to the authentication page from the header.
    - expect: The page URL includes /login.
    - expect: The page shows the headings "Login to your account" and "New User Signup!".
  3. Act: In the signup form, enter a valid name and a unique email address, then click the "Signup" button.
    - expect: The app navigates to /signup.
    - expect: The page shows the heading "ENTER ACCOUNT INFORMATION".
  4. Act: Complete the registration details form with valid data: title, password, date of birth, optional newsletter/partner checkboxes as needed, first name, last name, company if desired, address, country, state, city, zipcode, and mobile number, then click "Create Account".
    - expect: The account details form accepts the values.
    - expect: Submission completes without client-side blocking.
  5. Assert: Verify account creation confirmation is displayed and the continuation control is available.
    - expect: A success state such as "ACCOUNT CREATED!" is displayed.
    - expect: A button such as "Continue" is visible and enabled.

#### 1.2. Prevent signup submission when name and email are empty on the Signup / Login page

**File:** `tests/auth/registration-required-fields-login-page.spec.ts`

**Steps:**
  1. Arrange: Open the authentication page in a fresh state using page objects.
    - expect: The signup form under "New User Signup!" is visible.
  2. Act: Click the "Signup" button without entering a name or email.
    - expect: Browser HTML5 required validation blocks submission.
    - expect: Focus moves to the name field first.
    - expect: The page remains on /login.
  3. Assert: Verify the name and email fields are marked invalid by the browser.
    - expect: The name field reports a required-field validation message.
    - expect: The email field remains required and unsubmitted.

#### 1.3. Prevent signup when the email format is invalid

**File:** `tests/auth/registration-email-format-validation.spec.ts`

**Steps:**
  1. Arrange: Open the authentication page in a fresh state.
    - expect: The signup form is visible.
  2. Act: Enter a valid name and an invalid email format in the signup form, then attempt to submit.
    - expect: Browser email validation blocks submission before navigation.
    - expect: The page remains on /login.
  3. Assert: Verify the signup email field is invalid and registration does not proceed to /signup.
    - expect: The email field fails HTML5 validation.
    - expect: The account details page is not shown.

#### 1.4. Prevent account creation when required fields are missing on the account details page

**File:** `tests/auth/registration-account-details-required-fields.spec.ts`

**Steps:**
  1. Arrange: Start a new signup with a unique email and reach the /signup account details page.
    - expect: The page shows "ENTER ACCOUNT INFORMATION" and "ADDRESS INFORMATION".
  2. Act: Leave one required field blank at a time, such as password, first name, address, state, city, zipcode, or mobile number, and click "Create Account".
    - expect: Submission is blocked by browser or server-side validation.
    - expect: The user remains on the account details page.
  3. Assert: Verify the omitted field is identified as invalid and no account-created confirmation appears.
    - expect: The missing required field is not accepted.
    - expect: "ACCOUNT CREATED!" is not displayed.

#### 1.5. Verify the country dropdown options on the account details page

**File:** `tests/auth/registration-country-dropdown-options.spec.ts`

**Steps:**
  1. Arrange: Start a new signup and reach the /signup account details page.
    - expect: The country dropdown is visible.
  2. Act: Open the country dropdown and inspect the available options.
    - expect: The dropdown contains the discovered options: India, United States, Canada, Australia, Israel, New Zealand, and Singapore.
  3. Assert: Select one non-default country and continue filling the form.
    - expect: The selected country remains chosen.
    - expect: The form continues to accept input normally.

### 2. Login and Logout

**Seed:** `tests/seed.spec.ts`

#### 2.1. Log in with a valid existing user account

**File:** `tests/auth/login-valid-user.spec.ts`

**Steps:**
  1. Arrange: Ensure a valid account exists. If the suite is fully isolated, create the account through a dedicated precondition helper or seed-compatible setup using page objects, then start a fresh browser context on /login.
    - expect: A valid email and password are available for the test.
    - expect: The login form is visible.
  2. Act: Enter the valid email and password in the "Login to your account" form and click "Login".
    - expect: Authentication succeeds.
    - expect: The app redirects away from /login.
  3. Assert: Verify the authenticated header state is shown.
    - expect: A header item such as "Logged in as <name>" is visible.
    - expect: A "Logout" link is visible.
    - expect: The "Signup / Login" link is no longer the primary authenticated action.

#### 2.2. Log out from an authenticated session

**File:** `tests/auth/logout-from-authenticated-session.spec.ts`

**Steps:**
  1. Arrange: Log in with a valid existing user using page objects and confirm the authenticated header state.
    - expect: The user is logged in.
    - expect: The "Logout" link is visible.
  2. Act: Click the "Logout" link in the header.
    - expect: The app ends the authenticated session.
    - expect: The page navigates to /login or another logged-out authentication entry state.
  3. Assert: Verify the logged-out state is restored.
    - expect: The "Signup / Login" link is visible again.
    - expect: The authenticated indicator such as "Logged in as" is no longer visible.
    - expect: Protected authenticated actions are not shown in the header.

#### 2.3. Prevent login submission when email and password are empty

**File:** `tests/auth/login-required-fields.spec.ts`

**Steps:**
  1. Arrange: Open /login in a fresh state.
    - expect: The login form is visible.
  2. Act: Click the "Login" button without entering credentials.
    - expect: Browser HTML5 required validation blocks submission.
    - expect: Focus moves to the email field first.
    - expect: The page remains on /login.
  3. Assert: Verify both login fields are required.
    - expect: The email field reports a required-field validation message.
    - expect: The password field is also required and invalid until populated.

#### 2.4. Prevent login when the email format is invalid

**File:** `tests/auth/login-invalid-email-format.spec.ts`

**Steps:**
  1. Arrange: Open /login in a fresh state.
    - expect: The login form is visible.
  2. Act: Enter an invalid email format and any password, then click "Login".
    - expect: Browser email validation blocks submission.
    - expect: The page remains on /login.
  3. Assert: Verify the email field is invalid and no authenticated state appears.
    - expect: The email field fails HTML5 validation.
    - expect: No "Logged in as" indicator is shown.

#### 2.5. Reject login with incorrect credentials

**File:** `tests/auth/login-incorrect-credentials.spec.ts`

**Steps:**
  1. Arrange: Open /login in a fresh state with a non-existent or wrong-password credential set.
    - expect: The login form is visible.
  2. Act: Enter an incorrect email/password combination and submit the form.
    - expect: Authentication does not succeed.
    - expect: The user remains unauthenticated.
  3. Assert: Verify the app shows an authentication failure message or otherwise remains on the login page without authenticated header state.
    - expect: The page does not show "Logged in as".
    - expect: The "Logout" link is not visible.
    - expect: If the site renders an error message, it should indicate incorrect credentials.

#### 2.6. Verify logout is only available after successful login

**File:** `tests/auth/logout-idempotent-visibility.spec.ts`

**Steps:**
  1. Arrange: Open the home page and /login in separate fresh-state checks without authenticating.
    - expect: The user is logged out.
  2. Act: Inspect the header navigation before login.
    - expect: The header shows "Signup / Login".
    - expect: The header does not show "Logout" or "Logged in as".
  3. Assert: After a successful login in the same test's isolated flow, verify logout becomes visible.
    - expect: "Logout" appears only after authentication succeeds.
    - expect: The authenticated header state changes consistently.

### 3. Cross-flow Preconditions and Practical Coverage

**Seed:** `tests/seed.spec.ts`

#### 3.1. Use a unique email strategy for registration tests to keep scenarios atomic

**File:** `tests/auth/precondition-unique-email-generation.spec.ts`

**Steps:**
  1. Arrange: Generate a unique email address per test run, such as a timestamp-based or UUID-based value, before starting signup.
    - expect: The test has a collision-resistant email value.
  2. Act: Use the generated email in the signup form and proceed to the account details page.
    - expect: The app accepts the email for a new registration attempt.
    - expect: The flow reaches /signup.
  3. Assert: Document and enforce that registration tests must not depend on previously created accounts unless the scenario explicitly covers existing-account behavior.
    - expect: Registration tests remain independent and repeatable.
    - expect: Unexpected account collisions are minimized.

#### 3.2. Establish a valid existing user precondition for login and logout tests

**File:** `tests/auth/precondition-existing-user-for-login.spec.ts`

**Steps:**
  1. Arrange: Create or provision a reusable valid user through a dedicated setup helper, seed-compatible flow, or API-safe project mechanism while keeping the actual login/logout assertions in separate atomic tests.
    - expect: A valid account exists before login/logout assertions begin.
  2. Act: Start each login or logout test from a fresh browser context and navigate directly to the needed page object entry point.
    - expect: No test depends on another test's browser session.
    - expect: State leakage is avoided.
  3. Assert: Verify the test data strategy is compatible with page objects under pages/ and Arrange-Act-Assert structure.
    - expect: Authentication tests remain maintainable and isolated.
    - expect: Implementation can be modeled with HomePage and LoginPage objects plus any new Signup/Account page objects under pages/.
