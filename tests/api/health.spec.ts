import { expect, test } from '@playwright/test';

test('application responds', { tag: '@smoke' }, async ({ request }) => {
  const response = await request.get('/health');
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toEqual({ ok: true });
});
