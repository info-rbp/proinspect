import { test, expect } from '@playwright/test';
import { MODULAR_PUBLIC_PAGES, MODULAR_ENQUIRY_ALIAS } from '../../packages/marketing/modular-release';
import { MODULAR_DESIGNS, modularDesignPath } from '../../packages/marketing/modular-vikal';

test('Modular public routes render page-specific content and remain enquiry-only',async({request})=>{
 const health=await request.get('/api/health');
 expect((await health.json()).environment).toBe('local');
 for(const p of MODULAR_PUBLIC_PAGES){
   const res=await request.get(p.path);
   expect(res.status(),p.path).toBe(200);
   expect(res.headers()['x-robots-tag'],p.path).toContain('noindex');
   const html=await res.text();
   expect(html,p.path).toContain('data-sitemap-ref="'+p.ref+'"');
   expect(html,p.path).toContain('data-page-type="'+p.type+'"');
   expect(html,p.path).not.toContain('href="/checkout');
 }
 const alias=await request.get(MODULAR_ENQUIRY_ALIAS,{maxRedirects:0});
 expect(alias.status()).toBe(302);
 expect(alias.headers().location).toBe('/contact');
 expect((await request.get('/modular/not-a-model')).status()).toBe(404);
});
test('catalogue, seven-band designs and Build to Rent work at mobile and desktop widths',async({page})=>{
 test.setTimeout(120000);
 for(const width of [390,1440]){
   await page.setViewportSize({width,height:900});
   await page.goto('/modular');
   await expect(page.locator('main h1')).toHaveCount(1);
   await expect(page.locator('main [data-public-band="modular-catalogue"] .pi-solution-tile')).toHaveCount(9);
   await page.goto('/modular/modular-designs');
   await expect(page.locator('#modular-range .pi-solution-tile')).toHaveCount(9);
   for(const model of MODULAR_DESIGNS){
     await page.goto(modularDesignPath(model));
     const detail=page.locator('[data-modular-page="design"]');
     await expect(detail.locator('h1')).toHaveText(model.name);
     expect(await detail.locator(':scope > [data-public-band]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-public-band')))).toEqual(['modular-hero','design-facts','design-plan','design-features','design-finishes','design-delivery','design-conversion']);
     await expect(detail.locator('[data-public-band="design-plan"] a[href="'+model.source+'"]')).toHaveCount(1);
     await expect(detail.locator('a[href*="/contact?topic="]').first()).toBeVisible();
     expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),model.name+' '+width).toBe(true);
   }
   await page.goto('/modular/buy-to-rent-with-proinspect');
   await expect(page.locator('main h1')).toHaveText('Build to Rent with ProInspect');
   await expect(page.locator('main')).toContainText('Concept under development');
   await expect(page.locator('main')).toContainText('may not cover acquisition');
   await expect(page.locator('main form, main a[href^="/book"], main a[href*="/checkout"]')).toHaveCount(0);
 }
});
