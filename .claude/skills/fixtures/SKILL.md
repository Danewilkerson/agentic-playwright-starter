---
name: fixtures
description: Register a page object on the test fixture, or add a fixture. Use when a spec should receive a page without calling new.
---

# Fixtures

UI specs import `test` and `expect` from `@/fixtures/app.fixtures.ts`. That file is the only place that constructs a page object.

## Add a page

1. Create the page class. Follow the `page-objects` skill.
2. Add a field to `AppFixtures`.
3. Add a fixture that does `await use(new YourPage(page))`. Copy `examplePage`.
4. Use `{ yourPage }` in the spec. Do not import the page class into the spec.

## API specs

A spec that never opens a browser lives in `tests/api/` and imports `test` and `expect` from `@playwright/test`. It uses the `request` fixture. It does not import the app fixture.

## Setup project

`tests/auth/auth.setup.ts` signs in once and writes `.auth/user.json`. UI projects reuse that file. Leave `APP_USER` and `APP_PASSWORD` empty until `LoginPage` matches the real form. The setup then saves an empty session.
