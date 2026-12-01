import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('tour-seen', '1'));
  await page.goto('./');
});

test('link "pular para o conteúdo" é o primeiro foco e leva ao conteúdo', async ({ page }) => {
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#conteudo')).toBeFocused();
});

test('aumentar o texto muda o tamanho da fonte e fica salvo', async ({ page }) => {
  const size = () => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  const before = await size();
  await page.getByRole('button', { name: /Acessibilidade/ }).click();
  await page.getByRole('button', { name: 'Aumentar texto' }).click();
  await expect(page.locator('#scaleValue')).toHaveText('113%');
  expect(await size()).toBeGreaterThan(before);
  await page.reload();
  expect(await size()).toBeGreaterThan(before);
});

test('alto contraste liga e desliga pelo painel', async ({ page }) => {
  await page.getByRole('button', { name: /Acessibilidade/ }).click();
  const sw = page.getByRole('switch', { name: /Alto contraste/ });
  await sw.click();
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-contrast', 'high');
  await page.getByRole('button', { name: 'Restaurar padrão' }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-contrast', 'high');
});

test('Esc fecha o painel e devolve o foco ao botão', async ({ page }) => {
  const opener = page.getByRole('button', { name: /Acessibilidade/ });
  await opener.click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Acessibilidade' })).toBeHidden();
  await expect(opener).toBeFocused();
});

for (const where of ['#projetos', '#pesquisa']) {
  test(`estudo de caso do SIMAD abre de ${where} e devolve o foco`, async ({ page }) => {
    const card = page.locator(`${where} [data-open="dlg-simad"]`);
    await card.click();
    const dlg = page.getByRole('dialog', { name: 'SIMAD' });
    await expect(dlg).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dlg).toBeHidden();
    await expect(card).toBeFocused();
  });
}

test('filtro de projetos mostra só a área escolhida', async ({ page }) => {
  await page.getByRole('button', { name: 'Design', exact: true }).click();
  await expect(page.locator('#projList .item:not([hidden])')).toHaveCount(5);
});

test('projetos mostram 5 por página e a paginação leva ao restante', async ({ page }) => {
  const visible = page.locator('#projList .item:not([hidden]):not([data-page-hidden])');
  await expect(visible).toHaveCount(5);
  const pager = page.getByRole('navigation', { name: 'Páginas de projetos' });
  await pager.getByRole('button', { name: 'Página 2' }).click();
  await expect(visible).toHaveCount(1);
  await expect(pager.getByRole('button', { name: 'Página 2' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('button', { name: 'Design', exact: true }).click();
  await expect(visible).toHaveCount(5);
  await expect(pager).toBeHidden();
});

test('tour percorre os 4 passos e fecha', async ({ page }) => {
  await page.locator('[data-tour-start]').first().click();
  for (let i = 1; i <= 4; i++) {
    await expect(page.locator('#tourStep')).toHaveText(`Passo ${i} de 4`);
    await page.locator('#tourNext').click();
  }
  await expect(page.locator('#tour')).toBeHidden();
  // terminou: volta para o topo
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
});

test('no celular a barra de abas aparece e a Carreira tem abas', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular');
  await expect(page.getByRole('navigation', { name: 'Navegação principal' })).toBeVisible();
  await page.getByRole('tab', { name: 'Trilha e habilidades' }).click();
  await expect(page.locator('[data-tour="trilha"]')).toBeVisible();
  await expect(page.locator('#panel-exp')).toBeHidden();
});

for (const file of ['curriculo-leticia-brondi.pdf', 'cv-leticia-brondi-en.pdf', 'cv-leticia-brondi-es.pdf']) {
  test(`PDF do currículo existe (${file})`, async ({ request }) => {
    const res = await request.get(file);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('pdf');
  });
}

test('versões em inglês e espanhol têm idioma e textos próprios', async ({ page }) => {
  await page.goto('./en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Letícia Brondi');
  await expect(page.getByText('Available for junior roles')).toBeVisible();
  await page.goto('./es/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByText('Disponible para puestos junior')).toBeVisible();
});

test('seletor de idioma leva para a versão em inglês', async ({ page, isMobile }) => {
  if (isMobile) {
    await page.getByRole('button', { name: /Idioma/ }).click();
    await page.locator('#langMenu').getByRole('link', { name: 'English' }).click();
  } else {
    await page.getByRole('navigation', { name: 'Idioma' }).getByRole('link', { name: 'English' }).click();
  }
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('mini detector marca medicamento e efeito com o termo padrão', async ({ page }) => {
  await expect(page.locator('[data-detector] textarea')).toHaveCount(0);
  const list = page.locator('[data-list] li');
  await expect(list.nth(0)).toContainText('dipirona');
  await expect(list.nth(1)).toContainText('Náusea');
  await page.getByRole('group', { name: 'Escolha um relato' }).getByRole('radio').nth(2).check();
  await expect(list).toHaveCount(3);
  await expect(list.nth(0)).toContainText('amoxicilina');
  await expect(list.nth(2)).toContainText('Prurido');
  await expect(page.locator('[data-detector] [data-status]')).toHaveText('3 item(ns) encontrado(s)');
});

test('GitHub ao vivo troca a lista pelo painel e um filtro volta para os projetos', async ({ page }) => {
  await page.route('https://api.github.com/**', (r) => r.fulfill({ status: 403, body: '{}' })); // força o plano B
  const live = page.locator('#ghLive');
  await live.click();
  await expect(live).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#ghPanel')).toBeVisible();
  await expect(page.locator('#projList')).toBeHidden();
  await expect(page.locator('#ghPanel [data-gh-list] li').first()).toBeVisible();
  await expect(page.locator('[data-gh-state]')).toHaveAttribute('data-mode', 'snapshot');
  await page.locator('#projetos [data-filter="todos"]').click();
  await expect(live).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#ghPanel')).toBeHidden();
  await expect(page.locator('#projList')).toBeVisible();
});

test('GitHub ao vivo mostra commits buscados na hora', async ({ page }) => {
  await page.route('https://api.github.com/**', (r) => r.fulfill({ json: [
    { author: { login: 'leticiabrondi' }, commit: { message: 'novo portfólio em Astro\n\ndetalhes', author: { date: new Date().toISOString() } }, html_url: 'https://github.com/x' },
    { author: { login: 'colega' }, commit: { message: 'commit de outra pessoa', author: { date: new Date().toISOString() } }, html_url: 'https://github.com/y' }
  ] }));
  await page.locator('#ghLive').click();
  await expect(page.locator('[data-gh-state]')).toHaveAttribute('data-mode', 'live');
  await expect(page.locator('#ghPanel')).toContainText('novo portfólio em Astro');
  await expect(page.locator('#ghPanel')).not.toContainText('commit de outra pessoa');
  await expect(page.locator('[data-gh-last]')).toContainText('Último commit');
});
