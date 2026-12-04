/** Names for rows a test creates. The prefix makes leftovers easy to find. */

import { randomInt } from 'node:crypto';

export const AUTOMATION_PREFIX = 'Autotest';

export function uniqueName(entity: string, prefix: string = AUTOMATION_PREFIX): string {
  return `${prefix}_${entity}_${randomInt(1, 100_001)}`;
}
