---
description: "Use when creating, updating, refactoring, or reviewing Playwright tests, page objects, fixtures, or UI automation. Enforces project test automation patterns and page object model rules."
applyTo: "tests/**/*.ts"
---
# Playwright Test Automation Patterns

Use [test-automation-patterns.md](../../test-automation-patterns.md) as the project-wide context file for test automation patterns.

## Required rules

- New and refactored Playwright tests must use page objects instead of long, raw `page` call chains.
- Page object classes must be created under `pages/`.
- Use one page object class per file.
- Create a separate page object class for each page in the app.
- Follow Playwright Page Object Model conventions from https://playwright.dev/docs/pom.

## Authoring guidance

- Keep specs focused on behavior and assertions.
- Move selectors and reusable UI actions into page objects.
- Prefer descriptive page methods over inline locator chains.
- Refactor existing tests toward page objects when touching them.
