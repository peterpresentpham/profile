import { expect, test } from '@playwright/test';

const ORIGIN = 'https://peter-present.xyz';

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager/, (r) => r.abort());
});

test('home lists the work and links every case study', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Phạm Hồng Phúc');
  await expect(page.locator('#work')).toBeVisible();
  const studies = page.getByRole('link', { name: 'Read the case study →' });
  expect(await studies.count()).toBeGreaterThanOrEqual(2);
  for (const href of await studies.evaluateAll((e) => e.map((a) => a.getAttribute('href')!))) {
    const res = await page.request.get(href);
    expect(res.ok(), href).toBe(true);
  }
});

test('home does not scroll sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const over = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(over).toBeLessThanOrEqual(1);
});

test('a case study has its own canonical and title', async ({ page }) => {
  await page.goto('/work/recovery-wallet');
  await expect(page.locator('h1')).toContainText('Wallet recovery');
  expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe(
    `${ORIGIN}/work/recovery-wallet`
  );
  await expect(page).toHaveTitle(/Peter Present/);
});

test('unknown case studies are a 404', async ({ request }) => {
  expect((await request.get('/work/no-such-project')).status()).toBe(404);
});

test('the room lives at /legacy and is linked from the home page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Step into the room →' }).click();
  await expect(page).toHaveURL(/\/legacy$/);
  await expect(page.locator('.hot').first()).toBeAttached();
  expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe(`${ORIGIN}/legacy`);
});

test('every portfolio page has its own social image, and it is a PNG', async ({
  page,
  request,
}) => {
  for (const [path, img] of [
    ['/', '/og/home'],
    ['/work/decipher', '/og/decipher'],
  ]) {
    await page.goto(path);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(og, path).toContain(img);
    const res = await request.get(img);
    expect(res.ok(), img).toBe(true);
    expect(res.headers()['content-type']).toContain('image/png');
  }
});

test('the Vietnamese pages mirror the English ones and link back', async ({ page }) => {
  for (const path of ['', '/work/recovery-wallet']) {
    await page.goto(`/vi${path}`);
    await expect(page.locator('.pf')).toHaveAttribute('lang', 'vi');
    expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe(
      `${ORIGIN}/vi${path}`
    );
    expect(await page.locator('link[hreflang="en"]').getAttribute('href')).toBe(ORIGIN + path);
    await page.getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL(new RegExp(`${path || '/'}$`));
    await expect(page.locator('.pf')).toHaveAttribute('lang', 'en');
  }
});
