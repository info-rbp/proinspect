import { Link, useLoaderData, type LoaderFunctionArgs, type MetaFunction } from 'react-router';
import { runtimeContext } from '../../../../packages/database/context';
import { v2ByPath, v2ByRef, v2Children } from '../../../../packages/marketing/public-sitemap-v2';
import { EditorialHero } from '../components/editorial';
import { ServiceSection, ServiceTiles, ServiceProcess, ServiceCta } from '../components/service-page';
import type { BrandImageKey } from '../components/brand-image';
import { seo } from '../lib/seo';

const copy:Record<string,string> = {
 '2.2.3':'An inventory discussion focuses on nominated furnishings, appliances, fixtures and other items, alongside an agreed record of condition.',
 '2.2.4':'Before marketing a rental, discuss a visible-condition review, presentation and matters requiring attention before a new tenancy.',
 '2.3.1':'Discuss an advertised inspection session, lawful access, attendance and visitor follow-up with the authorised leasing representative.',
 '2.3.2':'Explore individually arranged property viewings with the responsible leasing representative.',
 '2.3.3':'Discuss a visual walkthrough of the property, the intended audience, recording permissions and approved use of the video.',
 '2.3.4':'Discuss property photography, access, presentation and how approved photographs will be used.',
 '2.3.5':'Discuss a schedule for checking a vacant property, nominated observations and escalation of identified concerns.',
 '2.3.6':'Explore the presentation, approved advertising content and viewing arrangements required for marketing a property.',
 '2.4.1.1':'Discuss the nominated application pathway, applicant information, authority and responsibilities of the landlord or agency.',
 '2.4.1.2':'Discuss authorised reference checks and applicant consent. The responsible party retains the tenancy decision.',
 '2.4.2':'Discuss authorised tenancy documentation and the applicable prescribed form. Tenancy decisions remain with the responsible parties.',
 '2.4.3':'Discuss move-in timing, authorised access, keys, condition documentation and handover responsibilities.',
 '2.5.4':'Discuss factual documentation of an incident, insurer requirements and authorised coordination; the insurer determines claim outcomes.',
 '2.6.1':'Discuss custody, authorised release, secure storage and records for access devices.',
 '2.6.2':'Discuss a suitable key safe, consent to installation and secure handling of access details.',
 '2.6.3':'Discuss the required locksmith work, authority to change access and separately approved specialist attendance.',
 '2.6.4':'Discuss the reconciliation of nominated keys and access devices against authorised custody records.',
 '2.7.2':'Discuss outgoing condition records, lawful access and the role of the outgoing tenant in the review.',
 '2.7.3':'Discuss the factual exit records needed for the responsible parties to address the bond.',
 '2.8.1':'Discuss bond documentation and authorised lodgement arrangements. ProInspect is not represented as the holder of bond money.',
 '2.8.2':'Discuss records and authorised documentation for a change to the security bond.',
 '2.8.3':'Discuss the agreed supporting information for the responsible parties to review a joint bond disposal.',
 '2.8.4':'Discuss factual records that may support the responsible parties in resolving a bond dispute; no legal outcome is promised.',
 '2.10.1':'Discuss factual documentation and administrative support for the responsible party. Legal action and decisions require appropriate authority.',
 '2.10.2':'Discuss the nature of the matter and a possible referral; this is not legal advice or a promise of representation.',
 '2.10.3':'Discuss factual records of goods remaining at a property and the responsible party’s applicable legal process.',
 '4.1':'Co-Spaces describes shared living and working environments. The suitability, setup and management arrangements depend on the property and agreed scope.',
 '4.4.3':'Timing depends on property suitability, approvals, scope, access, approved works and readiness. A timetable is agreed after assessment.',
 '4.5':'Compare the assumptions behind a conventional property arrangement and a shared-space arrangement, including income, occupancy, costs and vacancy.',
 '4.5.2':'Any Co-Working income example must account for occupancy, workspace pricing, utilities, cleaning, maintenance and other operating costs. No forecast is currently approved.',
 '4.8.3':'Fees depend on the assessed property, agreed setup and ongoing scope. No new fee schedule is established by this page.',
 '4.8.4':'Discuss property suitability, authority, intended use, approvals and readiness before any engagement is agreed.',
 '5.2':'Discuss the issue, review the required scope, obtain approvals, coordinate authorised work and document the outcome.',
 '6.1':'Project management may involve agreed coordination, progress visibility and handover support. Responsibilities depend on the reviewed project scope.',
 '6.2':'Discuss project requirements, scope and authority before planning, coordinating and reviewing agreed work.',
 '7.1':'Modular construction uses off-site manufactured components or modules, subject to project-specific design, site and approval requirements.',
 '7.3':'Consider the design brief, site suitability, approvals, manufacturing, delivery and installation with the responsible providers.',
 '7.4.1':'A building permit pathway depends on the project, site and relevant approvals. Confirm requirements with the responsible building practitioner and authority.',
 '7.5':'Discuss how a modular project may connect with property setup and ongoing support. Each scope is separately reviewed.',
 '7.6':'Explore a proposed rental-property project and its potential operating arrangement. No investment return, tenancy or construction availability is guaranteed.',
 '8.1':'Find the right assistance for an advertised property, an inspection or a maintenance concern. Your responsible landlord or property manager retains tenancy decisions.',
 '8.2':'Confirm the inspection arrangements with the responsible party, prepare relevant information and follow the agreed lawful access process.',
 '10.1.1':'Subscriptions describe ongoing agreed property support rather than an automatic entitlement to every service.',
 '10.1.2':'An agreed recurring scope can connect property tasks, documented outcomes and ongoing support. Inclusions and exclusions depend on the approved agreement.',
 '10.5':'Contact ProInspect to discuss the property, proposed support, eligibility and approved terms before any subscription is established.',
};
const groups:Record<string,string> = {
 '3':'Commercial services are proposed and subject to approved scope and availability. No commercial booking or paid plan is enabled.',
 '4':'Discuss the property, suitability, setup and agreed ongoing responsibilities. No new management entitlement or fee is established.',
 '5':'Maintenance support is subject to authority, agreed scope, approvals and contractor availability.',
 '6':'Construction project support remains enquiry-only and subject to an approved scope.',
 '7':'Modular information is conceptual until provider, design, specifications and approvals have been verified.',
 '10':'New subscription concepts are subject to approved terms, pricing, eligibility and availability. No paid plan is activated.',
};
const images:Record<string,BrandImageKey> = {'2':'residential','3':'commercial','4':'co-living','5':'maintenance','6':'construction','7':'modular','8':'leasing','9':'leasing','10':'subscription-care','11':'innovation'};
export function loader({request,context}:LoaderFunctionArgs) {
 const path=new URL(request.url).pathname.replace(/\.data$/,'').replace(/\/$/,'');
 const page=v2ByPath(path);
 if(!page||page.mode!=='review') throw new Response('Not found',{status:404});
 // New editorial copy is a review draft. No production release through this route.
 const env=context.get(runtimeContext).env as Record<string,string>;
 if(env.APP_ENV==='production') throw new Response('Not available',{status:404,headers:{'X-Robots-Tag':'noindex, nofollow'}});
 return page;
}
export const meta:MetaFunction<typeof loader>=({loaderData:p})=>p?seo(p.title,'ProInspect website design review: '+p.title,p.path,{noindex:true}):[];
export default function V2Page(){
 const p=useLoaderData<typeof loader>(), root=p.ref.split('.')[0], parent=p.parent?v2ByRef(p.parent):undefined;
 const children=v2Children(p.ref), primary=v2ByRef(root), image=images[root]??'residential';
 const lead=copy[p.ref]??(p.type==='PT06-C'?'Review the relevant statutory or contractual document before taking action. This preview does not contain an approved form or legal determination.':p.type==='PT05-C'?'Explore the named modular design concept. Verified imagery, floor plans, dimensions and specifications have not yet been supplied.':groups[root]??'Explore the relevant property requirements and discuss the appropriate next step with ProInspect.');
 const enquiry='/contact?topic='+encodeURIComponent(p.title);
 const crumbs=p.ref.split('.').slice(0,-1).map((_,i)=>v2ByRef(p.ref.split('.').slice(0,i+1).join('.'))!).filter(Boolean).map(x=>({label:x.title,to:x.href}));
 const tiles=children.map(c=>({title:c.title,copy:copy[c.ref]??(c.mode==='review'?'Explore this proposed topic.':'View existing information and guidance.'),href:c.href,action:'Explore '+c.title}));
 const contact=<ServiceCta title={'Discuss '+p.title.toLowerCase()+'.'} copy="Tell us what the property needs. Scope, eligibility, fees and availability are confirmed before any engagement." label="Contact Us" href={enquiry}/>;
 return <div data-page-type={p.type} data-sitemap-ref={p.ref} data-public-review="true">
  <EditorialHero eyebrow={primary?.title??'ProInspect'} title={p.title} intro={lead} image={image} breadcrumbs={[...crumbs,{label:p.title}]} primary={{label:'Contact Us',to:enquiry}} band={p.type==='PT05-A'?'service-hero':undefined}/>
  <div className="site-container"><p className="notice" role="note">Design review only — new content and operational availability require acceptance. Illustrative photography does not depict a specific listed property or modular model.</p></div>
  {children.length>0&&<ServiceSection eyebrow={p.title} title="Explore the available information" neutral><ServiceTiles items={tiles}/></ServiceSection>}
  {p.type==='PT05-A'&&<>
   <ServiceSection eyebrow="Purpose and scope" title="Define the instruction" band="purpose-and-scope" neutral><ServiceTiles items={[{title:'Requirements',copy:lead},{title:'Inclusions and exclusions',copy:'The precise activities, boundaries, authority and exclusions must be approved before this offering can be published.'},{title:'Preparation',copy:'Identify the property, responsible party and intended outcome. Do not submit confidential access details through public enquiries.'}]}/></ServiceSection>
   <ServiceSection eyebrow="Documented outcome" title="Agree the required record" band="documented-outcome"><p>Any deliverable must be approved for the accepted scope. No sample report or certification is represented as an issued record.</p></ServiceSection>
   <ServiceSection eyebrow="Delivery and preparation" title="From discussion to an agreed instruction" band="delivery-and-preparation" neutral><ServiceProcess steps={[{title:'Discuss',copy:'Identify the property and objective.'},{title:'Review',copy:'Confirm authority, scope and requirements.'},{title:'Agree',copy:'Confirm fees, availability and responsibilities before proceeding.'}]}/></ServiceSection>
   <ServiceSection eyebrow="Guidance" title="Related information" band="guidance-and-related-services"><p>Review the relevant <Link to={parent?.href??'/services'}>{parent?.title??'service category'}</Link> and <Link to="/help-centre">Help Centre</Link>.</p></ServiceSection>
   <ServiceCta band="booking-and-conversion" title="Discuss your requirements." copy="This proposed service is not available for direct booking from this preview." label="Contact Us" href={enquiry}/>
  </>}
  {p.type==='PT05-B'&&<><ServiceSection eyebrow="Proposed offering" title="Scope, inclusions and fees" neutral><p>Specific inclusions, exclusions, charges and eligibility are not approved for publication on this page.</p><p><Link to="/subscription-terms">Review existing subscription information</Link>.</p></ServiceSection><ServiceSection eyebrow="Onboarding" title="Establish an agreed arrangement"><ServiceProcess steps={[{title:'Contact',copy:'Describe the property and requirements.'},{title:'Review',copy:'Discuss eligibility, scope and approved terms.'},{title:'Agree',copy:'Confirm the arrangement before commencing.'}]}/></ServiceSection>{contact}</>}
  {p.type==='PT05-C'&&<><ServiceSection eyebrow="Design specifications" title="Design and floor plan" neutral><p>Model-specific imagery, dimensions, layouts, inclusions and pricing require supplier-approved materials. No specifications are inferred from the design name.</p><Link to="/modular">Explore modular construction</Link></ServiceSection>{contact}</>}
  {p.type==='PT06-B'&&<><ServiceSection eyebrow="Process guidance" title="Prepare, review and confirm" neutral><ServiceProcess steps={[{title:'Prepare',copy:lead},{title:'Review',copy:'Confirm the relevant requirements with the responsible party.'},{title:'Confirm',copy:'Agree next steps, timing and responsibilities before proceeding.'}]}/></ServiceSection>{contact}</>}
  {p.type==='PT06-C'&&<><ServiceSection eyebrow="Document information" title={p.title} neutral><p>Approved source, effective date and current document version have not been supplied for this new page. No downloadable or executable statutory form is provided here.</p><Link to="/help-centre">Help Centre</Link></ServiceSection>{contact}</>}
  {p.type==='PT07-A'&&<><ServiceSection eyebrow="Next steps" title="Find the appropriate pathway" neutral><p>{p.ref.startsWith('9.')?'Choose an advertised property to find its actual inspection or application options. Existing applications can be resumed through the secure recovery pathway.':p.ref==='5.5'||p.ref==='5.6'||p.ref==='8.3'?'Contact your responsible property manager for urgent or existing tenancy matters. Existing authorised operational requests stay in the separate platform.':'Contact ProInspect to discuss this request. This preview does not create a booking, account or application.'}</p>{p.ref.startsWith('9.')&&<Link className="button" to="/leasing">Browse advertised properties</Link>}</ServiceSection>{contact}</>}
  {!['PT05-A','PT05-B','PT05-C','PT06-B','PT06-C','PT07-A'].includes(p.type)&&<>{children.length===0&&<ServiceSection eyebrow="More information" title="Related resources" neutral><ServiceTiles items={[{title:parent?.title??'ProInspect information',copy:'Return to the related section.',href:parent?.href??'/information'},{title:'Help Centre',copy:'Find existing guidance and assistance.',href:'/help-centre'}]}/></ServiceSection>}{contact}</>}
 </div>;
}
