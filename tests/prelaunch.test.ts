import test from 'node:test';
import assert from 'node:assert/strict';
import { showPrelaunch } from '../apps/platform/app/lib/prelaunch.ts';
import { enquirySchema } from '../packages/marketing/enquiry.ts';
const input={requestKey:'12345678-1234-4234-8234-123456789abc',name:'Test Registrant',email:'example@example.com',kind:'portfolio',category:'portfolio',message:'No additional information supplied.',consent:true,launchRegistration:{role:'Landlord',properties:'2 - 4',launchConsent:true}};
test('production presents full marketing site, local preview remains available',()=>{assert.equal(showPrelaunch(new Request('https://proinspect.systems/'),'production'),false);assert.equal(showPrelaunch(new Request('http://localhost:5173/'),'local'),false);assert.equal(showPrelaunch(new Request('http://localhost:5173/?preview=prelaunch'),'local'),true);});
test('registration schema accepts authorised options and records consent',()=>{assert.equal(enquirySchema.safeParse(input).success,true);for(const changed of [{role:'Other'},{properties:'999'},{launchConsent:false}])assert.equal(enquirySchema.safeParse({...input,launchRegistration:{...input.launchRegistration,...changed}}).success,false);assert.equal(enquirySchema.safeParse({...input,consent:false}).success,false);});
test('existing enquiry payloads still parse without launch registration',()=>{const {launchRegistration,...existing}=input;assert.equal(enquirySchema.safeParse(existing).success,true);});

test('production cannot opt into coming-soon presentation',()=>{assert.equal(showPrelaunch(new Request('https://proinspect.systems/?preview=prelaunch'),'production'),false);});
