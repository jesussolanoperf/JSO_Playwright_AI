# Test Automation Patterns

## Purpose

This file is the project-wide context source for Playwright test automation patterns.

## Core principles

- New and refactored Playwright tests must use page objects instead of long, raw `page` call chains.
- Page object classes must live under `pages/`.
- Use one page object class per file.
- Create a separate page object class for each application page.
- Follow Playwright Page Object Model conventions documented at https://playwright.dev/docs/pom.

## Required structure for UI automation

- `tests/` contains test specs only.
- `pages/` contains page object classes.
- Tests should orchestrate flows through page object methods.
- Selectors should be owned by the relevant page object, not repeated across specs.

## Authoring rules

- Keep tests focused on behavior and assertions.
- Move repeated selectors and UI actions into page objects.
- Prefer meaningful page methods such as `login()`, `openSignup()`, or `searchProduct()`.
- Avoid long inline chains such as multiple consecutive `page.locator(...).click()` and `page.fill(...)` calls in specs unless there is a short, one-off reason.
- Keep page objects cohesive and page-specific.
- Do not place multiple page object classes in the same file.

## Refactoring guidance

When updating an existing Playwright test:

1. Identify repeated selectors and UI actions.
2. Move them into the correct page object under `pages/`.
3. Replace raw page interactions in the spec with page object method calls.
4. Keep assertions in the test unless a page-level assertion clearly improves reuse.

## Intent

These rules exist to keep the framework scalable, maintainable, and aligned with Playwright best practices.
