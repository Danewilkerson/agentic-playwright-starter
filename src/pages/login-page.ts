/**
 * Placeholder sign-in. The locators match a typical form and will be wrong
 * for a real application. Update them from the live page before setting
 * APP_USER and APP_PASSWORD.
 */

import type { Locator, Page } from '@playwright/test';

import { Route } from '@/constants/routes';
import { BasePage } from '@/pages/base-page';

export class LoginPage extends BasePage {
  readonly userField: Locator;
  readonly passwordField: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.userField = page.getByLabel(/email|user/i);
    this.passwordField = page.getByLabel(/password/i);
    this.submitButton = page.getByRole('button', { name: /sign in|log in/i });
  }

  async login(user: string, password: string): Promise<void> {
    await this.open(Route.login);
    await this.userField.fill(user);
    await this.passwordField.fill(password);
    await this.submitButton.click();
    await this.page.waitForURL((url) => !url.pathname.endsWith(Route.login));
  }
}
