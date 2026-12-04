# Agentic Playwright starter

Follow this file. It is the rulebook for every assistant.

This repo is a blank Playwright suite. `tests/smoke/example.spec.ts` opens a local sample page so a fresh install can pass. Replace `ExamplePage`, `Route.home`, and `BASE_URL` with the application under test. Delete the sample spec when a real smoke test covers that app.

## Constitution

- UI specs import `test` and `expect` from `@/fixtures/app.fixtures`. They do not construct page objects.
- API specs that never open a browser live in `tests/api/` and import from `@playwright/test`.
- A page object extends `BasePage`. Locators are `readonly` fields. Actions are methods. Register every new page on the fixture.
- Locator order: `getByRole`, then `getByLabel`, then `getByPlaceholder`, then `getByText`, then a CSS id. XPath is a last resort.
- Look at the live page before writing a locator. Use `npm run codegen`. Do not invent an id or an accessible name.
- Assertions use `expect(locator)`. No `page.waitForTimeout`. No `any`.
- A list that stays stale until refresh uses `expectVisibleWithReload` or `expectHiddenWithReload`.
- Names of rows the test creates come from `uniqueName`. Delete that row before the test ends. Upload files live in `test-files/`.
- One behavior per spec file: `<screen>-<action>.spec.ts`. Tag `@smoke` or `@regression`.
- Spec files run in parallel. Tests in one file run in order. Use `test.describe.serial` only when they share a row they created.
- `src/config/env.ts` is the only file that reads `process.env`. No URLs or passwords in page objects or specs.
- Leave `APP_USER` and `APP_PASSWORD` empty until `LoginPage` matches the real sign-in form. The setup project saves an empty session until then.
- If the URL, the saved fields, or a locator are unknown, ask. Do not guess them.

## Workflow

1. The first time someone shares an application repo, follow the `setup-app` skill. It is optional after this suite already points at that app.
2. Set `BASE_URL` in `.env` when you leave the local sample page.
3. Add or extend a page object in `src/pages/`.
4. Register it in `src/fixtures/app.fixtures.ts`.
5. Add the spec under `tests/`.
6. Run that file, then `npm run typecheck`.

## Skills

Read the skill when the task matches. Edit skills in `.claude/skills/`, then run `npm run skills:sync`. The copy in `.agents/skills/` is generated.

- `setup-app` — first time an application repo is shared and this suite should target it
- `page-objects` — adding or changing a screen, locator, or action
- `selectors` — choosing a locator, or a locator is failing
- `fixtures` — registering a page or adding a fixture
- `test-standards` — adding or changing a spec
