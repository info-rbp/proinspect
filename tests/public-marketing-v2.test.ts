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

import { WEBSITE_PRIMARY, WEBSITE_NEW_ROUTES, WEBSITE_SECONDARY, activeWebsiteCategory, isWebsiteArchivedPath } from '../packages/marketing/website-navigation.ts';
import { WEBSITE_PLANS, WEBSITE_INCLUSIONS, websitePrice, websiteIncome } from '../packages/marketing/website-plans.ts';
test('standalone marketing navigation and routes match the new scope without reopening archives',()=>{
 assert.deepEqual(WEBSITE_PRIMARY.map(p=>p.label),['Residential','Co-Living','RoomShare','Maintenance','Leasing','Subscriptions','Information','Contact Us']);
 assert.equal(new Set(WEBSITE_NEW_ROUTES).size,17);
 for(const path of WEBSITE_NEW_ROUTES){
  assert.equal(isWebsiteArchivedPath(path),false,path);
  assert.equal(isWebsiteArchivedPath(path+'.data'),false,path);
 }
 for(const p of V2_PAGES.filter(p=>!isLaunchPage(p)))if(!WEBSITE_NEW_ROUTES.includes(p.path))assert.equal(isWebsiteArchivedPath(p.path),true,p.path);
 for(const path of ['/commercial','/construction','/modular','/co-living/co-working','/subscriptions/unknown','/roomshare/unknown','/roomshare/overview']) assert.ok(isWebsiteArchivedPath(path),path);
 assert.equal(activeWebsiteCategory('/roomshare/pricing'),'/roomshare');
 assert.equal(activeWebsiteCategory('/subscriptions/compare'),'/subscriptions');
 assert.equal(activeWebsiteCategory('/tenants'),'/leasing');
 assert.equal(activeWebsiteCategory('/'),'/');
 assert.ok(WEBSITE_PRIMARY.every(p=>p.href.split('/').filter(Boolean).length===1),'primary items link only to top-level landing pages');
 for(const section of Object.values(WEBSITE_SECONDARY))for(const item of section)assert.equal(isWebsiteArchivedPath(item.href.split(/[?#]/)[0]),false,item.href);
});
test('fixed monthly prices, GST, annual totals and weekly equivalents are exact',()=>{
 assert.deepEqual(websitePrice('residential-outsourced',0),{monthlyEx:25000,monthlyInc:27500,annualEx:300000,annualInc:330000,weeklyEx:5769,weeklyInc:6346});
 assert.equal(websitePrice('co-living',6).monthlyEx,55000);
 assert.equal(websitePrice('co-living',6).annualInc,726000);
 assert.equal(websitePrice('roomshare',1).monthlyInc,11000);
 assert.equal(websitePrice('roomshare',3).annualEx,360000);
 assert.equal(Object.keys(WEBSITE_PLANS).length,3);
 assert.ok(WEBSITE_INCLUSIONS.every(group=>group.rows.every(row=>row.length===4)));
 assert.throws(()=>websitePrice('roomshare',0),RangeError);
 assert.throws(()=>websitePrice('co-living',1.5),RangeError);
});
test('accommodation projections use fixed fees independent of occupancy and deduct full owner-funded expenses',()=>{
 const example={plan:'co-living' as const,rooms:6,weeklyRoomRentCents:205000/6,parkingWeeklyCents:5000,weeklyOperatingCents:10000,annualUtilitiesCents:683408,annualInternetCents:100000,annualCleaningCents:200000,establishmentCents:2702500};
 const full=websiteIncome({...example,occupancyPercent:100});
 const partial=websiteIncome({...example,occupancyPercent:95});
 assert.equal(full.grossAnnual,10920000);
 assert.equal(partial.grossAnnual,10387000);
 assert.equal(full.fee.annualInc,726000);
 assert.equal(partial.fee.annualInc,full.fee.annualInc);
 assert.equal(partial.operating,1503408);
 assert.equal(partial.afterOperating,8157592);
 assert.equal(partial.firstYear,5455092);
 assert.equal(websiteIncome({...example,occupancyPercent:0,parkingWeeklyCents:0}).fee.annualInc,726000);
 assert.throws(()=>websiteIncome({...example,occupancyPercent:101}),RangeError);
});

import { readFileSync } from 'node:fs';
import { platformOrigin, HOSTED_MARKETING_ORIGIN, SANDBOX_PLATFORM_ORIGIN } from '../apps/marketing/app/lib/public-listing-gateway.server.ts';
test('main deploys only the isolated website and hosted operational links reject production and foreign targets',()=>{
 const config=JSON.parse(readFileSync('apps/marketing/wrangler.jsonc','utf8')).env['website-preview'];
 assert.equal(config.name,'proinspect-website');
 assert.equal(config.vars.APP_ORIGIN,HOSTED_MARKETING_ORIGIN);
 assert.equal(config.vars.PLATFORM_ORIGIN,SANDBOX_PLATFORM_ORIGIN);
 assert.equal(platformOrigin(SANDBOX_PLATFORM_ORIGIN,HOSTED_MARKETING_ORIGIN+'/client')?.origin,SANDBOX_PLATFORM_ORIGIN);
 for(const unsafe of ['https://proinspect.systems','https://app.proinspect.systems','https://example.com',HOSTED_MARKETING_ORIGIN,SANDBOX_PLATFORM_ORIGIN+'/private'])assert.equal(platformOrigin(unsafe,HOSTED_MARKETING_ORIGIN+'/client'),null,unsafe);
 assert.equal(platformOrigin('http://localhost:5173','http://localhost:5174/')?.origin,'http://localhost:5173');
 const workflow=readFileSync('.github/workflows/marketing-v2-preview.yml','utf8');
 assert.match(workflow,/branches: \[main\]/);
 assert.match(workflow,/refs\/heads\/main/);
 assert.doesNotMatch(workflow,/fix\/marketing-v2-acceptance/);
 const production=readFileSync('.github/workflows/production-release.yml','utf8');
 assert.doesNotMatch(production,/workflow_run:|secrets\.|production-release\.mjs/);
});
