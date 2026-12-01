import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/* Verifica WCAG 2.2 A e AA com axe em cada combinação de tema e contraste. */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function audit(page: Page) {
  // espera as fontes, para o axe ver o layout final
  await page.evaluate(() => document.fonts.ready);
  // o axe traz sua própria versão dos tipos do Playwright; a página é compatível em tempo de execução
  const results = await new AxeBuilder({ page } as unknown as ConstructorParameters<typeof AxeBuilder>[0]).withTags(TAGS).analyze();
  const summary = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);
  expect(summary, summary.join('\n')).toEqual([]);
}

const modes = [
  { name: 'claro', prefs: { theme: 'light' } },
  { name: 'escuro', prefs: { theme: 'dark' } },
  { name: 'alto contraste claro', prefs: { theme: 'light', contrast: 'high' } },
  { name: 'alto contraste escuro', prefs: { theme: 'dark', contrast: 'high' } }
];

for (const m of modes) {
  test(`página inicial sem violações de acessibilidade (${m.name})`, async ({ page }) => {
    await page.addInitScript((p) => { localStorage.setItem('prefs', JSON.stringify(p)); localStorage.setItem('tour-seen', '1'); }, m.prefs);
    await page.goto('./');
    await audit(page);
  });
}

test('painel de acessibilidade aberto sem violações', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('tour-seen', '1'));
  await page.goto('./');
  await page.getByRole('button', { name: /Acessibilidade/ }).click();
  await expect(page.getByRole('dialog', { name: 'Acessibilidade' })).toBeVisible();
  await audit(page);
});

for (const path of ['./en/', './es/']) {
  test(`versão ${path} sem violações de acessibilidade`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('tour-seen', '1'));
    await page.goto(path);
    await audit(page);
  });
}

for (const path of ['./curriculo/', './en/curriculo/']) {
  test(`currículo para impressão sem violações (${path})`, async ({ page }) => {
    await page.goto(path);
    await audit(page);
  });
}

for (const m of modes.slice(0, 2)) {
  test(`GitHub ao vivo e galeria do SIMAD sem violações (${m.name})`, async ({ page }) => {
    await page.addInitScript((p) => { localStorage.setItem('prefs', JSON.stringify(p)); localStorage.setItem('tour-seen', '1'); }, m.prefs);
    await page.route('https://api.github.com/**', (r) => r.fulfill({ status: 403, body: '{}' }));
    await page.goto('./');
    await page.locator('#ghLive').click();
    await expect(page.locator('#ghPanel [data-gh-langs] li').first()).toBeVisible();
    await audit(page);
    await page.locator('#projetos [data-filter="todos"]').click();
    await page.locator('#pesquisa [data-open="dlg-simad"]').click();
    await expect(page.locator('#dlg-simad .g-thumb').first()).toBeVisible();
    await audit(page);
    await page.locator('#dlg-simad .g-thumb').nth(1).click();
    await expect(page.locator('#lightbox')).toBeVisible();
    await audit(page);
  });
}
