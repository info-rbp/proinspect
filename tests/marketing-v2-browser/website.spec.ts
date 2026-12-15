import { mkdirSync,writeFileSync } from 'node:fs';
import { test,expect } from '@playwright/test';
import { V2_PAGES,V2_LAUNCH_PAGES,V2_LAUNCH_ALIASES,isLaunchPage } from '../../packages/marketing/public-sitemap-v2';
import { WEBSITE_PRIMARY,WEBSITE_NEW_ROUTES,isWebsiteArchivedPath } from '../../packages/marketing/website-navigation';
import { V2_EDITORIAL } from '../../packages/marketing/v2-editorial';
test('independent marketing worker serves every retained review page without indexing it',async({request})=>{
 test.setTimeout(300000);
 const pages=V2_LAUNCH_PAGES.filter(p=>p.mode==='review');
 const evidence:{ref:string;path:string;status:number;noindex:boolean;matches:boolean}[]=[];
 for(let i=0;i<pages.length;i+=6){
  await Promise.all(pages.slice(i,i+6).map(async p=>{
   const response=await request.get(p.path);
   const html=await response.text();
   evidence.push({ref:p.ref,path:p.path,status:response.status(),noindex:(response.headers()['x-robots-tag']??'').includes('noindex'),matches:html.includes('data-sitemap-ref="'+p.ref+'"')});
   expect.soft(response.status(),p.path).toBe(200);
   expect.soft(response.headers()['x-robots-tag'],p.path).toContain('noindex');
   expect.soft(html,p.path).toContain('data-sitemap-ref="'+p.ref+'"');
   expect.soft(html,p.path).toContain('data-page-type="'+p.type+'"');
   expect.soft(html,p.path).toContain(V2_EDITORIAL[p.ref].lead.slice(0,35));
  }));
 }
 mkdirSync('artifacts',{recursive:true});
 writeFileSync('artifacts/marketing-v2-'+(process.env.MARKETING_V2_HOSTED==='1'?'hosted':'local')+'-routes.json',JSON.stringify(evidence,null,2));
});
test('every sitemap alias resolves to its registered canonical destination',async({request})=>{
 test.setTimeout(180000);
 for(let i=0;i<V2_LAUNCH_ALIASES.length;i+=6){
  await Promise.all(V2_LAUNCH_ALIASES.slice(i,i+6).map(async p=>{
   const res=await request.get(p.path,{maxRedirects:0});
   expect.soft(res.status(),p.path).toBe(302);
   expect.soft(res.headers().location,p.path).toBe(p.href);
  }));
 }
});
test('mobile and desktop layouts show contact navigation and page-specific content',async({page})=>{
 test.setTimeout(300000);
 const refs=['2.2.3','2.4.1','2.9.1.1','4.6.1.2','4.4.1','5.1','11.2.1','11.5.2'];
 mkdirSync('artifacts/marketing-v2-screenshots',{recursive:true});
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:900});
  for(const ref of refs){
   const p=V2_LAUNCH_PAGES.find(p=>p.ref===ref)!;
   await page.goto(p.path);
   await expect(page.locator('main h1')).toHaveText(p.title);
   const contact=page.locator('nav[aria-label="Primary navigation"] .pi-nav-top > a[href="/contact"]');
   await expect(contact).toHaveAttribute('href','/contact');
   await expect(contact).toHaveText('Contact Us');
   await expect(page.locator('main')).toContainText(V2_EDITORIAL[ref].outcome);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),p.path+' '+width).toBe(true);
   if(process.env.MARKETING_V2_HOSTED==='1')await page.screenshot({path:'artifacts/marketing-v2-screenshots/'+ref+'-'+width+'.png',fullPage:true,animations:'disabled'});
  }
 }
});
test('standalone worker excludes private API and does not invent listing availability',async({request})=>{
 const health=await request.get('/api/health');
 expect(health.ok()).toBeTruthy();
 expect((await health.json()).application).toBe('marketing');
 expect((await request.post('/api/auth/start',{data:{email:'synthetic@example.test'}})).status()).toBe(404);
 expect((await request.get('/api/staff/leasing')).status()).toBe(404);
 expect((await request.get('/services/commercial-property-inspection')).status()).toBe(410);
});

test('every registered canonical existing destination renders with a single main heading',async({request})=>{
 test.setTimeout(180000);
 const paths=[...new Set(V2_LAUNCH_PAGES.filter(p=>p.mode!=='review').map(p=>p.href.split('#')[0]))];
 for(let i=0;i<paths.length;i+=6){
  await Promise.all(paths.slice(i,i+6).map(async path=>{
   const res=await request.get(path);const body=await res.text();
   expect.soft(res.status(),path).toBe(200);
   expect.soft(body,path).toContain('Contact Us');
   expect.soft(body,path).toMatch(/<h1(?:\s|>)/);
  }));
 }
});
test('hosted preview identity, read-only status and production separation',async({request})=>{
 test.skip(process.env.MARKETING_V2_HOSTED!=='1');
 const health=await request.get('/api/health'),body=await health.json();
 expect(body.application).toBe('marketing');
 expect(body.environment).toBe('staging');
 expect(body.source).toBe(process.env.GITHUB_SHA);
 expect(body.platformOrigin).toBe('https://proinspect-v3-staging.delicate-dream-e4c9.workers.dev');
 const isolated=await request.get('https://proinspect-v3-staging.delicate-dream-e4c9.workers.dev/api/health');
 const sandboxBody=await isolated.json();
 expect(sandboxBody.application).toBe('platform');
 expect(sandboxBody.environment).toBe('staging');
 expect(sandboxBody.bindings.database).toBe(true);
 for(const path of ['/client','/signin','/open-home/check-in','/rental-application/recover']){
  const response=await request.get(path,{maxRedirects:0});
  expect(response.status(),path).toBe(302);
  expect(new URL(response.headers().location).origin,path).toBe('https://proinspect-v3-staging.delicate-dream-e4c9.workers.dev');
 }
 expect((await request.get('/robots.txt')).headers()['x-robots-tag']).toContain('noindex');
 expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
 const contact=await request.get('/contact');
 expect(await contact.text()).toContain('Online enquiries are not available on this preview');
 const live=await request.get('https://proinspect.systems/api/health');
 const liveBody=await live.json();
 expect(liveBody.application).toBe('platform');
 expect(liveBody.environment).toBe('production');
});

test('residential launch hides deferred pages and limits visible menus and leasing filters',async({page,request})=>{
 test.setTimeout(180000);
 const archived=V2_PAGES.filter(p=>!isLaunchPage(p)&&isWebsiteArchivedPath(p.path));
 for(let i=0;i<archived.length;i+=6)await Promise.all(archived.slice(i,i+6).map(async p=>{
  const response=await request.get(p.path,{maxRedirects:0});
  expect.soft(response.status(),p.path).toBe(404);
  expect.soft(response.headers()['x-robots-tag'],p.path).toContain('noindex');
 }));
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  const nav=page.locator('nav[aria-label="Primary navigation"] .pi-nav-top > a');
  expect(await nav.allTextContents()).toEqual(WEBSITE_PRIMARY.map(p=>p.label));
  const home=page.locator('main');
  for(const path of ['/commercial','/construction','/modular','/co-spaces/co-working'])await expect(home.locator('a[href="'+path+'"]')).toHaveCount(0);
  await page.goto('/co-living');await expect(page.locator('main')).not.toContainText(/Co-Spaces|Co-Working/i);
  await page.goto('/leasing');expect(await page.locator('select[name="type"] option').evaluateAll(es=>es.map(e=>(e as HTMLOptionElement).value))).toEqual(['','residential','co-living']);
 }
});

import { FAMILIES,SERVICE_SEEDS } from '../../packages/service-catalogue/index';
import { GUIDES,ENGAGEMENTS } from '../../packages/marketing/content';
import { RESIDENTIAL_CATEGORIES } from '../../packages/marketing/residential-categories';
import { retiredPublicPath } from '../../packages/domain/residential-policy';

test('whole public website contains only launch service offerings and canonical Co-Living links',async({page,request})=>{
 test.setTimeout(300000);
 // Enumerate the retained sitemap and older public catalogue routes, not archived drafts or operational handoffs.
 const paths=[...new Set([
   '/', '/services','/service-finder','/residential/services','/residential/subscriptions','/residential-property-support',
   '/co-living','/co-living/how-it-works','/co-living/property-setup','/co-living/inclusions','/co-living/pricing','/co-living/example-property',
   '/leasing','/leasing?type=residential','/leasing?type=co-living','/leasing?type=commercial','/leasing?type=co-working',
   '/tenants','/maintenance','/information','/about','/contact','/help-centre','/example-reports','/resources',
   '/how-it-works','/client-experience','/why-proinspect','/areas-we-service','/who-we-help',
   '/privacy','/terms','/website-terms','/platform-terms','/booking-policy','/service-scopes','/subscription-terms',
   ...V2_LAUNCH_PAGES.map(p=>p.href.split('#')[0]),
   ...WEBSITE_NEW_ROUTES,
   ...RESIDENTIAL_CATEGORIES.map(c=>'/residential/services/'+c.slug),
   ...Object.keys(FAMILIES).map(k=>'/services/category/'+k),
   ...Object.keys(GUIDES).map(k=>'/resources/'+k),
   ...Object.keys(ENGAGEMENTS).map(k=>'/how-we-work/'+k),
   ...SERVICE_SEEDS.filter(s=>s.sectors.includes('residential')).map(s=>'/services/'+s.id),
   ...['private-landlords','property-management-agencies','co-living-operators'].map(k=>'/who-we-help/'+k),
 ])];
 const baseURL=process.env.MARKETING_V2_HOSTED==='1'?'https://proinspect-website.delicate-dream-e4c9.workers.dev':'http://127.0.0.1:5174';
 // Do not treat general legal/privacy language or explicit regulatory exclusions as advertised services.
 const forbidden=/\b(?:co[-\s]?spaces?|co[-\s]?working|co[-\s]?workers?|shared[-\s]workspace|commercial\s+(?:property|properties|premises|inspections?|operations|landlords?|owners?|applications?|listings?|all[-\s]inclusive)|construction\s+(?:project management|project support|services|coordination)|modular\s+(?:building|homes|designs|services)|student\s+living\s+services|strata\s+(?:services|management services|subscriptions?)|common property inspection|building management attendance)\b/i;
 const retiredServicePaths=new Set(SERVICE_SEEDS.filter(s=>!s.sectors.includes('residential')).map(s=>'/services/'+s.id));
 const evidence:Array<{path:string,status:number,copy:string[],links:string[]}>=[], failures:string[]=[];
 for(let i=0;i<paths.length;i+=6){
  const results=await Promise.all(paths.slice(i,i+6).map(async path=>{
   const res=await request.get(path);return {path,status:res.status(),html:await res.text()};
  }));
  for(const result of results){
   const parsed=await page.evaluate(html=>{
    const doc=new DOMParser().parseFromString(html,'text/html');
    const meta=Array.from(doc.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]')).map(e=>e.getAttribute('content')||'');
    const labels=Array.from(doc.querySelectorAll('[alt],[aria-label]')).map(e=>(e.getAttribute('alt')||'')+' '+(e.getAttribute('aria-label')||''));
    doc.querySelectorAll('script,style,template,noscript').forEach(e=>e.remove());
    const text=[doc.title,doc.body.textContent||'',...meta,...labels].join(' ').replace(/\s+/g,' ');
    return {text,links:Array.from(doc.querySelectorAll('a[href],link[rel="canonical"]')).map(e=>e.getAttribute('href')||'')};
   },result.html);
   const matches=parsed.text.match(new RegExp(forbidden.source,'ig'))??[];
   const badLinks=parsed.links.filter(href=>{
    let u:URL;try{u=new URL(href,baseURL);}catch{return false;}
    // Canonical metadata can name the business origin. Do not traverse a separate platform or external resources.
    if(u.origin!==baseURL&&!(href.startsWith('https://proinspect.systems')&&/\/co-spaces(?:\/|$)/.test(u.pathname)))return false;
    return /^\/co-spaces(?:\/|$)/.test(u.pathname)||isWebsiteArchivedPath(u.pathname)||retiredPublicPath(u.pathname)||retiredServicePaths.has(u.pathname)||['commercial','co-working','other'].includes(u.searchParams.get('type')||'');
   });
   evidence.push({path:result.path,status:result.status,copy:[...new Set(matches)],links:[...new Set(badLinks)]});
   if(result.status!==200||matches.length||badLinks.length)failures.push(result.path+' status='+result.status+' copy='+JSON.stringify([...new Set(matches)])+' links='+JSON.stringify([...new Set(badLinks)]));
  }
 }
 mkdirSync('artifacts',{recursive:true});
 writeFileSync('artifacts/marketing-v2-residential-content-audit-'+(process.env.MARKETING_V2_HOSTED==='1'?'hosted':'local')+'.json',JSON.stringify(evidence,null,2));
 expect(failures,failures.join('\n')).toEqual([]);
});

test('new public routes, fixed prices and homepage banners work at desktop and mobile widths',async({page,request})=>{
 test.setTimeout(180000);
 for(const path of WEBSITE_NEW_ROUTES){
  const res=await request.get(path);
  expect.soft(res.status(),path).toBe(200);
  expect.soft(res.headers()['x-robots-tag'],path).toContain('noindex');
  expect.soft(await res.text(),path).toMatch(/<h1(?:\\s|>)/);
 }
 for(const path of ['/subscriptions/unknown','/roomshare/unknown','/roomshare/overview'])expect((await request.get(path)).status()).toBe(404);
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  const ids=await page.locator('main section[id]').evaluateAll(nodes=>nodes.map(n=>n.id));
  const expected=['home-introduction','home-residential','home-co-living','home-roomshare','home-maintenance','home-leasing','home-subscriptions'];
  expect(ids.filter(id=>expected.includes(id))).toEqual(expected);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
  for(const path of ['/roomshare','/roomshare/pricing','/subscriptions','/subscriptions/compare','/subscriptions/calculator','/co-living/pricing']){
   await page.goto(path);
   await expect(page.locator('main h1')).toHaveCount(1);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),path+' '+width).toBe(true);
  }
 }
 await page.goto('/subscriptions/calculator');
 await page.getByLabel('Managed bedrooms').fill('6');
 await expect(page.getByText('$605.00',{exact:true})).toBeVisible();
 await expect(page.getByText('$7,260.00',{exact:true})).toBeVisible();
 const planSelect=page.getByRole('combobox',{name:'Subscription',exact:true});
 await expect(planSelect).toBeVisible();
 await planSelect.selectOption('roomshare',{timeout:15000});
 await expect(planSelect).toHaveValue('roomshare');
 await expect(page.getByText('$110.00',{exact:true})).toBeVisible();
 await page.goto('/contact?topic=roomshare');
 await expect(page.getByRole('combobox',{name:'What would you like to discuss?',exact:true})).toHaveValue('roomshare');
});


test('standalone header has eight direct landing-page links, logo-only Home navigation and account access',async({page,request})=>{
 test.setTimeout(90000);
 const labels=['Residential','Co-Living','RoomShare','Maintenance','Leasing','Subscriptions','Information','Contact Us'];
 const paths=['/residential','/co-living','/roomshare','/maintenance','/leasing','/subscriptions','/information','/contact'];
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  const desktop=page.getByRole('navigation',{name:'Primary navigation',includeHidden:true});
  const mobile=page.getByRole('navigation',{name:'Mobile site navigation',includeHidden:true});
  for(const nav of [desktop,mobile]){
   const links=nav.locator('.pi-nav-top > a');
   expect(await links.allTextContents()).toEqual(labels);
   expect(await links.evaluateAll(es=>es.map(e=>e.getAttribute('href')))).toEqual(paths);
   await expect(nav.locator('.pi-nav-toggle,.pi-nav-submenu')).toHaveCount(0);
   await expect(nav.locator('a[href="/"]')).toHaveCount(0);
  }
  const home=page.getByRole('link',{name:'ProInspect home',exact:true});
  await expect(home).toHaveAttribute('href','/');
  const account=page.getByRole('link',{name:'Sign In / Sign Up',exact:true});
  await expect(account).toBeVisible();
  await expect(account).toHaveAttribute('href','/client');
  await expect(page.locator('.mkt-header-identity').getByRole('link',{name:'Sign In / Sign Up',exact:true})).toHaveCount(1);
  const [logoBox,accountBox]=await Promise.all([home.boundingBox(),account.boundingBox()]);
  expect(logoBox).not.toBeNull();
  expect(accountBox).not.toBeNull();
  expect(accountBox!.x).toBeGreaterThan(logoBox!.x+logoBox!.width);
  expect(accountBox!.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
  if(width>=1024)expect(await desktop.evaluate(el=>parseFloat(getComputedStyle(el).columnGap))).toBeGreaterThanOrEqual(15);
  if(width<1024)await page.locator('.marketing-menu summary').click();
  const visibleNav=width<1024?mobile:desktop;
  await visibleNav.getByRole('link',{name:'RoomShare',exact:true}).click();
  await expect(page).toHaveURL(/\/roomshare$/);
  await expect(page.locator('main h1')).toHaveCount(1);
  if(width<1024)await expect(page.locator('.marketing-menu')).not.toHaveAttribute('open','');
  await home.click();
  // React Router navigation completes asynchronously after the click.
  await expect(page).toHaveURL(url=>url.pathname==='/');
  await expect(page.locator('#home-introduction')).toBeVisible();
 }
 // Confirm the existing read-only account handoff, without attempting authentication.
 const response=await request.get('/client',{maxRedirects:0});
 expect(response.status()).toBe(302);
 const destination=new URL(response.headers().location);
 expect(destination.pathname).toBe('/client');
 expect(destination.origin).toBe(process.env.MARKETING_V2_HOSTED==='1'?'https://proinspect-v3-staging.delicate-dream-e4c9.workers.dev':'http://localhost:5173');
});

test('owner pathways, guide directory and plan-specific calculator links support clear navigation',async({page})=>{
 test.setTimeout(90000);
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  const pathways=page.getByRole('navigation',{name:'Choose property support'});
  await expect(pathways.getByRole('link')).toHaveCount(3);
  await pathways.getByRole('link',{name:/I live in the home I want to share/}).click();
  await expect(page).toHaveURL(/\/roomshare$/);
  const directory=page.getByRole('navigation',{name:'RoomShare guides'});
  await expect(directory.getByRole('link')).toHaveCount(10);
  await directory.getByRole('link',{name:/Pricing and Potential Income/}).click();
  await expect(page).toHaveURL(/\/roomshare\/pricing$/);
  await expect(page.getByRole('navigation',{name:'Breadcrumb'}).getByRole('link',{name:'RoomShare',exact:true})).toHaveAttribute('href','/roomshare');
  await page.goto('/subscriptions/roomshare');
  await page.getByRole('link',{name:'Calculate this plan',exact:true}).click();
  await expect(page).toHaveURL(/\/subscriptions\/calculator\?plan=roomshare$/);
  await expect(page.getByRole('combobox',{name:'Subscription',exact:true})).toHaveValue('roomshare');
  await expect(page.getByText('$110.00',{exact:true})).toBeVisible();
  await page.goto('/subscriptions/compare');
  const comparison=page.getByRole('region',{name:'Service inclusions comparison'});
  await expect(comparison.getByRole('table')).toBeVisible();
  await expect(comparison.getByRole('columnheader',{name:'RoomShare',exact:true})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
 }
});
