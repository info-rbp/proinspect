import { useState } from 'react';
import { Form, data, useActionData, useLoaderData, useNavigation, type ActionFunctionArgs, type LoaderFunctionArgs } from 'react-router';
import { platformEnv } from '../../../../packages/database/context';
import { digest } from '../../../../packages/auth/crypto';
import { enquirySchema, signEnquiry } from '../../../../packages/marketing/enquiry';
import { Turnstile } from '../../../../packages/ui/Turnstile';
import { BrandImage, type BrandImageKey } from '../../../marketing/app/components/brand-image';
import LegacyHome from '../../../marketing/app/routes/home';
import { receiveEnquiry } from '../../worker/features/enquiries.server';
import { apiError } from '../../worker/api';
import { showPrelaunch } from '../lib/prelaunch';
import './prelaunch.css';

export const meta = () => [
 {title:'Property Solutions. Built Around You. | ProInspect Property Services'},
 {name:'description',content:'Launching January 2027. Property services and connected technology for landlords, property investors and property management firms in Western Australia. Register for exclusive early-bird offers.'},
];
const headers={'Cache-Control':'private, no-store'};
const ROLES=['Landlord','Property Investor','Property Management Firm'] as const;
const COUNTS=['1','2 - 4','5 - 10','10+'] as const;
export function loader({request,context}:LoaderFunctionArgs) {
 const env=platformEnv(context);
 const local=env.APP_ENV==='local';
 return data({prelaunch:showPrelaunch(request,env.APP_ENV),requestKey:crypto.randomUUID(),siteKey:env.MARKETING_TURNSTILE_SITE_KEY,
 ready:!!(env.ENQUIRY_GATEWAY_SECRET&&env.DATA_ENCRYPTION_KEY&&(local||(env.MARKETING_TURNSTILE_SITE_KEY&&env.MARKETING_TURNSTILE_SECRET_KEY&&env.EMAIL_PROVIDER==='resend'&&env.EMAIL_FROM&&env.RESEND_API_KEY&&env.EVENTS)))},{headers});
}
export async function action({request,context}:ActionFunctionArgs) {
 const env=platformEnv(context), url=new URL(request.url);
 const local=env.APP_ENV==='local'&&['localhost','127.0.0.1','[::1]'].includes(url.hostname);
 const fail=(error:string,status=422)=>data({error,attempt:crypto.randomUUID()},{status,headers});
 if(!showPrelaunch(request,env.APP_ENV))return fail('Registration is not available.',404);
 if(request.headers.get('Origin')!==(local?url.origin:env.APP_ORIGIN))return fail('Reload the page before submitting.',403);
 if(!env.ENQUIRY_GATEWAY_SECRET||env.ENQUIRY_GATEWAY_SECRET.length<32||!env.DATA_ENCRYPTION_KEY||(!local&&(!env.MARKETING_TURNSTILE_SECRET_KEY||env.EMAIL_PROVIDER!=='resend'||!env.RESEND_API_KEY||!env.EMAIL_FROM||!env.EVENTS||!request.headers.get('CF-Connecting-IP'))))return fail('Registration is temporarily unavailable. Please contact info@proinspect.systems.',503);
 if(Number(request.headers.get('Content-Length')??0)>20000)return fail('Your registration is too large.',413);
 if(!request.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded'))return fail('Use the registration form.',415);
 const raw=await request.text();if(new TextEncoder().encode(raw).byteLength>20000)return fail('Your registration is too large.',413);
 const f=new URLSearchParams(raw);
 if(f.get('website'))return fail('Please submit the form directly.');
 const notes=(f.get('notes')??'').trim();
 if(notes.length>2000)return fail('Additional information must be 2,000 characters or fewer.');
 const parsed=enquirySchema.safeParse({requestKey:f.get('requestKey'),name:f.get('name'),email:f.get('email'),phone:f.get('phone')??'',kind:'portfolio',category:'portfolio',
 message:notes?('Additional information: '+notes):'No additional information supplied.',consent:f.get('consent')==='yes',
 launchRegistration:{role:f.get('role'),properties:f.get('properties'),launchConsent:f.get('consent')==='yes'}});
 if(!parsed.success)return fail('Check your name, email address, customer type, portfolio size and consent.');
 try{
  const body=JSON.stringify({input:parsed.data,origin:env.MARKETING_ORIGIN??'http://localhost:5174',clientKey:await digest(env.ENQUIRY_GATEWAY_SECRET+':ip:'+(request.headers.get('CF-Connecting-IP')??'local')),turnstile:f.get('turnstile')||undefined});
  const timestamp=String(Date.now());
  const result=await receiveEnquiry(env,new Request(new URL('/api/public/enquiries',url),{method:'POST',headers:{'Content-Type':'application/json','X-Enquiry-Time':timestamp,'X-Enquiry-Signature':await signEnquiry(env.ENQUIRY_GATEWAY_SECRET,timestamp,body)},body}));
  return data({reference:result.reference},{headers});
 }catch(error){const response=apiError(error);const result=await response.json() as {message?:string};return fail(result.message??'We could not confirm receipt. Please retry.',response.status);}
}
type Tile={title:string;copy:string;image:BrandImageKey};
const residential:Tile[]=[
 {title:'Residential Solutions',image:'residential',copy:'From property condition reports and routine inspections to tenancy administration, leasing support and ongoing property care, we help owners and property management teams stay on top of their responsibilities.'},
 {title:'Co-Living Spaces',image:'co-living',copy:'Explore new possibilities for your residential investment through shared accommodation, property setup, resident support and coordinated ongoing operations.'}
];
const commercial:Tile[]=[
 {title:'Commercial Solutions',image:'commercial',copy:'Commercial property inspections, condition reporting, on-site attendance, tenant engagement and operational support tailored to your assets and portfolio.'},
 {title:'Co-Working Spaces',image:'co-working',copy:'Explore the potential of your commercial investment with flexible workspace concepts, shared environments and tailored operating solutions.'}
];
const projects:Tile[]=[
 {title:'Construction Project Management',image:'construction',copy:'Support your property development through project planning, progress monitoring and coordinated project management.'},
 {title:'Modular Building',image:'modular',copy:'Explore flexible building opportunities for your portfolio, from additional accommodation to new property development concepts.'},
 {title:'Maintenance & Property Care',image:'maintenance',copy:'Protect the condition of your assets with practical maintenance coordination, preventative care, contractor support and common-property services.'}
];
function CTA({text='Register Your Interest',light=false}:{text?:string;light?:boolean}){return <a className={'pl-button'+(light?' pl-light':'')} href="#register">{text} <span aria-hidden="true">→</span></a>}
function ServiceBand({id,eyebrow,title,intro,tiles,stone=false}:{id:string;eyebrow:string;title:string;intro:string;tiles:Tile[];stone?:boolean}){
 return <section id={id} className={'pl-section'+(stone?' pl-stone':'')} aria-labelledby={id+'-heading'}><div className="pl-wrap"><p className="pl-eyebrow">{eyebrow}</p><h2 id={id+'-heading'}>{title}</h2><p className="pl-intro">{intro}</p><div className={'pl-grid '+(tiles.length===3?'pl-three':'pl-two')}>{tiles.map(t=><article className="pl-tile" key={t.title}><div className="pl-tile-photo"><BrandImage name={t.image}/></div><div className="pl-tile-copy"><h3>{t.title}</h3><p>{t.copy}</p><a className="pl-link" href="#register">Register Your Interest <span aria-hidden="true">↗</span></a></div></article>)}</div>{id==='projects'&&<p className="pl-note">Project and specialist services are subject to confirmed scope, applicable approvals and availability.</p>}</div></section>
}
const panels=[
 {name:'Overview',title:'Portfolio overview',description:'Your property activity at a glance',metrics:[['Properties','8'],['Scheduled visits','3'],['Open requests','2'],['Issued reports','12']],rows:[['Routine inspection','Scheduled'],['Condition report','Available'],['Maintenance request','In progress']]},
 {name:'Properties',title:'My properties',description:'Illustrative portfolio directory',metrics:[['Residential','6'],['Commercial','2']],rows:[['Residential property A','Active'],['Commercial property B','Active'],['Residential property C','Active']]},
 {name:'Inspections',title:'Inspections',description:'Arrange and follow property inspections',metrics:[['Upcoming','3'],['Completed','12']],rows:[['Routine inspection','Scheduled'],['Property condition report','Issued'],['Exit inspection','Under review']]},
 {name:'Maintenance',title:'Maintenance',description:'Track requests and authorised work',metrics:[['Open requests','2'],['Completed work','5']],rows:[['Garden maintenance','Under review'],['Door repair','In progress'],['Contractor attendance','Completed']]},
 {name:'Documents',title:'Documents & reports',description:'Your authorised property records',metrics:[['Issued reports','12'],['Awaiting review','2']],rows:[['Routine inspection report','Available'],['Entry condition report','Available'],['Works report','Under review']]},
];
function PlatformPreview(){const [selected,setSelected]=useState(0);const p=panels[selected];return <div className="pl-dashboard"><div className="pl-dash-top"><strong>ProInspect</strong><span>Property workspace</span></div><div className="pl-dash-body"><div className="pl-dash-nav" aria-label="Example workspace">{panels.map((item,i)=><button key={item.name} type="button" aria-pressed={i===selected} onClick={()=>setSelected(i)}>{item.name}</button>)}</div><div className="pl-dash-main" aria-live="polite"><h3>{p.title}</h3><p>{p.description}</p><div className="pl-metrics">{p.metrics.map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><h4>Recent activity</h4>{p.rows.map(([label,status])=><div className="pl-dash-row" key={label}><span>{label}</span><span>{status}</span></div>)}</div></div><div className="pl-dash-foot">Illustrative platform concept · Sample data</div></div>}
function Registration(){
 const settings=useLoaderData<typeof loader>(),result=useActionData<typeof action>(),pending=useNavigation().state!=='idle';
 const [requestKey]=useState(settings.requestKey);
 const error=result&&'error' in result?result.error:undefined;
 const reference=result&&'reference' in result?result.reference:undefined;
 const attempt=result&&'attempt' in result?result.attempt:undefined;
 return <section id="register" className="pl-register" aria-labelledby="register-heading"><div className="pl-wrap pl-register-grid"><div><p className="pl-eyebrow">Launching January 2027</p><h2 id="register-heading">Let’s make property<br/>work better.</h2><p>Whether you're a landlord, property investor or property management firm, register your interest and be among the first to discover a more connected approach to property services.</p><div className="pl-offer"><p className="pl-eyebrow">Exclusive early-bird offer</p><h3>Register early.<br/>Unlock exclusive discounts.</h3><p>Sign up before our January launch to access exclusive early-bird discounts on eligible ProInspect services and subscriptions.</p><p className="pl-note">Offer details, eligibility and applicable terms will be confirmed at launch.</p></div><p className="pl-contact">General enquiries<br/><a href="mailto:info@proinspect.systems">info@proinspect.systems</a><br/><br/>Perth &amp; Peel, Western Australia<br/>Other locations by arrangement.</p></div>
 <div className="pl-form-card">{reference?<div role="status"><p className="pl-eyebrow">Registration received</p><h3>Thank you for registering.</h3><p>Your interest has been recorded and our team will be notified. Your reference is <strong>{reference}</strong>. This is not a booking, subscription or payment.</p><a href="#main" className="pl-link">Back to top ↑</a></div>:<><h3>Register Your Interest</h3><p>Tell us about yourself and your property portfolio to receive launch updates and early-bird offers.</p>{!settings.ready?<p role="status" className="pl-error">Online registration is temporarily unavailable. Please email <a href="mailto:info@proinspect.systems">info@proinspect.systems</a>.</p>:<Form method="post" aria-label="Early-bird registration"><input type="hidden" name="requestKey" value={requestKey}/><div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div><label htmlFor="pl-name">Full name</label><input id="pl-name" name="name" autoComplete="name" minLength={2} maxLength={100} required placeholder="Your first and last name"/><label htmlFor="pl-role">Who You Are</label><select id="pl-role" name="role" required defaultValue=""><option value="" disabled>Please select</option>{ROLES.map(r=><option key={r}>{r}</option>)}</select><div className="pl-form-grid"><div><label htmlFor="pl-email">Email address</label><input id="pl-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com"/></div><div><label htmlFor="pl-phone">Phone number (optional)</label><input id="pl-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="04XX XXX XXX"/></div></div><label htmlFor="pl-count">How many properties?</label><select id="pl-count" name="properties" required defaultValue=""><option value="" disabled>Select portfolio size</option>{COUNTS.map(c=><option key={c}>{c}</option>)}</select><label htmlFor="pl-notes">Anything we need to know? (optional)</label><textarea id="pl-notes" name="notes" rows={4} maxLength={2000} placeholder="Tell us about your properties, business or the support you're looking for."/><p className="pl-note">Please do not include confidential tenant information, property access codes or other sensitive records.</p><label className="pl-consent"><input name="consent" type="checkbox" value="yes" required/><span>I agree to receive ProInspect launch communications and early-bird offers, and to be contacted about my enquiry. I can unsubscribe at any time.</span></label><p className="pl-note"><a href="/privacy">Privacy information</a></p><Turnstile key={attempt||'initial'} siteKey={settings.siteKey} action="enquiry"/>{error&&<p className="pl-error" role="alert">{error}</p>}<button className="pl-button pl-submit" type="submit" disabled={pending}>{pending?'Sending registration…':'Register for Early-Bird Offers →'}</button></Form>}</>}</div></div></section>
}
export default function Prelaunch(){const {prelaunch}=useLoaderData<typeof loader>();if(!prelaunch)return <LegacyHome/>;return <div className="pl-site"><header className="pl-header"><div className="pl-wrap pl-header-inner"><a href="/" className="pl-brand" aria-label="ProInspect home">ProInspect<span>PROPERTY SERVICES</span></a><CTA light/></div></header><div className="pl-launch">COMING SOON — LAUNCHING JANUARY 2027</div><main id="main" tabIndex={-1}>
 <section className="pl-hero pl-stone"><div className="pl-wrap pl-split"><div><p className="pl-eyebrow">Your property. Your investment. Your partner.</p><h1>Property Solutions.<br/>Built Around You.</h1><p className="pl-intro">Introducing a more connected approach to property ownership and operations. ProInspect is bringing practical property services, innovative solutions and digital technology together for landlords, property investors and property management firms across Western Australia.</p><div className="pl-actions"><CTA/><a className="pl-link" href="#solutions">Explore Our Solutions ↗</a></div><p className="pl-note">Register before launch to receive exclusive early-bird offers.</p></div><div className="pl-hero-photo"><BrandImage name="residential" priority/></div></div></section>
 <div className="pl-audience"><div className="pl-wrap pl-three pl-grid"><div><h3>For Landlords</h3><p>Stay in control of your rental property.</p></div><div><h3>For Property Investors</h3><p>Support and develop your property portfolio.</p></div><div><h3>For Property Management Firms</h3><p>Extend your team's operational capacity.</p></div></div></div>
 <ServiceBand id="solutions" eyebrow="Residential property services" title="More support. Less administration." intro="Whether you self-manage a single rental, own an investment portfolio or oversee properties on behalf of your clients, our residential solutions are designed to simplify your workload and support the long-term care of your properties." tiles={residential}/>
 <ServiceBand id="commercial-solutions" eyebrow="Commercial property services" title="Make your commercial property work better." intro="Practical solutions for investors, commercial landlords and property management firms looking to care for, improve and make better use of their commercial assets." tiles={commercial} stone/>
 <ServiceBand id="projects" eyebrow="Building, developing and maintaining property" title="Build it. Improve it. Keep it working." intro="From developing new investments to protecting the condition of existing assets, discover solutions designed around your property's next chapter." tiles={projects}/>
 <section className="pl-section pl-stone"><div className="pl-wrap pl-split"><BrandImage name="leasing"/><div><p className="pl-eyebrow">Leasing and tenancy support</p><h2>Support every stage of the leasing journey.</h2><p>From preparing a property for market to coordinating open homes, property viewings and application administration, ProInspect is developing solutions to support landlords and property management firms.</p><p>Our approach is designed to reduce your administrative workload while keeping the responsible owner or property manager in control.</p><a className="pl-link" href="#register">Register Your Interest ↗</a></div></div></section>
 <section className="pl-section pl-deep"><div className="pl-wrap pl-split"><BrandImage name="innovation"/><div><p className="pl-eyebrow">Innovation with purpose</p><h2>Innovative property solutions.<br/>Connected by design.</h2><p>Property ownership is evolving. The way you look after your investments should evolve with it.</p><p>We're bringing together practical expertise, on-the-ground support and connected technology to help landlords and property professionals operate more effectively, reduce administrative demands and focus on the things that matter most.</p><a className="pl-link" href="#platform">Discover Our Platform ↗</a></div></div></section>
 <section id="platform" className="pl-section pl-sage"><div className="pl-wrap pl-split"><div><p className="pl-eyebrow">Introducing the ProInspect Platform</p><h2>Your entire property portfolio.<br/>Connected in one place.</h2><p>We're building a digital property services platform designed to give landlords, investors and property management firms greater visibility, control and flexibility over their properties.</p><div className="pl-benefits">{[
 ['One connected property workspace','Keep your properties, tenancies and relevant service history organised.'],
 ['Arrange and track services','Plan inspections, submit maintenance requests and follow the progress of work.'],
 ['Reports, documents and communication','Access authorised records, inspection reports and property updates in one place.'],
 ['Built around your role','Dedicated experiences for owners, property management teams and authorised tenants.']
 ].map(([t,c])=><div key={t}><span aria-hidden="true">✓</span><div><h3>{t}</h3><p>{c}</p></div></div>)}</div></div><div><PlatformPreview/><p className="pl-note">Explore the example workspace tabs. Features will become available as their release requirements are completed.</p></div></div></section>
 <section className="pl-section pl-stone"><div className="pl-wrap pl-split pl-reverse"><BrandImage name="subscription-care"/><div><p className="pl-eyebrow">ProInspect subscriptions</p><h2>A smarter way to support your property portfolio.</h2><p>Looking after property shouldn't mean arranging every inspection, visit and service separately.</p><p>Our subscription solutions are designed to bring together recurring property services and ongoing operational support. Whether you own one property, an investment portfolio or manage properties on behalf of clients, we'll work with you to find the appropriate arrangement.</p><CTA text="Register for Early-Bird Offers"/></div></div></section>
 <section className="pl-section"><div className="pl-wrap"><p className="pl-eyebrow">Our commitment to you</p><h2>Supporting the people behind the properties.</h2><p>We understand that every owner, investor and property management business has different priorities.</p><div className="pl-grid pl-three pl-principles">{[
 ['We understand your priorities.','Your investments, your clients and your business objectives shape the support we provide.'],
 ['We adapt to your portfolio.','Flexible property solutions, from a single rental to a growing property management business.'],
 ['We keep you connected.','Practical services, clear communication and connected technology to keep you informed.']
 ].map(([t,c])=><article key={t}><h3>{t}</h3><p>{c}</p></article>)}</div></div></section>
 <Registration/></main><footer className="pl-footer"><div className="pl-wrap"><div className="pl-footer-inner"><div><a href="/" className="pl-brand">ProInspect<span>PROPERTY SERVICES</span></a><p>Innovative property solutions for landlords, property investors and property management firms across Western Australia.</p></div><div><strong>Launching January 2027</strong><p>proinspect.systems</p><a href="/privacy">Privacy information</a></div></div><div className="pl-legal">© {new Date().getFullYear()} ProInspect Property Services Pty Ltd · ABN 52 703 550 609 · ACN 703 550 609</div></div></footer></div>}
