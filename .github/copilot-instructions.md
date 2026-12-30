# Project Guidelines

## Test Automation

Use [test-automation-patterns.md](../test-automation-patterns.md) as the project-wide source of truth for Playwright test automation patterns.

## Conventions

- New and refactored Playwright tests must use page objects instead of long, raw `page` call chains.
- Page object classes belong under `pages/`.
- Use one page object class per file.
- Create a separate page object class for each page in the app.
- Follow the Playwright Page Object Model conventions documented in https://playwright.dev/docs/pom.

## Architecture

- Read the README (`README.md`) and the `test-automation-patterns.md` file for the project architecture and test automation patterns.
- Ask the user when a decision is unclear instead of assuming.
- Write atomic tests rather than grand tours so that every tests focuses on one thing and is easier to debug when it fails.
   - Tests should follow the Arrange-Act-Assert pattern.
   - Each test should be independent and not rely on the state left by previous tests.