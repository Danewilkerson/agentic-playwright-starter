/**
 * Shared page behavior. Screen-specific locators and actions belong on the subclass.
 */

import { expect, type Locator, type Page } from '@playwright/test';

export abstract class BasePage {
  protected readonly page: Page;

  protected constructor(page: Page) {
    this.page = page;
  }

  /** Open a path on BASE_URL. The default is the site root. */
  async open(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  /** Accept the next native confirm or alert. */
  acceptNextDialog(): void {
    this.page.once('dialog', (dialog) => {
      void dialog.accept();
    });
  }

  /**
   * Wait until a locator is visible, reloading between attempts.
   * For a list that stays stale until refresh. Each attempt waits 15s.
   */
  async expectVisibleWithReload(locator: Locator, timeoutMs = 60_000): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    for (;;) {
      try {
        await expect(locator.first()).toBeVisible({ timeout: 15_000 });
        return;
      } catch (error) {
        if (Date.now() >= deadline) throw error;
        await this.page.reload();
      }
    }
  }

  /** Counterpart of expectVisibleWithReload for something a refresh removes. */
  async expectHiddenWithReload(locator: Locator, timeoutMs = 60_000): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    for (;;) {
      try {
        await expect(locator).toHaveCount(0, { timeout: 10_000 });
        return;
      } catch (error) {
        if (Date.now() >= deadline) throw error;
        await this.page.reload();
      }
    }
  }
}
