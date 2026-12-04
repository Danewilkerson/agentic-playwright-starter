# Agentic Playwright starter

A blank Playwright and TypeScript suite for a new application. It installs, opens a public sample page, and leaves the folders ready for page objects, specs, and upload files. Agent rules in `AGENTS.md` tell an assistant how to add a screen the same way each time.

The sample test opens a local page served from `sample-app/`. Point `BASE_URL` at your app and replace `src/pages/example-page.ts` when you are ready to write real tests. The local server starts on its own while `BASE_URL` is still `http://127.0.0.1:4321`.

## Setup

Requires Node.js 20 or newer.

```bash
cd agentic-playwright-starter
npm install
npm run install:browsers
npm test
```

`npm test` runs the Chromium project. The setup project saves an empty browser session, the smoke spec checks the sample heading, and the API spec checks `/health`.

Create a `.env` file in this folder when you leave the sample site. The suite reads it from `src/config/env.ts` and nowhere else.

```bash
BASE_URL=https://your-app.example
APP_USER=
APP_PASSWORD=
```

Setting `BASE_URL` stops the local sample server. Update `ExamplePage` and `tests/api/health.spec.ts` for the real app in the same change.

Leave `APP_USER` and `APP_PASSWORD` empty until `src/pages/login-page.ts` matches the real sign-in form. Filling them in sooner makes setup try to log in with placeholder locators.

## Everyday commands

```bash
npm test                                          # Chromium
npm run test:smoke                                # tests tagged @smoke
npm run test:api                                  # HTTP tests, no page objects
npm run test:all                                  # Chromium, Firefox, and WebKit
npm run test:headed                               # watch Chromium
npm run test:ui                                   # Playwright UI mode
npm run report                                    # last HTML report
npm run typecheck
npm run codegen                                   # pick locators on the live app
npx playwright test tests/smoke/example.spec.ts   # one file
```

Failed tests keep a screenshot, video, and trace under `test-results/`. The HTML report is `reports/html`.

## Folders

```
src/pages/         Page objects. Extend BasePage.
src/components/    Widgets shared by more than one page.
src/fixtures/      Specs import test from here. Page objects are constructed here.
src/config/        env.ts is the only reader of environment variables.
src/constants/     Paths on BASE_URL.
src/utils/         uniqueName and other helpers.
tests/             Specs. smoke/ and api/ are the starting folders.
tests/auth/        Signs in once and writes .auth/user.json.
test-files/        Files a spec uploads. Keep customer exports out of git.
sample-app/        Local page the first run opens. Replace it by setting BASE_URL.
```

A new screen is four steps. Add a page object, add its path to `Route`, register it on the fixture, add `tests/<area>/<screen>-<action>.spec.ts`. `AGENTS.md` is the full rule list. The skills in `.claude/skills/` are the longer steps an assistant opens for that task.

## Browsers

`npm test` is Chromium only, so the first run stays short. Firefox and WebKit are projects named `firefox` and `webkit`. `npm run test:all` runs them. Install their binaries with `npm run install:browsers` if that command has not been run yet.

## Agent rules

`AGENTS.md` is loaded by Cursor, Codex, and Copilot. `CLAUDE.md` points Claude Code at the same file. Skills are edited in `.claude/skills/`. `npm run skills:sync` copies them to `.agents/skills/` for the assistants that read that folder.

The rules cover locator order, fixtures, tags, and cleanup. They do not decide which scenarios are worth testing. That stays a human review: would this test fail if the feature broke, and does it pass again on a second run.

`setup-app` is the optional first-session skill. Use it when an application repo is shared and this suite should target that app. After the first smoke test passes, the other skills cover new screens.

## What this leaves out

A dev container, a Python write-time hook, skill-drift linters, a version stamp, and an `npm create` installer are useful once several apps share this repo and the rules start to drift. They are not needed to write the first page object. Add them when a second app is using this starter and the missing check is obvious.

Zod schemas, Faker factories, and a separate `enums/` tree are the same kind of decision. `uniqueName` and `Route` cover the first tests. Add a factory when a screen needs many valid rows, and add a schema when an API spec needs to check a response body.
