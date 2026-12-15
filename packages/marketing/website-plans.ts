/** Public website estimates only. No billing IDs, entitlements or checkout. */
export const WEBSITE_PLAN_IDS = ['residential-outsourced','co-living','roomshare'] as const;
export type WebsitePlanId = typeof WEBSITE_PLAN_IDS[number];
export const WEBSITE_PLANS = {
 'residential-outsourced': {name:'Residential Outsourced', audience:'Landlords and property management firms', base:25000, room:0, basis:'per property', summary:'Comprehensive outsourced property and tenancy support for conventional residential rentals.'},
 'co-living': {name:'Co-Living', audience:'Investment property owners', base:25000, room:5000, basis:'per property plus each managed room', summary:'Property, household and individual resident management for suitable shared accommodation.'},
 'roomshare': {name:'RoomShare', audience:'Owner-occupiers', base:0, room:10000, basis:'per managed room', summary:'Resident placement and accommodation administration while you remain in control of your home.'},
} as const;
export const WEBSITE_PLAN_SCOPE = 'Service categories describe the proposed scope. Exact visit and placement allowances, commencement, vacancy billing, cancellation, extras and terms must be agreed before engagement. Enquiries do not start a paid plan. Existing agreements retain their own terms.';
export const WEBSITE_PLAN_EXCLUSIONS = 'Utilities, internet, actual cleaning, consumables, repairs, trade labour, materials, furnishings, external advertising and specialist costs are separate unless expressly agreed. Regulated leasing and payment functions require appropriate authority and compliant arrangements.';
export const aud = (cents:number) => new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD'}).format(cents/100);
export const websitePrice = (id:WebsitePlanId,rooms=1,properties=1) => {
 if(!Number.isSafeInteger(rooms)||rooms<0||rooms>1000||!Number.isSafeInteger(properties)||properties<1||properties>1000) throw new RangeError('Invalid property or room count');
 if(id==='roomshare'&&rooms<1) throw new RangeError('At least one managed room is required');
 const plan=WEBSITE_PLANS[id];
 const monthlyEx=plan.base*properties+plan.room*rooms;
 const monthlyInc=Math.round(monthlyEx*1.1);
 return {monthlyEx,monthlyInc,annualEx:monthlyEx*12,annualInc:monthlyInc*12,weeklyEx:Math.round(monthlyEx*12/52),weeklyInc:Math.round(monthlyInc*12/52)};
};
export function websiteIncome(params:{plan:'co-living'|'roomshare';rooms:number;weeklyRoomRentCents:number;occupancyPercent:number;parkingWeeklyCents?:number;weeklyOperatingCents?:number;annualUtilitiesCents?:number;annualInternetCents?:number;annualCleaningCents?:number;establishmentCents?:number}) {
 const {plan,rooms,weeklyRoomRentCents,occupancyPercent}=params;
 const values=[weeklyRoomRentCents,params.parkingWeeklyCents??0,params.weeklyOperatingCents??0,params.annualUtilitiesCents??0,params.annualInternetCents??0,params.annualCleaningCents??0,params.establishmentCents??0];
 if(!values.every(n=>Number.isFinite(n)&&n>=0&&n<=1000000000)||!Number.isFinite(occupancyPercent)||occupancyPercent<0||occupancyPercent>100||!Number.isInteger(rooms)||rooms<1||rooms>1000)throw new RangeError('Invalid accommodation assumptions');
 const grossAnnual=Math.round((weeklyRoomRentCents*rooms*occupancyPercent/100+(params.parkingWeeklyCents??0))*52);
 const fee=websitePrice(plan,rooms);
 const operating=Math.round((params.weeklyOperatingCents??0)*52+(params.annualUtilitiesCents??0)+(params.annualInternetCents??0)+(params.annualCleaningCents??0));
 const afterFees=grossAnnual-fee.annualInc;
 return {grossAnnual,fee,operating,afterFees,afterOperating:afterFees-operating,firstYear:afterFees-operating-(params.establishmentCents??0)};
}
export type Inclusion = readonly [string,string,string,string];
const included='Within agreed scope', optional='Optional / extra', na='Not applicable', authority='Subject to authority and agreed scope', home='Homeowner';
export const WEBSITE_INCLUSIONS:readonly {group:string;rows:readonly Inclusion[]}[]=[
 {group:'Inspections and reporting',rows:[
 ['Property condition and inventory reports',included,included,optional],['Routine and follow-up property inspections',included,included,optional],['Room condition and inventory reports',na,included,included],['Routine room inspections',na,included,optional],['Exit inspections and records',included,included,'Room only'],['Pre-leasing inspections and photography',included,included,'Room only'],['Video walkthroughs and vacancy checks',included,included,optional]]},
 {group:'Marketing and placement',rows:[
 ['Marketing, enquiries and application hosting',included,included,included],['Applicant screening and reference checks',included,included,included],['Household compatibility assessment',na,included,included],['Viewings',included,included,'Within agreed allowance'],['Initial and replacement placements',included,included,included],['Resident onboarding and handover',included,included,included]]},
 {group:'Agreements and administration',rows:[
 ['Appropriate tenancy or accommodation agreements',included,included,included],['Renewals, variations and fee reviews',included,included,included],['House rules and accommodation inclusions',na,included,included],['Document signing, storage and departure administration',included,included,included],['Breach, termination and dispute documentation',included,included,'Administrative support'],['Security deposit or statutory bond administration','Where applicable','Where applicable','Where applicable']]},
 {group:'Payment and resident support',rows:[
 ['Payment monitoring, reminders and statements',authority,authority,authority],['Arrears administration',authority,authority,authority],['Resident enquiries and support',authority,included,included],['Household management and shared facilities',na,included,home],['Utilities and internet coordination',optional,included,home],['Parking and storage allocation',na,included,home],['Household dispute support',na,included,'Initial administrative support']]},
 {group:'Maintenance and access',rows:[
 ['Maintenance requests and contractor coordination',included,included,optional],['Contractor attendance and completed works inspections',included,included,optional],['Insurance claims administration',included,included,optional],['Cleaning and gardening coordination',optional,included,home],['Furniture and appliance coordination',optional,included,home],['Locksmith, key safe and key audit services',optional,optional,optional]]},
 {group:'Technology and records',rows:[
 ['Customer portal and service records',included,included,included],['Individual room and resident records',na,included,included],['Accommodation classification assessment',na,included,included]]},
];
