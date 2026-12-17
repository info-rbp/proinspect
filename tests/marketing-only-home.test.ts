import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('production homepage uses the shared marketing source, not the retired coming-soon route', () => {
  const routes = readFileSync('apps/platform/app/routes.ts', 'utf8');
  assert.match(routes, /index\('\.\.\/\.\.\/marketing\/app\/routes\/home\.tsx'\)/);
  assert.doesNotMatch(routes, /index\('routes\/prelaunch\.tsx'\)/);
  const layout = readFileSync('apps/platform/app/routes/public-layout.tsx', 'utf8');
  assert.match(layout, /MarketingHeader/);
  assert.match(layout, /MarketingFooter/);
  assert.doesNotMatch(layout, /showPrelaunch/);
});
test('the shared marketing homepage owns the final public SEO metadata', () => {
  const home = readFileSync('apps/marketing/app/routes/home.tsx', 'utf8');
  assert.match(home, /export const meta = \(\) => seo\(/);
  assert.match(home, /Explore ProInspect residential and commercial property services/);
});
