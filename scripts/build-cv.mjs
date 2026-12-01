// Gera os PDFs do currículo (pt, en, es) a partir das páginas /curriculo/ já construídas.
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
// um PDF por idioma (mesmos nomes de cvFile em src/i18n/index.ts)
const VERSIONS = [
  { path: '/curriculo/', file: 'curriculo-leticia-brondi.pdf' },
  { path: '/en/curriculo/', file: 'cv-leticia-brondi-en.pdf' },
  { path: '/es/curriculo/', file: 'cv-leticia-brondi-es.pdf' }
];
await page.emulateMedia({ media: 'print' });
for (const v of VERSIONS) {
  await page.goto(`http://localhost:${port}${BASE}${v.path}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: join(DIST, v.file), format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log(`PDF do currículo gerado em dist/${v.file}`);
}
await browser.close();
server.close();
