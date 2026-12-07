import { expect, test } from '@playwright/test';

const pages = [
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

test('no internal link is broken', async ({ page, request, baseURL }) => {
  const internal = new Set<string>();

  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((anchors) =>
        anchors.map(
          (anchor) =>
            new URL(anchor.getAttribute('href') ?? '', document.baseURI).href,
        ),
      );
    for (const href of hrefs) {
      if (href.startsWith(baseURL!)) internal.add(href.split('#')[0]);
    }
  }

  expect(internal.size).toBeGreaterThan(10);
  for (const url of internal) {
    const response = await request.get(url);
    expect(response.status(), url).toBe(200);
  }
});

// External sites rate-limit and block automated requests, so only a definite
// "gone" answer fails the build.
test('no external link is dead', async ({ page, request, baseURL }) => {
  test.slow();
  const external = new Set<string>();

  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href^="http"]')
      .evaluateAll((anchors) =>
        anchors.map(
          (anchor) =>
            new URL(anchor.getAttribute('href') ?? '', document.baseURI).href,
        ),
      );
    for (const href of hrefs) {
      if (!href.startsWith(baseURL!)) external.add(href.split('#')[0]);
    }
  }

  const dead: string[] = [];
  await Promise.all(
    [...external].map(async (url) => {
      try {
        const response = await request.get(url, {
          timeout: 20_000,
          maxRedirects: 5,
        });
        if ([404, 410].includes(response.status())) dead.push(url);
      } catch {
        // Timeouts and connection resets are not evidence the link is dead.
      }
    }),
  );
  expect(dead).toEqual([]);
});
