---
name: selectors
description: Choose or fix a Playwright locator. Use when writing a locator, when a locator times out, or when the accessible name is unknown.
---

# Selectors

The locator comes from the live page, in this order:

1. `getByRole` with the accessible name a user sees.
2. `getByLabel` for a form field.
3. `getByPlaceholder` when the field has no label.
4. `getByText` for text that is not a role or a label.
5. A CSS id (`#account_name`) when the element has one. Prefer the id over a long CSS path.
6. XPath only when none of the above can reach the element.

## Procedure

1. Open the page with `npm run codegen` or the running app. Record the role and the accessible name.
2. Write the locator on the page object, not in the spec.
3. Assert with `expect(locator)`. The expectation waits. Do not add `page.waitForTimeout`, a fixed `waitForTimeout`, or `page.waitForSelector` before it.
4. A list that updates only after refresh uses `expectVisibleWithReload` or `expectHiddenWithReload` on `BasePage`.

## When a locator fails

- Confirm the accessible name on the current page. A guessed name is the usual cause.
- Scope to a dialog or a row when the same role appears twice: `dialog.getByRole('button', { name: 'Save' })`.
- Do not fall back to XPath that only repeats an id.
