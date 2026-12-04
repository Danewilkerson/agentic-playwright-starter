---
name: test-standards
description: Add or change a Playwright spec. Use when writing a test, naming a spec file, tagging, or cleaning up data the test creates.
---

# Test standards

One behavior per file. The file name is `<screen>-<action>.spec.ts`, for example `users-create.spec.ts`. Put it in a folder for that area under `tests/`. `tests/smoke/` is for the short path that proves the app is up. `tests/api/` is for HTTP tests.

## Shape

```ts
import { expect, test } from '@/fixtures/app.fixtures';
import { uniqueName } from '@/utils/random';

test('shows the account after save', { tag: '@regression' }, async ({ accountsPage }) => {
  const name = uniqueName('Account');
  await accountsPage.open();
  await accountsPage.create(name);
  await expect(accountsPage.row(name)).toBeVisible();
});
```

`accountsPage` stands in for the page registered on the fixture. Use the real fixture name.

- Import `test` from the fixture. Tag `@smoke` or `@regression`.
- Cover the behavior the change is supposed to protect. A create test asserts the saved values. A filter test asserts the match is visible and a non-match is hidden.
- A name for a row the test creates comes from `uniqueName` in `@/utils/random`. Delete that row before the test ends.
- Files for upload live in `test-files/`. Do not commit a customer export.
- Spec files may run in parallel. Tests inside one file run in order. Use `test.describe.serial` only when those tests share a row they created.
- No `page.waitForTimeout`. No `any`. No URL or password written into the spec.
- After an action that already lands on the list, assert there. Do not open the list a second time before the assertion.

## Run

Run the file you changed:

```bash
npx playwright test tests/smoke/example.spec.ts --project=chromium
```

Then `npm run typecheck`.

## Unknowns

If the URL, the fields the screen saves, or a locator are not known, ask before writing the spec. Do not invent them.
