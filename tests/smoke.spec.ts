import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

// Smoke tests for the built site. They catch a build that "succeeds" but ships
// broken pages: runtime JS errors, missing assets, an empty provider table, or
// JSON downloads that drift from data/. Run with `npm run test:smoke` after
// `npm run build`.

type Provider = { id: string; name: string };
const providers: Provider[] = JSON.parse(readFileSync('data/providers.json', 'utf8'));
const history: unknown[] = JSON.parse(readFileSync('data/history.json', 'utf8'));

// Pages that must always exist, with text that must appear in their <main>
// (the page's <h1>, or the home page's lede, which has no <h1>). Every page in
// the sitemap is also checked.
const REQUIRED_PAGES: Record<string, { h1?: string; text?: string }> = {
  '/': { text: 'We think a public, cited record' },
  '/about/': { h1: 'Why this exists' },
  '/methodology/': { h1: 'Methodology' },
  '/data/': { h1: 'Data' },
  '/changes/': { h1: 'Changes' },
};

/** Fails the test on uncaught exceptions, console errors and failed same-origin requests. */
function watchForErrors(page: Page, baseURL: string) {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  page.on('requestfailed', (req) => {
    if (req.url().startsWith(baseURL)) errors.push(`request failed: ${req.url()} (${req.failure()?.errorText})`);
  });
  page.on('response', (res) => {
    if (res.url().startsWith(baseURL) && res.status() >= 400) errors.push(`HTTP ${res.status()}: ${res.url()}`);
  });
  return errors;
}

async function sitemapPaths(request: import('@playwright/test').APIRequestContext) {
  const res = await request.get('/sitemap.xml');
  expect(res.ok()).toBeTruthy();
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

test('sitemap lists every required page', async ({ request }) => {
  const paths = await sitemapPaths(request);
  for (const path of Object.keys(REQUIRED_PAGES)) expect(paths).toContain(path);
});

for (const [path, { h1, text }] of Object.entries(REQUIRED_PAGES)) {
  test(`${path} renders without errors`, async ({ page, baseURL }) => {
    const errors = watchForErrors(page, baseURL!);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    // Scoped to <main> so the header nav links ("Data", "Changes", ...) can't satisfy it.
    const main = page.locator('main');
    if (h1) await expect(main.getByRole('heading', { level: 1, name: h1, exact: true })).toBeVisible();
    if (text) await expect(main.getByText(text)).toBeVisible();
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });
}

test('every sitemap page loads without errors', async ({ page, request, baseURL }) => {
  const errors = watchForErrors(page, baseURL!);
  for (const path of await sitemapPaths(request)) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await page.waitForLoadState('networkidle');
  }
  expect(errors).toEqual([]);
});

test('internal links resolve', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of await sitemapPaths(request)) {
    await page.goto(path);
    const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')!));
    for (const href of hrefs) seen.add(href.split('#')[0]);
  }
  for (const href of seen) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test('home lists every provider', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) {
    const cards = page.locator('main article');
    await expect(cards).toHaveCount(providers.length);
    for (const p of providers) {
      await expect(cards.getByRole('heading', { level: 2, name: p.name, exact: true })).toBeVisible();
    }
  } else {
    const rows = page.locator('tr.provider-row');
    await expect(rows).toHaveCount(providers.length);
    for (const p of providers) await expect(page.locator(`tr[data-provider="${p.id}"]`)).toContainText(p.name);
  }
});

test('clicking a provider row opens its details', async ({ page, isMobile, baseURL }) => {
  test.skip(isMobile, 'the table is desktop-only; mobile shows cards');
  const errors = watchForErrors(page, baseURL!);
  await page.goto('/');
  const id = providers[0].id;
  const detail = page.locator(`tr[data-provider-detail="${id}"]`);
  await expect(detail).toBeHidden();
  await page.locator(`tr[data-provider="${id}"]`).click();
  await expect(detail).toBeVisible();
  await expect(detail.getByRole('link', { name: /Status history/ })).toHaveAttribute('href', `/changes#${id}`);
  expect(errors).toEqual([]);
});

test('/changes has a section for every provider', async ({ page }) => {
  await page.goto('/changes/');
  for (const p of providers) await expect(page.locator(`section#${p.id}`)).toContainText(p.name);
});

test('/data lists every provider', async ({ page }) => {
  await page.goto('/data/');
  for (const p of providers) await expect(page.getByRole('heading', { name: p.name, exact: true })).toBeVisible();
});

test('JSON downloads match the dataset', async ({ request }) => {
  const prov = await request.get('/data/providers.json');
  expect(prov.ok()).toBeTruthy();
  expect(await prov.json()).toEqual(providers);
  const hist = await request.get('/data/history.json');
  expect(hist.ok()).toBeTruthy();
  expect(await hist.json()).toEqual(history);
});
