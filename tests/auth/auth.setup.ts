/**
 * One sign-in for the suite. With APP_USER and APP_PASSWORD unset, this saves
 * an empty session so the sample tests can run against a public page.
 */

import fs from 'node:fs';
import path from 'node:path';

import { test as setup } from '@playwright/test';

import { authStatePath } from '@/config/auth-state';
import { credentials } from '@/config/env';
import { LoginPage } from '@/pages/login-page';

setup('authenticate', async ({ page }) => {
  fs.mkdirSync(path.dirname(authStatePath), { recursive: true });

  const creds = credentials();
  if (creds) {
    const login = new LoginPage(page);
    await login.login(creds.user, creds.password);
  }

  await page.context().storageState({ path: authStatePath });
});
