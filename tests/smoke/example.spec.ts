import { expect, test } from '@/fixtures/app.fixtures';

test('shows the sample home page', { tag: '@smoke' }, async ({ examplePage }) => {
  await examplePage.open();
  await expect(examplePage.heading).toBeVisible();
});
