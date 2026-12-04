/**
 * The only file that reads process.env. Everything else calls these helpers.
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';

import dotenv from 'dotenv';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

dotenv.config({ path: path.join(ROOT, '.env'), quiet: true });

export function envString(key: string, fallback = ''): string {
  const value = process.env[key];
  return value === undefined || value.trim() === '' ? fallback : value.trim();
}

/** Application under test. Defaults to the local sample page Playwright serves. */
export function baseUrl(): string {
  return envString('BASE_URL', 'http://127.0.0.1:4321');
}

/** True while the suite is still pointed at the built-in sample page. */
export function usesSampleApp(): boolean {
  return baseUrl().startsWith('http://127.0.0.1:4321');
}

/**
 * Sign-in credentials. Undefined until both values are set, so the setup
 * project can save an empty session on a fresh clone.
 */
export function credentials(): { readonly user: string; readonly password: string } | undefined {
  const user = envString('APP_USER');
  const password = envString('APP_PASSWORD');
  if (user === '' || password === '') return undefined;
  return { user, password };
}
