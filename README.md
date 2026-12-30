# Playwright TypeScript Framework

Production-ready Playwright TypeScript framework for https://automationexercise.com using Page Object Model, fixtures, reusable utilities, separated test data, reporting, screenshots, traces, cross-browser execution, and multi-environment support.

## Architecture Overview

This framework is organized in layers so test code stays readable, reusable, and easy to scale.

### Layered design

1. **Tests layer**
   - Located in `tests/`
   - Contains business-focused test scenarios only
   - Uses fixtures and page objects instead of raw selectors whenever possible

2. **Fixtures layer**
   - Located in `fixtures/`
   - Centralizes shared test setup
   - Injects reusable objects such as page objects, credentials, and future API clients or authenticated contexts

3. **Page Object layer**
   - Located in `pages/`
   - Encapsulates selectors and UI actions for each page
   - Keeps locators and page behavior out of test files

4. **Utilities layer**
   - Located in `utils/`
   - Holds reusable helpers for logging, accessibility scans, network mocking, data loading, and future common actions

5. **Configuration layer**
   - Located in `config/`
   - Manages environment-specific values such as base URLs, credentials, timeouts, and framework settings

6. **Data layer**
   - Located in `testdata/`
   - Stores external test data separately from test logic for data-driven execution

7. **Reporting layer**
   - Output stored in `reports/` and `test-results/`
   - Collects HTML, JSON, JUnit, screenshots, traces, and videos for debugging and CI visibility

## Folder Structure

### `pages/`
Contains page object classes such as [HomePage.ts](C:/Users/jesus.solano/Playwright_Capstone/pages/HomePage.ts) and [LoginPage.ts](C:/Users/jesus.solano/Playwright_Capstone/pages/LoginPage.ts).

**Responsibility:**
- Define locators
- Expose page actions
- Expose page-level assertions when appropriate
- Hide selector details from tests

**Example:**
A login test should call `loginPage.login(email, password)` instead of filling selectors directly in the spec.

### `fixtures/`
Contains custom Playwright fixtures such as [testFixtures.ts](C:/Users/jesus.solano/Playwright_Capstone/fixtures/testFixtures.ts).

**Responsibility:**
- Extend Playwright `test`
- Provide shared objects to tests
- Standardize setup across the suite
- Reduce duplication in specs

**Current usage:**
The framework injects `homePage`, `loginPage`, and configurable `credentials` into tests.

### `tests/`
Contains executable test specifications such as [login.spec.ts](C:/Users/jesus.solano/Playwright_Capstone/tests/login.spec.ts).

**Responsibility:**
- Describe user behavior and expected outcomes
- Orchestrate page objects and fixtures
- Keep assertions focused on business intent

**Best practice:**
Tests should remain thin. If a test becomes too technical, move logic into a page object, fixture, or utility.

### `utils/`
Contains reusable helpers such as [axeHelper.ts](C:/Users/jesus.solano/Playwright_Capstone/utils/axeHelper.ts), [networkHelper.ts](C:/Users/jesus.solano/Playwright_Capstone/utils/networkHelper.ts), [logger.ts](C:/Users/jesus.solano/Playwright_Capstone/utils/logger.ts), and [testDataLoader.ts](C:/Users/jesus.solano/Playwright_Capstone/utils/testDataLoader.ts).

**Responsibility:**
- Shared technical helpers
- Cross-cutting concerns
- Reusable support functions that do not belong to a single page

### `testdata/`
Contains externalized datasets such as [loginUsers.json](C:/Users/jesus.solano/Playwright_Capstone/testdata/loginUsers.json).

**Responsibility:**
- Separate test inputs from test logic
- Support data-driven testing
- Make updates easier without changing spec code

### `config/`
Contains framework and environment configuration such as [environments.ts](C:/Users/jesus.solano/Playwright_Capstone/config/environments.ts) and [testConfig.ts](C:/Users/jesus.solano/Playwright_Capstone/config/testConfig.ts).

**Responsibility:**
- Define environment values
- Support `qa`, `staging`, and `prod`
- Centralize framework constants
- Avoid hardcoding values in tests

### `reports/`
Stores generated execution artifacts.

**Responsibility:**
- HTML reports
- JUnit results for CI
- JSON artifacts for integrations
- Screenshots, traces, and videos for failures and retries

## Execution Flow

A typical test follows this path:

1. Playwright starts using [playwright.config.ts](C:/Users/jesus.solano/Playwright_Capstone/playwright.config.ts)
2. The selected environment is loaded from [environments.ts](C:/Users/jesus.solano/Playwright_Capstone/config/environments.ts)
3. The custom fixture from [testFixtures.ts](C:/Users/jesus.solano/Playwright_Capstone/fixtures/testFixtures.ts) injects shared objects
4. The spec in [login.spec.ts](C:/Users/jesus.solano/Playwright_Capstone/tests/login.spec.ts) uses page objects from `pages/`
5. Utilities provide support for accessibility checks, mocking, and data loading
6. Results are written to `reports/` and `test-results/`

## Framework Design Principles

### 1. Maintainability
- Selectors are centralized in page objects
- Environment values are centralized in config files
- Test data is externalized

### 2. Scalability
- New pages can be added without changing existing tests
- New fixtures can support API setup, auth state, or database seeding
- New datasets can expand coverage with minimal code changes

### 3. Reusability
- Common actions belong in page objects or utilities
- Shared setup belongs in fixtures
- Shared configuration belongs in config files

### 4. Debuggability
- Screenshots are captured on failure
- Traces and videos are recorded on first retry
- HTML, JSON, and JUnit reports support local and CI analysis

### 5. Production readiness
- Cross-browser execution is configured for Chromium, Firefox, and WebKit
- Multiple environments are supported through `TEST_ENV`
- Accessibility and visual checks are integrated into the framework design

## Current Implementation Notes

- Accessibility checks use `@axe-core/playwright`; login registration and logout flows now fail when moderate, serious, or critical axe violations are detected on the exercised pages, while the current site-wide baseline issues (`button-name`, `color-contrast`, `heading-order`, `label`, `link-name`, `region`, and `select-name`) are excluded by default so the login coverage stays actionable.
- Shared fixtures block common Google ad and vignette request endpoints to reduce third-party consent/banner interruptions without changing `playwright.config.ts`.
- Visual regression uses `toHaveScreenshot()`.
- Network interception example is included in the login test.
- AI-assisted test creation is supported through the existing Copilot/MCP agent setup in `.github/agents/`.
- The included login spec is a simple login-page validation flow with data-driven inputs and reusable fixtures. Replace the placeholder credentials in `config/environments.ts` and extend the assertion to a full authenticated login once a valid Automation Exercise account is available.

## Commands

- `npm test` run all tests
- `npm run test:headed` run headed
- `npm run test:qa` run against qa environment
- `npm run test:staging` run against staging environment
- `npm run test:prod` run against prod environment
- `npm run test:debug` run with Playwright inspector
- `npm run report` open HTML report

## GitHub Actions

The workflow in `.github/workflows/copilot-setup-steps.yml` runs Playwright automatically on:

- pushes to `main`
- pushes to `master`
- all pull requests
- manual runs through `workflow_dispatch`

It installs dependencies, installs Playwright browsers, runs `npx playwright test` with `TEST_ENV=qa`, and uploads the `reports/` and `test-results/` artifacts.

## test-automation-patterns.md
- Test automation standards: Page Object Model (POM), page object file structure (pages/), locator best practices, and test patterns (Arrange-Act-Assert). All new and refactored Playwright tests must use page objects.