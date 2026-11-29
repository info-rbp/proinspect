import { test,expect } from '@playwright/test';
import { V2_PAGES,V2_ALIASES } from '../../packages/marketing/public-sitemap-v2';
import { V2_EDITORIAL } from '../../packages/marketing/v2-editorial';
test('independent marketing worker serves every authored review page without publishing it',async({request})=>{
 test.setTimeout(300000);
 const pages=V2_PAGES.filter(p=>p.mode==='review');
 for(let i=0;i<pages.length;i+=6){
  await Promise.all(pages.slice(i,i+6).map(async p=>{
   const response=await request.get(p.path);
   expect(response.status(),p.path).toBe(200);
   expect(response.headers()['x-robots-tag'],p.path).toContain('noindex');
   const html=await response.text();
   expect(html,p.path).toContain('data-sitemap-ref="'+p.ref+'"');
   expect(html,p.path).toContain('data-page-type="'+p.type+'"');
   expect(html,p.path).toContain(V2_EDITORIAL[p.ref].lead.slice(0,35));
  }));
 }
});
test('every sitemap alias resolves to its registered canonical destination',async({request})=>{
 test.setTimeout(180000);
 for(let i=0;i<V2_ALIASES.length;i+=6){
  await Promise.all(V2_ALIASES.slice(i,i+6).map(async p=>{
   const res=await request.get(p.path,{maxRedirects:0});
   expect(res.status(),p.path).toBe(302);
   expect(res.headers().location,p.path).toBe(p.href);
  }));
 }
});
test('mobile and desktop layouts show contact navigation and page-specific content',async({page})=>{
 const refs=['2.2.3','2.9.1.1','3.7.3','4.6.1.2','7.2.1','10.2.1','11.2.1','11.5.2'];
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:900});
  for(const ref of refs){
   const p=V2_PAGES.find(p=>p.ref===ref)!;
   await page.goto(p.path);
   await expect(page.locator('main h1')).toHaveText(p.title);
   await expect(page.locator('.mkt-header-book')).toHaveAttribute('href','/contact');
   await expect(page.locator('.mkt-header-book')).toHaveText('Contact Us');
   await expect(page.locator('main')).toContainText(V2_EDITORIAL[ref].outcome);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),p.path+' '+width).toBe(true);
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
