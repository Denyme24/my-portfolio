import { expect, test } from '@playwright/test';

const routes = [
  '/',
  '/work',
  '/work/3rvision-platform',
  '/work/openeverest-plugin-playground',
  '/work/adaptive-threat-modeler',
  '/work/brochure-generator-eks',
  '/open-source',
  '/writing',
  '/resume',
  '/contact',
];

test.describe('pages', () => {
  for (const route of routes) {
    test(`${route} renders with one h1 and no console errors`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });

      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  test('unknown routes return the 404 page', async ({ page }) => {
    const response = await page.goto('/does-not-exist');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'does not resolve',
    );
  });
});

test.describe('redirects from the previous site', () => {
  const redirects = [
    ['/projects', '/work'],
    ['/experience', '/#experience'],
    ['/achievements', '/#recognition'],
  ];
  for (const [from, to] of redirects) {
    test(`${from} goes to ${to}`, async ({ page, baseURL }) => {
      await page.goto(from);
      expect(page.url()).toBe(`${baseURL}${to}`);
    });
  }
});

test.describe('home page', () => {
  test('states the role and shows real contribution numbers', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveText(
      'Backend & infrastructure engineer.',
    );

    const table = page.getByRole('table');
    await expect(table.getByRole('row')).toHaveCount(7); // header + 6 projects
    for (const project of ['Antrea', 'Karmada', 'Cartography', 'OpenEverest']) {
      await expect(
        table.getByRole('rowheader').filter({ hasText: project }),
      ).toBeVisible();
    }

    // The hero tiles do not total up pull requests.
    await expect(page.locator('dl')).not.toContainText('pull requests');
  });

  test('content is in the HTML without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByRole('table')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Klugsys' })).toBeVisible();
    await context.close();
  });
});

test.describe('navigation', () => {
  test('header links reach each section', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await nav.getByRole('link', { name: 'open source' }).click();
    await expect(page).toHaveURL('/open-source');
    await expect(
      nav.getByRole('link', { name: 'open source' }),
    ).toHaveAttribute('aria-current', 'page');
  });

  test('long code lines do not widen a case study on a phone', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto('/work/3rvision-platform');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await context.close();
  });

  test('command palette opens with the keyboard and navigates', async ({
    page,
  }) => {
    await page.goto('/');
    await page.keyboard.press('ControlOrMeta+k');
    const input = page.getByPlaceholder('Jump to a page or run a command…');
    await expect(input).toBeVisible();
    await input.fill('3RVision');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/work/3rvision-platform');
  });

  test('doodle mode draws on the page and wipes clean', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Draw on the page' }).click();
    const tools = page.getByRole('toolbar', { name: 'Doodle tools' });
    await expect(tools).toBeVisible();
    await page.mouse.move(300, 300);
    await page.mouse.down();
    await page.mouse.move(420, 360, { steps: 5 });
    await page.mouse.up();
    const strokes = page.locator('svg.cursor-crosshair path');
    await expect(strokes).toHaveCount(1);
    await tools.getByRole('button', { name: 'wipe' }).click();
    await expect(strokes).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(tools).toBeHidden();
  });

  test('frames are drawn by hand once scripts run', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.locator('#open-source .card > svg.sk-svg[data-ready] path').first(),
    ).toBeAttached();
  });

  test('mobile menu opens and navigates', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page
      .locator('#mobile-nav')
      .getByRole('link', { name: 'writing' })
      .click();
    await expect(page).toHaveURL('/writing');
  });
});

test('canary diagram responds to its controls', async ({ page }) => {
  await page.goto('/work/3rvision-platform');
  const yaml = page.locator('pre').first();
  await expect(yaml).toContainText('weight: 90');

  await page.getByRole('slider').fill('30');
  await expect(yaml).toContainText('weight: 70');
  await expect(yaml).toContainText('weight: 30');

  await page.getByRole('button', { name: 'x-canary: true' }).click();
  await expect(yaml).toContainText('weight: 100');

  await page.getByRole('button', { name: 'strict mTLS' }).click();
  await expect(page.getByText('mode: DISABLE')).toBeVisible();
});

test.describe('contact API', () => {
  test('rejects a submission with missing fields', async ({ request }) => {
    const response = await request.post('/api/contact', {
      multipart: { name: 'Test', email: '', message: '' },
    });
    expect(response.status()).toBe(400);
  });

  test('rejects an invalid email address', async ({ request }) => {
    const response = await request.post('/api/contact', {
      multipart: {
        name: 'Test',
        email: 'not-an-email',
        message: 'A message that is long enough.',
      },
    });
    expect(response.status()).toBe(400);
  });

  test('swallows honeypot submissions without sending', async ({ request }) => {
    const response = await request.post('/api/contact', {
      multipart: {
        name: 'Bot',
        email: 'bot@example.com',
        message: 'Buy something, with enough characters.',
        company: 'Spam Ltd',
      },
    });
    expect(response.status()).toBe(200);
  });
});

test.describe('SEO', () => {
  test('metadata points at namanraj.dev', async ({ page, request }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Naman - Backend & Infra');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://namanraj.dev',
    );

    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).toContain('https://namanraj.dev/work/3rvision-platform');
    expect(sitemap).not.toContain('namanraj.tech');

    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('https://namanraj.dev/sitemap.xml');
  });

  test('social card image is generated', async ({ request }) => {
    const response = await request.get('/opengraph-image');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/png');
  });
});
