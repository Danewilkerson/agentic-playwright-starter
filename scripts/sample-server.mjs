/**
 * Serves sample-app/ so the first test run is green before a real app is configured.
 * Playwright starts this from playwright.config.ts while BASE_URL is still local.
 */

import fs from 'node:fs';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const html = fs.readFileSync(fileURLToPath(new URL('../sample-app/index.html', import.meta.url)));
const port = Number(process.env['SAMPLE_PORT'] ?? 4321);

http
  .createServer((request, response) => {
    if (request.url === '/health') {
      response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      response.end('{"ok":true}\n');
      return;
    }
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(html);
  })
  .listen(port);
