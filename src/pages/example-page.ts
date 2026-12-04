/**
 * Sample page served from sample-app/. Replace this class with the first
 * real screen of the application under test.
 */

import type { Locator, Page } from '@playwright/test';

import { Route } from '@/constants/routes';
import { BasePage } from '@/pages/base-page';

export class ExamplePage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Sample app' });
  }

  override async open(path: string = Route.home): Promise<void> {
    await super.open(path);
  }
}
