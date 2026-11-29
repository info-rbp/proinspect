import { test } from 'node:test';
import assert from 'node:assert/strict';
import { V2_PAGES,V2_ALIASES,V2_PRIMARY,v2ByRef,v2ReviewPath } from '../packages/marketing/public-sitemap-v2.ts';
import { V2_EDITORIAL } from '../packages/marketing/v2-editorial.ts';
test('V2 register has unique ids and routes, and every draft has relevant structured content',()=>{
 assert.equal(V2_PAGES.length,271);
 assert.equal(new Set(V2_PAGES.map(p=>p.ref)).size,V2_PAGES.length);
 assert.equal(new Set(V2_PAGES.map(p=>p.path)).size,V2_PAGES.length);
 for(const page of V2_PAGES){
  if(page.parent)assert.ok(v2ByRef(page.parent),page.ref);
  assert.ok(page.href.startsWith('/')&&!page.href.startsWith('//'),page.ref);
  if(page.mode==='alias')assert.ok(V2_PAGES.some(p=>p.path===page.href&&p.mode==='review'),page.ref);
 }
 const review=V2_PAGES.filter(p=>p.mode==='review');
 assert.equal(review.length,207);
 assert.deepEqual(Object.keys(V2_EDITORIAL).sort(),review.map(p=>p.ref).sort());
 assert.equal(new Set(review.map(p=>V2_EDITORIAL[p.ref].lead)).size,review.length);
 for(const p of review){
  const d=V2_EDITORIAL[p.ref];
  assert.ok(d.lead.length>=45&&d.activities.length>=3&&d.outcome.length>=25&&d.prepare.length>=25&&d.boundary.length>=25,p.ref);
  assert.ok(v2ReviewPath(p.path));
 }
 assert.equal(v2ByRef('12')?.href,'/contact');
 assert.ok(V2_PRIMARY.every(p=>p.type.startsWith('PT02')));
 assert.ok(V2_ALIASES.every(p=>p.path!==p.href));
});
