import { WEBSITE_NEW_ROUTES } from '../packages/marketing/website-navigation.ts';
import { shouldIndexPublicPage } from '../apps/platform/app/lib/public-routes.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import { showPrelaunch, prelaunchPublicResponse } from '../apps/platform/app/lib/prelaunch.ts';
import { enquirySchema } from '../packages/marketing/enquiry.ts';
const input={requestKey:'12345678-1234-4234-8234-123456789abc',name:'Test Registrant',email:'example@example.com',kind:'portfolio',category:'portfolio',message:'No additional information supplied.',consent:true,launchRegistration:{role:'Landlord',properties:'2 - 4',launchConsent:true}};
test('production presents prelaunch, local opt-in preserves full marketing tests',()=>{assert.equal(showPrelaunch(new Request('https://proinspect.systems/'),'production'),true);assert.equal(showPrelaunch(new Request('http://localhost:5173/'),'local'),false);assert.equal(showPrelaunch(new Request('http://localhost:5173/?preview=prelaunch'),'local'),true);});
test('registration schema accepts authorised options and records consent',()=>{assert.equal(enquirySchema.safeParse(input).success,true);for(const changed of [{role:'Other'},{properties:'999'},{launchConsent:false}])assert.equal(enquirySchema.safeParse({...input,launchRegistration:{...input.launchRegistration,...changed}}).success,false);assert.equal(enquirySchema.safeParse({...input,consent:false}).success,false);});
test('existing enquiry payloads still parse without launch registration',()=>{const {launchRegistration,...existing}=input;assert.equal(enquirySchema.safeParse(existing).success,true);});

test('public marketing page requests redirect temporarily to the landing page without carrying query data',()=>{
 for(const path of ['/services','/services/routine-inspection','/residential/','/commercial','/co-living/how-it-works','/co-spaces/co-working','/modular/enquire-now','/leasing','/properties-for-lease/residential/example','/construction','/subscriptions','/contact?topic=old','/about.data','/resources/example','/who-we-help/landlords']){
  for(const method of ['GET','HEAD']){
   const r=prelaunchPublicResponse(new Request('https://proinspect.systems'+path,{method}),'production');
   assert.equal(r?.status,302,path);
   assert.equal(r?.headers.get('Location'),'https://proinspect.systems/',path);
   assert.equal(r?.headers.get('Cache-Control'),'private, no-store');
  }
 }
});
test('preserves registration, direct legal and operational routes, APIs, assets and all non-production environments',()=>{
 for(const path of ['/','/_root.data','/privacy','/privacy.data','/platform-terms','/signin','/account','/workspaces','/w/staff/operations/enquiries','/auth/complete','/invitations/accept','/open-home/check-in','/properties-for-lease/cancel/token','/properties-for-lease/residential/example/apply','/rental-application/recover','/api/health','/api/public/enquiries','/assets/image.webp','/robots.txt']){
  assert.equal(prelaunchPublicResponse(new Request('https://proinspect.systems'+path),'production'),null,path);
 }
 assert.equal(prelaunchPublicResponse(new Request('https://proinspect.systems/',{method:'POST'}),'production'),null);
 assert.equal(prelaunchPublicResponse(new Request('https://proinspect.systems/contact',{method:'POST'}),'production')?.status,405);
 assert.equal(prelaunchPublicResponse(new Request('http://localhost:5173/services'),'local'),null);
 assert.equal(prelaunchPublicResponse(new Request('https://staging.example.com/services'),'staging'),null);
});
test('sitemap advertises only the temporary public landing page',async()=>{
 const r=prelaunchPublicResponse(new Request('https://proinspect.systems/sitemap.xml'),'production');
 assert.equal(r?.status,200);
 assert.match(await r!.text(),/<loc>https:\/\/proinspect\.systems\/<\/loc>/);
 assert.equal(prelaunchPublicResponse(new Request('https://proinspect.systems/sitemap.xml',{method:'HEAD'}),'production')?.body,null);
});

test('all new informational routes stay behind the production prelaunch landing',()=>{
 for(const path of WEBSITE_NEW_ROUTES){
  for(const method of ['GET','HEAD']){
   const r=prelaunchPublicResponse(new Request('https://proinspect.systems'+path,{method}),'production');
   assert.equal(r?.status,302,path);
   assert.equal(r?.headers.get('Location'),'https://proinspect.systems/');
  }
  assert.equal(prelaunchPublicResponse(new Request('https://proinspect.systems'+path,{method:'POST'}),'production')?.status,405,path);
  assert.equal(shouldIndexPublicPage(path,'https://proinspect.systems','production'),false,path);
 }
});
