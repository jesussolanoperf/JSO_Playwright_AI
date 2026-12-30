# Contact Us Form Validation

## Application Overview

Validation-focused test plan for the Automation Exercise Contact Us page. Each scenario must start from a fresh browser state and use unique, newly generated user details where personal data is entered so tests remain isolated and do not depend on prior runs or reused identities.

## Test Scenarios

### 1. Contact Us Form Validation

**Seed:** `tests/seed.spec.ts`

#### 1.1. contact-us-requires-all-mandatory-fields

**File:** `tests/contact-us/contact-us-requires-all-mandatory-fields.spec.ts`

**Steps:**
  1. Start from a fresh browser session, navigate to https://automationexercise.com/, and open the Contact Us page.
    - expect: The Contact Us page is visible.
    - expect: The contact form shows Name, Email, Subject, Message, file upload, and Submit controls.
  2. Leave all form fields empty and submit the form.
    - expect: HTML5 required-field validation prevents submission or focuses the first required field.
    - expect: No success confirmation is shown.

#### 1.2. contact-us-validates-email-format

**File:** `tests/contact-us/contact-us-validates-email-format.spec.ts`

**Steps:**
  1. Start from a fresh browser session, navigate to the Contact Us page, and prepare a new unique user identity for the test.
    - expect: The Contact Us form is ready for input.
    - expect: The generated user data is unique for this run.
  2. Enter the new user's name, an invalid email format, a subject, and a message, then submit the form.
    - expect: Browser or form validation rejects the invalid email address.
    - expect: The form is not submitted successfully.
    - expect: No success confirmation is shown.

#### 1.3. contact-us-allows-successful-submission-with-valid-data

**File:** `tests/contact-us/contact-us-allows-successful-submission-with-valid-data.spec.ts`

**Steps:**
  1. Start from a fresh browser session, navigate to the Contact Us page, and generate a new unique user profile for the submission.
    - expect: The Contact Us page is displayed.
    - expect: The generated name and email are unique for this run.
  2. Enter valid values in Name, Email, Subject, and Message using the new user data.
    - expect: Each field accepts the entered value.
    - expect: The form remains ready to submit.
  3. Submit the form and accept the confirmation dialog if it appears.
    - expect: A success message confirms the message was submitted successfully.
    - expect: The user can continue from the page after submission.

#### 1.4. contact-us-supports-file-upload-on-valid-submission

**File:** `tests/contact-us/contact-us-supports-file-upload-on-valid-submission.spec.ts`

**Steps:**
  1. Start from a fresh browser session, navigate to the Contact Us page, and generate a new unique user profile.
    - expect: The Contact Us form is visible.
    - expect: The generated user data is unique for this run.
  2. Fill the required fields with valid data, attach a small test file, and submit the form.
    - expect: The file chooser accepts the selected file.
    - expect: The submission completes successfully.
    - expect: A success confirmation is shown after the dialog is handled if required.

#### 1.5. contact-us-preserves-entered-values-before-submit

**File:** `tests/contact-us/contact-us-preserves-entered-values-before-submit.spec.ts`

**Steps:**
  1. Start from a fresh browser session, navigate to the Contact Us page, and generate a new unique user profile.
    - expect: The Contact Us form is ready for input.
    - expect: The generated user data is unique for this run.
  2. Enter valid values into Name, Email, Subject, and Message without submitting the form.
    - expect: The typed values remain visible in their respective fields.
    - expect: No validation or success message is shown before submission.

#### 1.6. contact-us-rejects-whitespace-only-required-fields

**File:** `tests/contact-us/contact-us-rejects-whitespace-only-required-fields.spec.ts`

**Steps:**
  1. Start from a fresh browser session, navigate to the Contact Us page, and generate a new unique user profile for the email field.
    - expect: The Contact Us form is displayed.
    - expect: The generated email is unique for this run.
  2. Enter whitespace-only values into Name, Subject, and Message, enter the unique email, and submit the form.
    - expect: The submission is blocked or the form remains invalid because required text fields do not contain meaningful input.
    - expect: No success confirmation is shown.

#### 1.7. contact-us-handles-long-input-values

**File:** `tests/contact-us/contact-us-handles-long-input-values.spec.ts`

**Steps:**
  1. Start from a fresh browser session, navigate to the Contact Us page, and generate a new unique user profile.
    - expect: The Contact Us form is visible.
    - expect: The generated user data is unique for this run.
  2. Enter long but valid values into Name, Subject, and Message along with the unique valid email.
    - expect: The form accepts the long input without crashing or truncating unexpectedly before submission.
    - expect: The page remains responsive.
  3. Submit the form and handle the confirmation dialog if it appears.
    - expect: The submission either succeeds with a success confirmation or clearly enforces a visible limit without breaking the page.
    - expect: No unhandled error is shown to the user.
