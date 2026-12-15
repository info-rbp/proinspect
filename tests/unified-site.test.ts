import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SERVICE_SEEDS } from '../packages/service-catalogue/index.ts';
import { ENGAGEMENTS, GUIDES } from '../packages/marketing/content.ts';
import { isPublicSitePath, shouldIndexPublicPage } from '../apps/platform/app/lib/public-routes.ts';
// @ts-expect-error Cloudflare deployment utility is intentionally plain JavaScript.
import { directConfiguration } from '../scripts/deploy/prepare-direct.mjs';

const source = (file: string) => readFileSync(file, 'utf8');

test('the platform keeps shared public routes and the prelaunch homepage while the independent marketing home remains available', () => {
  const routes = source('apps/platform/app/routes.ts');
  assert.match(routes, /layout\('routes\/public-layout\.tsx'/);
  assert.match(routes, /index\('routes\/prelaunch\.tsx'\)/);
  assert.match(source('apps/platform/app/routes/prelaunch.tsx'),/import LegacyHome from '\.\.\/\.\.\/\.\.\/marketing\/app\/routes\/home'/);
  assert.match(source('apps/marketing/app/routes.ts'),/index\('routes\/home\.tsx'\)/);
  for (const file of ['services', 'service', 'sector-redirect', 'content', 'resources', 'information','roomshare','website-subscriptions'])
    assert.ok(routes.includes(`../../marketing/app/routes/${file}.tsx`), file);
  assert.match(routes, /route\('contact', 'routes\/public-contact\.tsx'\)/);
  assert.match(routes, /route\('signin', 'routes\/signin\.tsx'\)/);
  assert.match(routes, /route\('workspaces', 'routes\/workspaces\.tsx'\)/);
  assert.match(routes, /route\('w\/:kind\/:scopeId'/);
  assert.equal(SERVICE_SEEDS.length, 23);
  for (const service of SERVICE_SEEDS) assert.ok(isPublicSitePath(`/services/${service.id}`), service.id);
  for (const model of Object.keys(ENGAGEMENTS)) assert.ok(isPublicSitePath(`/how-we-work/${model}`));
  for (const guide of Object.keys(GUIDES)) assert.ok(isPublicSitePath(`/resources/${guide}`));
});

test('public marketing pages are indexable only on the canonical domain, private pages never are', () => {
  for (const publicPath of ['/', '/services', '/contact', '/services/routine-inspection',
    '/co-living', '/how-it-works', '/resources', '/resources/pre-vacate-vs-final',
    '/why-proinspect', '/sitemap.xml', '/robots.txt']) {
    assert.equal(isPublicSitePath(publicPath), true, publicPath);
    assert.equal(shouldIndexPublicPage(publicPath, 'https://proinspect.systems', 'production'), true);
    assert.equal(shouldIndexPublicPage(publicPath, 'https://some-preview.workers.dev', 'production'), false);
    assert.equal(shouldIndexPublicPage(publicPath, 'https://proinspect.systems', 'local'), false);
  }
  assert.equal(isPublicSitePath('/sectors/strata-building'), true);
  assert.equal(shouldIndexPublicPage('/sectors/strata-building', 'https://proinspect.systems', 'production'), false);
  // The drafts are public pages but must never be indexed until formally approved.
  for (const draft of ['/privacy', '/terms']) {
    assert.equal(isPublicSitePath(draft), true);
    assert.equal(shouldIndexPublicPage(draft, 'https://proinspect.systems', 'production'), false);
  }
  for (const privatePath of ['/signin', '/signup', '/start', '/auth/complete', '/account', '/onboarding',
    '/book/routine-inspection', '/w/landlord/abc', '/workspaces', '/client', '/api/session']) {
    assert.equal(isPublicSitePath(privatePath), false, privatePath);
    assert.equal(shouldIndexPublicPage(privatePath, 'https://proinspect.systems', 'production'), false);
  }
});

test('the existing unified Worker remains compatible with Contact Us and the independent website', () => {
  const wrangler = JSON.parse(source('apps/platform/wrangler.jsonc'));
  const connected = directConfiguration(wrangler, {appOrigin: 'https://proinspect.systems'}).env.connected;
  assert.equal(connected.name, 'proinspect-platform');
  assert.equal(connected.vars.APP_ENV, 'production');
  assert.equal(connected.vars.APP_ORIGIN, 'https://proinspect.systems');
  assert.equal(connected.vars.MARKETING_ORIGIN, connected.vars.APP_ORIGIN);
  assert.equal(connected.vars.PLATFORM_ORIGIN, connected.vars.APP_ORIGIN);
  assert.ok(JSON.parse(source('config/environment.json')).variables.MARKETING_TURNSTILE_SITE_KEY.targets.includes('platform'));
  assert.equal(connected.r2_buckets.find((b: {binding: string}) => b.binding === 'RESTRICTED_DOCUMENTS')?.bucket_name,
    'proinspect-platform-restricted-documents');
  const publicLayout = source('apps/platform/app/routes/public-layout.tsx');
  assert.match(publicLayout, /appOrigin: ''/);
  assert.match(publicLayout, /<MarketingHeader appOrigin=\{appOrigin\}/);
  const chrome = source('apps/marketing/app/components/site-chrome.tsx');
  assert.match(chrome, /PUBLIC_NAVIGATION/);
  assert.match(chrome, /PUBLIC_NAVIGATION\.filter\(\(?item\)?\s*=>\s*item\.href\s*!==\s*'\/contact'\)/);
  assert.match(chrome, /navItems\.map/);
  assert.match(chrome, /to="\/contact">\s*Contact Us/);
  assert.match(chrome, /WEBSITE_PRIMARY/);
  assert.match(chrome, /const children = standalone \? undefined : SECONDARY_NAVIGATION/);
  assert.match(chrome, /href="\/client">\s*Sign In \/ Sign Up/);
  const preview=JSON.parse(source('apps/marketing/wrangler.jsonc')).env['website-preview'];
  assert.equal(preview.name,'proinspect-website');
  assert.notEqual(preview.vars.APP_ORIGIN,connected.vars.APP_ORIGIN);
  assert.equal(preview.vars.APP_ENV,'staging');
  const staging=wrangler.env.staging;
  assert.equal(preview.vars.PLATFORM_ORIGIN,staging.vars.APP_ORIGIN);
  assert.notEqual(preview.vars.PLATFORM_ORIGIN,connected.vars.APP_ORIGIN);
  assert.equal(staging.vars.APP_ENV,'staging');
  assert.equal(staging.vars.STRIPE_PAYMENTS_ENABLED,'false');
  assert.notEqual(staging.d1_databases[0].database_name,connected.d1_databases[0].database_name);
  assert.ok(!preview.d1_databases&&!preview.r2_buckets&&!preview.queues&&!preview.durable_objects);
  assert.ok(!preview.route&&!preview.routes);
  assert.equal(preview.vars.PCR_LAUNCH_ENABLED,'false');
});

test('the original contact form uses a signed in-process receiver instead of a second Worker', () => {
  const contact = source('apps/platform/app/routes/public-contact.tsx');
  assert.match(contact, /submitContact\(args, async/);
  assert.match(contact, /receiveEnquiry\(env, new Request/);
  assert.match(contact, /export \{ default, loader, meta \}/);
  const marketingAction = source('apps/marketing/app/routes/contact.tsx');
  assert.match(marketingAction, /enquirySchema\.safeParse/);
  assert.match(marketingAction, /signEnquiry\(/);
  assert.match(marketingAction, /Turnstile/);
  assert.match(marketingAction, /reloadDocument/); // Native form submits on the same origin.
  assert.match(marketingAction, /export const action = submitContact/);
});


test('unified worker preserves browser POST origin for marketing forms without leaking account paths', () => {
  const sourceText = source('apps/platform/worker/app.ts');
  assert.match(sourceText, /headers\.set\('Referrer-Policy', 'strict-origin'\)/);
  assert.doesNotMatch(sourceText, /headers\.set\('Referrer-Policy', 'no-referrer'\)/);
  // Referrer-Policy: no-referrer forces Chromium navigation POSTs to send
  // Origin: null; React Router rejects those form submissions before action().
  // strict-origin sends only the origin and keeps the framework's CSRF checks intact.
  assert.match(source('apps/marketing/app/routes/contact.tsx'), /<Form method=\"post\" reloadDocument/);
});
