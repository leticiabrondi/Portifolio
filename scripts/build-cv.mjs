// Gera dist/curriculo-leticia-brondi.pdf a partir da página /curriculo/ já construída.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from '@playwright/test';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE = '/Portifolio';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };

const server = createServer(async (req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]);
  if (p.startsWith(BASE)) p = p.slice(BASE.length) || '/';
  let file = normalize(join(DIST, p));
  try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); } catch {}
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});

await new Promise((r) => server.listen(0, r));
const { port } = server.address();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`http://localhost:${port}${BASE}/curriculo/`, { waitUntil: 'networkidle' });
await page.emulateMedia({ media: 'print' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: join(DIST, 'curriculo-leticia-brondi.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
server.close();
console.log('PDF do currículo gerado em dist/curriculo-leticia-brondi.pdf');
