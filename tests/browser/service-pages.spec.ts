import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { SECONDARY_NAVIGATION, PUBLIC_NAVIGATION } from '../../packages/marketing/public-navigation';
import { SERVICE_SEEDS } from '../../packages/service-catalogue/index';

test.beforeEach(async ({ request }) => {
  // Browser fixtures must never exercise the connected production environment.
  const response = await request.get('/api/health');
  expect(response.ok()).toBe(true);
  expect((await response.json()).environment).toBe('local');
});

const pages = [
  '/',
  '/residential',
  '/commercial',
  '/co-spaces',
  '/maintenance',
  '/tenants',
  '/leasing',
  '/modular',
  '/construction',
  '/subscriptions',
  '/information',
  '/co-spaces/co-working',
  '/residential/services/property-inspections',
  '/services/property-condition-report',
  '/services/routine-inspection',
];
for (const width of [390, 1440]) {
  for (const path of pages) {
    test(`${path} has accessible content, working imagery and no overflow at ${width}px`, async ({
      page,
    }, info) => {
      await page.setViewportSize({ width, height: 900 });
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('requestfailed', (request) => {
        if (request.resourceType() === 'script' && request.failure()?.errorText !== 'net::ERR_ABORTED')
          errors.push('Script request failed: ' + request.url() + ' (' + request.failure()?.errorText + ')');
      });
      page.on('response', (response) => {
        if (response.request().resourceType() === 'script' && response.status() >= 400)
          errors.push('Script response ' + response.status() + ': ' + response.url());
      });
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toHaveCount(1);
      for (const img of await page.locator('main img').all()) {
        await img.scrollIntoViewIfNeeded();
        await expect
          .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
          .toBe(true);
        await img.evaluate((el: HTMLImageElement) => el.decode());
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2),
      ).toBe(true);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      await info.attach('accessibility', {
        body: JSON.stringify(result.violations, null, 2),
        contentType: 'application/json',
      });
      expect(result.violations).toEqual([]);
      expect(errors).toEqual([]);
      await page.screenshot({
        path: `artifacts/service-enhancements/${info.project.name}-${path.slice(1).replaceAll('/', '-') || 'home'}-${width}.png`,
        fullPage: true,
      });
    });
  }
}

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`secondary navigation supports keyboard, focus return and dismissal at ${width}px`, async ({
    page,
    browserName,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/residential');
    // Wait for hydration before exercising React event handlers.
    await expect(page.locator('main h1')).toBeVisible();
    const mobile = width < 1024;
    const menu = page.locator('.marketing-menu');
    if (mobile) await menu.locator('summary').click();
    const nav = page.locator(mobile ? '.marketing-menu nav' : '.mkt-site-links');
    await expect(nav.getByRole('link', { name: 'Residential', exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
    const toggle = nav.locator('button[aria-label="Residential pages"]');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    // macOS Safari uses Option-Tab to include links with its default keyboard preference.
    await page.keyboard.press(
      browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab',
    );
    await expect(
      nav.getByRole('link', { name: 'Residential services', exact: true }),
    ).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await page.keyboard.press('ArrowDown');
    await expect(
      nav.getByRole('link', { name: 'Residential services', exact: true }),
    ).toBeFocused();
    await page.keyboard.press('Escape');
    for (const button of await nav.getByRole('button').all()) {
      await button.click();
      const id = await button.getAttribute('aria-controls');
      const submenu = page.locator('#' + id);
      await expect(submenu).toBeVisible();
      const box = await submenu.boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
      await page.keyboard.press('Escape');
    }
    await expect(nav.getByRole('button', { name: 'Modular pages' })).toHaveCount(1);
    await expect(nav.getByRole('button', { name: 'Construction pages' })).toHaveCount(0);
    await toggle.click();
    await page.mouse.click(5, 200);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    if (mobile) {
      await expect(menu).not.toHaveAttribute('open', '');
      await menu.locator('summary').click();
    }
    const tenantToggle = nav.locator('button[aria-label="Tenants pages"]');
    await tenantToggle.click();
    await nav.getByRole('link', { name: 'Maintenance and urgent assistance', exact: true }).click();
    await expect(page).toHaveURL(/\/tenants#maintenance-help$/);
    await expect(tenantToggle).toHaveAttribute('aria-expanded', 'false');
    if (mobile) await expect(menu).not.toHaveAttribute('open', '');
    const heading = page.locator('#maintenance-help h2');
    await expect(heading).toBeVisible();
    await expect.poll(async () => (await heading.boundingBox())!.y).toBeGreaterThan(105);
  });
}

test('all secondary destinations resolve and in-page targets exist', async ({ page, request }) => {
  for (const item of Object.values(SECONDARY_NAVIGATION).flat()) {
    const response = await request.get(item.href);
    expect(response.status(), item.href).toBe(200);
    if (item.href.includes('#')) {
      await page.goto(item.href);
      await expect(page.locator('#' + item.href.split('#')[1])).toHaveCount(1);
    }
  }
});

test('public service pages preserve terms, enquiry-only offers and private tenant entry', async ({
  page,
}) => {
  await page.goto('/residential');
  await expect(page.locator('#residential-services .pi-solution-tile')).toHaveCount(8);
  await expect(
    page.getByRole('link', { name: 'Explore Tailored Property Solutions' }),
  ).toHaveAttribute('href', '/residential/services/other-property-support');
  await expect(page.locator('#subscription-support')).toContainText(
    '$275.00/property',
  );
  await expect(page.locator('#subscription-support')).toContainText(
    'must be agreed before engagement',
  );
  await expect(page.locator('#subscription-support')).toContainText('Existing agreements retain their own terms.');
  await expect(page.locator('#subscription-support')).not.toContainText('AUD $50 + GST per week per property');
  await page.goto('/subscription-terms');
  await expect(page.locator('main')).toContainText('24-month initial term');
  await expect(page.locator('main')).toContainText('Existing signed agreements are not amended');
  await page.goto('/commercial');
  await expect(page.locator('main')).toContainText('not currently available booking products');
  await expect(page.locator('main a[href*="book"], main a[href*="checkout"]')).toHaveCount(0);
  await page.goto('/co-spaces');
  await expect(page.getByRole('link', { name: 'Explore Co-Living solutions' })).toHaveAttribute(
    'href',
    '/co-living',
  );
  await expect(page.getByRole('link', { name: 'Explore Co-Working solutions' })).toHaveAttribute(
    'href',
    '/co-spaces/co-working',
  );
  await page.goto('/maintenance');
  await expect(page.locator('#property-care-process')).toContainText(
    'You approve the quote before expenditure',
  );
  await expect(page.locator('#property-care-process')).toContainText(
    'no automatic spending allowance',
  );
  await page.goto('/tenants');
  await expect(page.locator('#tenant-actions .pi-solution-tile')).toHaveCount(6);
  await expect(page.locator('#maintenance-help')).toContainText(
    'not an emergency reporting service',
  );
  await expect(page.locator('main')).toContainText('Signing up alone does not grant access');
  await expect(page.locator('main form, main input[type="file"]')).toHaveCount(0);
});


const bands = ['service-hero','purpose-and-scope','documented-outcome','delivery-and-preparation','guidance-and-related-services','booking-and-conversion'];

test('all eligible individual service details use the six-band design contract and preserve service-specific enquiry intent', async ({ page }) => {
  test.setTimeout(150000);
  await page.setViewportSize({ width: 390, height: 900 });
  for (const service of SERVICE_SEEDS.filter(s => s.sectors.includes('residential'))) {
    const path = '/services/' + service.id;
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    const detail = page.locator('[data-public-page="service-detail"]');
    await expect(detail.getByRole('heading', { level: 1 })).toHaveText(service.name);
    expect(await detail.locator(':scope > [data-public-band]').evaluateAll(nodes => nodes.map(n => n.getAttribute('data-public-band'))), path).toEqual(bands);
    const hero = detail.locator('[data-public-band="service-hero"]');
    await expect(hero.getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href','/contact?service=' + service.id);
    await expect(hero).toContainText('does not reserve an appointment');
    const end = detail.locator('[data-public-band="booking-and-conversion"]');
    await expect(end.getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href','/contact?service=' + service.id);
    await expect(end).toContainText('Creating a free account does not activate a paid subscription.');
    await expect(detail.locator('form, input[type="file"], a[href*="/checkout"]')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), path).toBe(true);
  }
});

test('PCR has service-specific scope, labelled evidence, preparation and related routes', async ({ page, request }) => {
  await page.setViewportSize({width:320,height:900});
  await page.goto('/services/property-condition-report');
  const scope = page.locator('#service-scope');
  await expect(scope).toContainText('room-by-room observations');
  await expect(scope).toContainText('hidden defects');
  await expect(scope).toContainText('automatic statutory service');
  await expect(scope).toContainText('approved applicable template');
  await expect(page.locator('.pi-pcr-preview')).toContainText('Synthetic demonstration — not an issued PCR, genuine customer record or approved statutory form.');
  await expect(page.locator('.pi-pcr-preview')).toContainText('Sample photograph area');
  await expect(page.locator('#service-process .pi-process-list li')).toHaveCount(4);
  await expect(page.locator('#service-process')).toContainText('tenant response');
  const question=page.locator('#service-guidance details').filter({hasText:'Does a PCR decide responsibility or a bond deduction?'});
  await question.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(question).toHaveAttribute('open','');
  await expect(question).toContainText('does not determine legal responsibility');
  for(const path of ['/services/routine-inspection','/services/final-exit-inspection','/services/key-handover-collection']) {
    await expect(page.locator('#service-guidance a[href="'+path+'"]')).toHaveCount(1);
    expect((await request.get(path)).status(),path).toBe(200);
  }
  await expect(page.getByRole('navigation',{name:'Breadcrumb'}).getByRole('link',{name:'Inspections',exact:true})).toHaveAttribute('href','/services/category/inspections');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
  // Public enquiry replaces promotional account acquisition; direct operational booking remains available.
  await page.locator('[data-public-band="service-hero"]').getByRole('link',{name:'Contact Us'}).click();
  await expect(page).toHaveURL(/\/contact\?service=property-condition-report$/);
  await page.goto('/book/property-condition-report');
  await expect(page.getByRole('heading',{name:'Book using your ProInspect account'})).toBeVisible();
});

test('primary design keeps public page boundaries, genuine listings and proposed subscription disclosures', async ({ page, request }) => {
  test.setTimeout(120000);
  for (const entry of PUBLIC_NAVIGATION.filter(n=>n.href!=='/contact')) {
    const response=await request.get(entry.href);
    expect(response.status(),entry.href).toBe(200);
    const html=await response.text();
    expect(html,entry.href).toContain('pi-editorial-hero');
    expect(html,entry.href).toContain('mkt-final-cta');
  }
  for (const path of ['/commercial','/construction','/modular','/co-spaces/co-working']) {
    await page.goto(path);
    await expect(page.locator('main a[href^="/book"], main a[href*="/checkout"], main form')).toHaveCount(0);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/);
  }
  await page.goto('/subscriptions');
  await expect(page.locator('.pi-website-plan-grid .pi-plan-card')).toHaveCount(3);
  await expect(page.locator('main')).toContainText('$275.00/property');
  await expect(page.locator('main')).toContainText('$110.00/room');
  await expect(page.locator('main')).toContainText('must be agreed before engagement');
  await expect(page.locator('main a[href^="/book"], main a[href*="/checkout"], main form')).toHaveCount(0);
  await page.goto('/leasing');
  await expect(page.getByRole('form',{name:'Search properties for lease'})).toBeVisible();
  await expect(page.getByRole('link',{name:'Resume an application',exact:true})).toHaveAttribute('href','/rental-application/recover');
  for (const path of ['/commercial/new','/commercial-application/session','/properties-for-lease/commercial','/construction/new'])
    expect((await request.get(path)).status(),path).toBe(410);
});

test('guide articles and legal drafts use reading layout without changing publication state',async({page,request})=>{
  await page.goto('/resources/routine-inspection-vs-pcr');
  await expect(page.locator('.pi-reading-column .pi-reading-section').first()).toBeVisible();
  await expect(page.locator('.pi-reading-column')).toContainText('Property Condition Report');
  await expect(page.locator('main a[href="/services/property-condition-report"]')).toHaveCount(1);
  const response=await request.get('/privacy');
  expect(response.headers()['x-robots-tag']).toContain('noindex');
  await page.goto('/privacy');
  await expect(page.locator('.pi-reading-column')).toBeVisible();
  await expect(page.getByText('Pre-release information')).toBeVisible();
  await expect(page.getByText(/Do not treat this review draft as an approved policy or a binding contract/)).toBeVisible();
});
