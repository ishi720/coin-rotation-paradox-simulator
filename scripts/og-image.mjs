// Makes public/og.png (the Twitter/X card) by screenshotting scripts/og/card.html.
// Usage: npm run og   (needs Chrome or Edge installed)
import { createServer } from 'vite';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';

const browsers = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = browsers.find((p) => existsSync(p));
if (!browser) throw new Error('Chrome or Edge not found; set CHROME_PATH');

const server = await createServer({ server: { port: 5199, strictPort: true }, logLevel: 'error' });
await server.listen();

mkdirSync('public', { recursive: true });
const out = resolve('public/og.png');
try {
  await promisify(execFile)(browser, [
    '--headless=new',
    // own profile, so an already-open browser window doesn't take over
    `--user-data-dir=${join(tmpdir(), 'og-image-chrome')}`,
    '--no-first-run',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--timeout=8000',
    `--screenshot=${out}`,
    'http://localhost:5199/scripts/og/card.html',
  ]);
  console.log(`wrote ${out}`);
} finally {
  await server.close();
  process.exit(0);
}
