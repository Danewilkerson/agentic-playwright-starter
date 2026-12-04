---
name: page-objects
description: Add or change a page object, locator, or page action. Use when a screen, form, or shared widget needs a class that extends BasePage.
---

# Page objects

A page object owns one screen. Locators are `readonly` fields. Actions are methods. The spec calls the methods and asserts. It does not hold locators.

## Procedure

1. Look at the live page before choosing a locator. Use `npm run codegen` with `BASE_URL`, or open the app. Read the accessible name. Do not invent an id.
2. Add `src/pages/<screen>-page.ts`. Extend `BasePage`. Assign locators in the constructor after `super(page)`.
3. Add the path to `Route` in `src/constants/routes.ts` when the screen has its own URL. `open()` calls `super.open(Route.<name>)`.
4. Register the class on `src/fixtures/app.fixtures.ts`. Follow the `fixtures` skill.
5. A widget reused by two pages goes in `src/components/` and is constructed by the pages that show it. A control used by one screen stays on that page.
6. Shared waits stay on `BasePage`: `open`, `reload`, `acceptNextDialog`, `expectVisibleWithReload`, `expectHiddenWithReload`. Do not add a method that only wraps one of those for a single screen.

## Locator order

`getByRole`, then `getByLabel`, then `getByPlaceholder`, then `getByText`, then a CSS id. XPath is a last resort. Follow the `selectors` skill when a locator is ambiguous.

## Checks

- The spec imports `test` from `@/fixtures/app.fixtures` and never calls `new ExamplePage` or `new LoginPage`.
- No `page.waitForTimeout`.
- No URL or password literal. Paths live in `Route`. Credentials come from `credentials()` in the setup project.
