import { mkdirSync,writeFileSync } from 'node:fs';
import { test,expect } from '@playwright/test';
import { V2_PAGES,V2_LAUNCH_PAGES,V2_LAUNCH_ALIASES,V2_LAUNCH_PRIMARY,isLaunchPage } from '../../packages/marketing/public-sitemap-v2';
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
   await expect(page.locator('.mkt-header-book')).toHaveAttribute('href','/contact');
   await expect(page.locator('.mkt-header-book')).toHaveText('Contact Us');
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
 expect((await request.get('/robots.txt')).headers()['x-robots-tag']).toContain('noindex');
 expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
 const contact=await request.get('/contact');
 expect(await contact.text()).toContain('The enquiry service is not configured in this environment');
 const live=await request.get('https://proinspect.systems/api/health');
 expect((await live.json()).application).toBe('platform');
});

test('residential launch hides deferred pages and limits visible menus and leasing filters',async({page,request})=>{
 test.setTimeout(180000);
 const archived=V2_PAGES.filter(p=>!isLaunchPage(p));
 for(let i=0;i<archived.length;i+=6)await Promise.all(archived.slice(i,i+6).map(async p=>{
  const response=await request.get(p.path,{maxRedirects:0});
  expect.soft(response.status(),p.path).toBe(404);
  expect.soft(response.headers()['x-robots-tag'],p.path).toContain('noindex');
 }));
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  const nav=page.locator('nav[aria-label="Primary navigation"] .pi-nav-top > a');
  expect(await nav.allTextContents()).toEqual(V2_LAUNCH_PRIMARY.map(p=>p.title));
  const home=page.locator('main');
  for(const path of ['/commercial','/construction','/modular','/subscriptions','/co-spaces/co-working'])await expect(home.locator('a[href="'+path+'"]')).toHaveCount(0);
  await page.goto('/co-living');await expect(page.locator('main')).not.toContainText(/Co-Spaces|Co-Working/i);
  await page.goto('/leasing');expect(await page.locator('select[name="type"] option').evaluateAll(es=>es.map(e=>(e as HTMLOptionElement).value))).toEqual(['','residential','co-living']);
 }
});
