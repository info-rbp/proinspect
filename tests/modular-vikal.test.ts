import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULAR_DESIGNS, modularDesignPath, modularDesignFacts, MODULAR_PROCESS } from '../packages/marketing/modular-vikal.ts';
import { MODULAR_PUBLIC_PAGES, MODULAR_PUBLIC_REFS, MODULAR_ENQUIRY_ALIAS, isModularEditorialPath, isModularPublicPath } from '../packages/marketing/modular-release.ts';
import { V2_PAGES, v2ByRef, v2ByPath } from '../packages/marketing/public-sitemap-v2.ts';
import { editorialFor } from '../packages/marketing/v2-editorial.ts';
import { isPublicSitePath, shouldIndexPublicPage } from '../apps/platform/app/lib/public-routes.ts';
import { SECONDARY_NAVIGATION } from '../packages/marketing/public-navigation.ts';
import { residentialPublicResponse } from '../packages/domain/residential-policy.ts';

test('all nine supplier designs map to the original registered routes',()=>{
 assert.equal(MODULAR_DESIGNS.length,9);
 assert.equal(new Set(MODULAR_DESIGNS.map(m=>m.ref)).size,9);
 for(const model of MODULAR_DESIGNS){
   const p=v2ByRef(model.ref)!;
   assert.equal(p.type,'PT05-C');
   assert.equal(p.path,modularDesignPath(model));
   assert.equal(p.title,model.name);
   assert.ok(model.source.startsWith('https://www.vikalmodular.com.au/'));
   assert.ok(model.features.length>=3);
   assert.equal(editorialFor(p)?.lead,model.summary);
   assert.ok(modularDesignFacts(model).length>0);
 }
 assert.equal(MODULAR_DESIGNS[0].status,'coming-soon');
 assert.equal(MODULAR_DESIGNS.at(-1)?.status,'bespoke');
 assert.equal(MODULAR_DESIGNS.at(-1)?.area,undefined);
 assert.equal(MODULAR_PROCESS.length,5);
});
test('only the exact Modular page family is authorised for editorial publication; noindex preserved',()=>{
 assert.equal(MODULAR_PUBLIC_PAGES.length,16);
 assert.deepEqual(MODULAR_PUBLIC_PAGES.map(p=>p.ref).sort(),[...MODULAR_PUBLIC_REFS].sort());
 for(const p of MODULAR_PUBLIC_PAGES){
   assert.ok(isModularPublicPath(p.path));
   assert.ok(isPublicSitePath(p.path));
   assert.equal(shouldIndexPublicPage(p.path,'https://proinspect.systems','production'),false);
   assert.ok(editorialFor(p));
 }
 assert.ok(isModularEditorialPath('/modular'));
 assert.ok(isModularEditorialPath(MODULAR_ENQUIRY_ALIAS));
 assert.equal(v2ByPath(MODULAR_ENQUIRY_ALIAS)?.href,'/contact');
 for(const p of V2_PAGES.filter(p=>p.mode==='review'&&!p.ref.startsWith('7.')))assert.equal(isModularPublicPath(p.path),false,p.path);
 assert.equal(isModularPublicPath('/modular/unknown'),false);
 assert.equal(isPublicSitePath('/modular/unknown'),false);
 assert.equal(SECONDARY_NAVIGATION['/modular'].length,7);
 for(const path of ['/commercial/new','/construction/new'])assert.equal(residentialPublicResponse(new Request('https://proinspect.systems'+path))?.status,410);
});
test('Build to Rent stays a concept, with no guaranteed return or operational commitment',()=>{
 const p=v2ByRef('7.6')!;
 assert.equal(p.title,'Build to Rent with ProInspect');
 assert.equal(p.path,'/modular/buy-to-rent-with-proinspect');
 const d=editorialFor(p)!;
 assert.match(d.boundary,/may not cover acquisition/);
 assert.match(d.boundary,/No guaranteed income/);
});
