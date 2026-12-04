---
name: setup-app
description: Point this starter at an existing application the first time. Use when someone shares an app repo, names a new app, or asks to set up Playwright for an application that is not the local sample page.
---

# Set up a new app

Use this once, when this suite still targets the local sample page or has not yet been pointed at the application. Later screens use `page-objects`, `selectors`, `fixtures`, and `test-standards`.

The application repository is read-only. Change only this starter. Do not copy application source into this repo, and do not draft a suite of specs from a folder listing.

## Find the facts

1. Read the app repo's README and start script for the URL and how the app runs. Note the login screen if one exists.
2. Ask which environment URL to use, and whether the first test should sign in. Stop if either answer is missing.
3. Leave `APP_USER` and `APP_PASSWORD` empty until `LoginPage` locators are taken from the live sign-in form.

## Point the suite at the app

1. Create `.env` in this starter if it is missing. Set `BASE_URL` to the URL from the previous step. A `BASE_URL` other than `http://127.0.0.1:4321` stops the local sample server.
2. Open that URL with `npm run codegen`, or the running app, and read the accessible name of the first screen. Do not invent a locator.
3. Replace `src/pages/example-page.ts` with a page object for that screen. Follow the `page-objects` skill. Put its path in `Route`.
4. Register the page on `src/fixtures/app.fixtures.ts`. Follow the `fixtures` skill.
5. Replace `tests/smoke/example.spec.ts` with one smoke spec that opens the screen and asserts something visible on it. Tag it `@smoke`.
6. Replace `tests/api/health.spec.ts` when the app has a real health or status URL. Delete that file when it does not. The sample `/health` route exists only on the local sample server.
7. When tests must sign in, update `src/pages/login-page.ts` from the live form, then set `APP_USER` and `APP_PASSWORD`. Until those locators match, leave both blank so setup saves an empty session.

## Prove it, then stop

Run the new smoke file, then `npm run typecheck`. Both have to pass.

Report the URL used, the page and spec added, and whether sign-in is still unwired. The next screen waits for a separate request.
