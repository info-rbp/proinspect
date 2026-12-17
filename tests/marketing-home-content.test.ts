import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const home = readFileSync('apps/marketing/app/routes/home.tsx','utf8');
test('home page presents investment property headline and supplied residential description',()=>{
 assert.match(home,/We Have Your Investment Property Covered/);
 assert.match(home,/Managing your residential property on your own is a difficult task/);
 assert.match(home,/We provide end to end support on your residential investment property/);
});
test('managed solutions replaces co-living card while retaining its destination',()=>{
 assert.match(home,/title: 'Managed Solutions'.*href: '\/co-living'/);
 assert.match(home,/Explore Our Managed Solutions/);
 assert.doesNotMatch(home,/title: 'Co-Living Spaces'/);
});
test('modular is no longer promoted anywhere on the home page',()=>{
 assert.doesNotMatch(home,/Modular Building|modular building|image: 'modular'|Explore Modular/);
 assert.match(home,/title: 'Construction Project Management'/);
 assert.match(home,/title: 'Maintenance'/);
});
test('subscriptions use the supplied fixed-fee positioning',()=>{
 assert.match(home,/Property support should be simple, flexible and fixed/);
 assert.match(home,/No nasty surprises, just quality service/);
 assert.doesNotMatch(home,/Property support should be simple, flexible and connected/);
});
