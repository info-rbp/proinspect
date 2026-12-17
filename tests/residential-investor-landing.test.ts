import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PUBLIC_NAVIGATION,activePublicCategory} from '../packages/marketing/public-navigation.ts';

const page=readFileSync('apps/marketing/app/components/residential-landing.tsx','utf8');
test('residential page uses investor-led positioning and tenancy lifecycle structure',()=>{
 for(const text of ['Your Investment. Your Control. Our Support.','Preparing your property','During the tenancy','Ending the tenancy','Ongoing property support','Your Property. Without the Administrative Burden.','Know What\'s Happening at Your Property.','Discover the Untapped Potential of Your Investment.']) assert.ok(page.includes(text),text);
});
test('residential page no longer promotes subscription support or account-first booking',()=>{
 assert.doesNotMatch(page,/SubscriptionFeature|Subscription support|Create a free account/);
 assert.match(page,/Managed Solutions/);
 assert.match(page,/to="\/co-living"/);
});
test('residential page uses owner-provided Drive brand assets and no people imagery',()=>{
 for(const image of ['residential-drive-finished.svg','residential-drive-renovation.svg','residential-drive-care.svg']) assert.ok(page.includes(image),image);
 assert.doesNotMatch(page,/image="subscription-care"|image="co-living"/);
});
test('public header replaces Subscriptions with Managed Solutions',()=>{
 assert.ok(PUBLIC_NAVIGATION.some(x=>x.label==='Managed Solutions'&&x.href==='/co-living'));
 assert.equal(PUBLIC_NAVIGATION.some(x=>x.label==='Subscriptions'),false);
 assert.equal(activePublicCategory('/co-living'),'/co-living');
});
