/**
 * Specs import `test` from here. Add a fixture when you add a page object
 * so a spec never calls `new`.
 */

import { test as playwrightTest } from '@playwright/test';

import { ExamplePage } from '@/pages/example-page';
import { LoginPage } from '@/pages/login-page';

export interface AppFixtures {
  examplePage: ExamplePage;
  loginPage: LoginPage;
}

export const test = playwrightTest.extend<AppFixtures>({
  examplePage: async ({ page }, use) => {
    await use(new ExamplePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect } from '@playwright/test';
