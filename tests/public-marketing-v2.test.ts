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

import { V2_LAUNCH_PRIMARY,V2_LAUNCH_PAGES,v2LaunchChildren,isLaunchArchivedPath,isLaunchPage } from '../packages/marketing/public-sitemap-v2.ts';
test('residential launch retains archive and exposes only requested sections',()=>{
 assert.deepEqual(V2_LAUNCH_PRIMARY.map(p=>p.title),['Residential','Co-Living','Maintenance','Tenants','Leasing','Information']);
 assert.equal(V2_PAGES.length,271);
 assert.equal(V2_LAUNCH_PAGES.length,168);
 assert.ok(v2LaunchChildren('4').every(p=>p.ref!=='4.3'));
 for(const p of V2_PAGES.filter(p=>!isLaunchPage(p)))assert.ok(isLaunchArchivedPath(p.path),p.path);
 for(const p of V2_LAUNCH_PAGES)assert.ok(!isLaunchArchivedPath(p.path),p.path);
 for(const path of ['/residential/subscriptions','/subscription-terms','/rental-application/recover','/client','/signin'])assert.ok(!isLaunchArchivedPath(path),path);
});

import {V2_LAUNCH_ALIASES,v2LaunchByRef} from '../packages/marketing/public-sitemap-v2.ts';
test('Co-Living is the canonical launch section and old public URLs are compatible aliases',()=>{
 assert.equal(v2LaunchByRef('4')?.href,'/co-living');
 assert.equal(v2LaunchByRef('4.1')?.href,'/co-living/what-is-co-living');
 assert.equal(V2_LAUNCH_ALIASES.find(p=>p.path==='/co-spaces')?.href,'/co-living');
 for(const p of V2_LAUNCH_PAGES){
  assert.doesNotMatch(p.title,/co[- ]spaces?|co[- ]working/i,p.ref);
  assert.doesNotMatch(p.href,/co-spaces?|co-working/i,p.ref);
 }
 assert.ok(v2LaunchChildren('4').some(p=>p.ref==='4.2.1'));
 assert.ok(v2LaunchChildren('4').every(p=>p.ref!=='4.2'&&p.ref!=='4.3'));
 assert.equal(new Set(V2_LAUNCH_ALIASES.map(p=>p.path)).size,V2_LAUNCH_ALIASES.length);
 assert.equal(new Set(V2_LAUNCH_PAGES.filter(p=>p.mode==='review').map(p=>p.path)).size,V2_LAUNCH_PAGES.filter(p=>p.mode==='review').length);
});
