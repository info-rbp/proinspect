import '../../../../packages/ui/contact.css';
import { useState } from 'react';
import { Form,Link,useLoaderData,useActionData,useNavigation,data,type LoaderFunctionArgs,type ActionFunctionArgs } from 'react-router';
import { runtimeContext } from '../../../../packages/database/context';
import { enquirySchema,signEnquiry } from '../../../../packages/marketing/enquiry';
import { digest } from '../../../../packages/auth/crypto';
import { SERVICE_SEEDS as SERVICES } from '../../../../packages/service-catalogue/index';
import { Field } from '../../../../packages/ui/components';
import { Turnstile } from '../../../../packages/ui/Turnstile';
import { seo } from '../lib/seo';
import { EditorialHero } from '../components/editorial';
import { HOSTED_MARKETING_ORIGIN } from '../../../../packages/marketing/website-environment';
export const meta=()=>seo('Contact ProInspect — Property Inspections & Support in WA','Talk to ProInspect about Residential property inspections, maintenance attendance and portfolio support in Western Australia.','/contact');
export function loader({request,context}:LoaderFunctionArgs) {
 const env=context.get(runtimeContext).env as Record<string,string>;
 const url=new URL(request.url),requested=url.searchParams.get('service')??'';
 const rawTopic=url.searchParams.get('topic')??'';
 const requestedTopic=rawTopic==='co-space-discovery-call'?'co-living-discovery-call':rawTopic;
 const topics:Record<string,string>={
  'open-homes':'I would like to discuss scheduled Open Home support for my Residential property.',
  'private-viewings':'I would like to discuss a private property viewing and availability.',
  'tenancy-agreements':'I would like to discuss authorised Residential tenancy agreement documentation support.',
  'incidents':'I would like to discuss incident documentation or specialist follow-up at a rental property.',
  'access':'I would like to discuss authorised access, keys and property attendance.',
  'vacate':'I would like to discuss vacate support and outgoing property inspection arrangements.',
  'bond':'I would like to discuss bond-related records and administrative support.',
  'bond-disputes':'I would like to discuss the factual records needed for a bond-related enquiry.',
  'co-living-discovery-call':'I would like to request a Co-Living discovery call about my residential property.',
  'roomshare':'I live in my home and would like to discuss offering spare bedrooms through RoomShare, household suitability and the accommodation support subscription.',
  'subscription':'I would like to discuss the fixed monthly ProInspect subscription plans and agreed inclusions.',
  'co-living':'I own or represent a residential property and would like to discuss a Co-Living suitability assessment, potential furnishing and the proposed operating arrangement.'
 };
 const initialMessage=topics[requestedTopic]??(requestedTopic?'I would like to discuss '+requestedTopic.slice(0,150)+'.':'');
 return data({requestKey:crypto.randomUUID(),serviceId:SERVICES.some(s=>s.id===requested&&s.sectors.includes('residential'))?requested:'',initialMessage,
 requestedTopic,siteKey:env.MARKETING_TURNSTILE_SITE_KEY,ready:url.origin!==HOSTED_MARKETING_ORIGIN&&Boolean(env.ENQUIRY_GATEWAY_SECRET&&(env.APP_ENV==='local'||env.MARKETING_TURNSTILE_SITE_KEY)),local:env.APP_ENV==='local'},
 {headers:{'Cache-Control':'no-store'}});
}
/** Shared submission path for both the original marketing build and the unified Worker. */
export async function submitContact({request,context}:ActionFunctionArgs,
  deliver: typeof fetch = fetch) {
 const env=context.get(runtimeContext).env as Record<string,string>;
 const fail=(message:string,status=422,fields:Record<string,string[]|undefined>={})=>data({error:message,fields,attempt:crypto.randomUUID()},{status,headers:{'Cache-Control':'no-store'}});
 const url=new URL(request.url),local=env.APP_ENV==='local'&&['localhost','127.0.0.1','[::1]'].includes(url.hostname);
 if(url.origin===HOSTED_MARKETING_ORIGIN)return fail('Sandbox enquiry submission is not yet enabled.',503);
 if(request.headers.get('Origin')!==(local?url.origin:env.APP_ORIGIN))return fail('Reload the contact page before submitting.',403);
 if(!env.ENQUIRY_GATEWAY_SECRET||env.ENQUIRY_GATEWAY_SECRET.length<32)return fail('The enquiry service is not configured yet.',503);
 if(Number(request.headers.get('Content-Length')??0)>20000)return fail('Your enquiry is too large.',413);
 const raw=await request.text();if(new TextEncoder().encode(raw).byteLength>20000)return fail('Your enquiry is too large.',413);
 const form=new URLSearchParams(raw);
 if(form.get('website'))return fail('Please submit the form directly.',422);
 const roomshare=form.get('category')==='roomshare';
 const category=roomshare?'other':form.get('category')||undefined;
 const kind=category?(['service','strata','other'].includes(String(category))?category:'portfolio'):form.get('kind');
 const parsed=enquirySchema.safeParse({...Object.fromEntries(form),kind,category,...(roomshare?{message:('RoomShare enquiry: '+String(form.get('message')??'')).slice(0,4000)}:{}),serviceId:form.get('serviceId')||undefined,consent:form.get('consent')==='yes'});
 if(!parsed.success)return fail('Check the highlighted fields.',422,parsed.error.flatten().fieldErrors);
 const target=env.PLATFORM_ORIGIN||env.APP_ORIGIN||'http://localhost:5173',host=new URL(target);
 if(!local&&host.protocol!=='https:')return fail('The enquiry service is not configured yet.',503);
 try {
  const body=JSON.stringify({input:parsed.data,origin:env.MARKETING_ORIGIN||env.APP_ORIGIN,
    clientKey:await digest(`${env.ENQUIRY_GATEWAY_SECRET}:ip:${request.headers.get('CF-Connecting-IP')||'local'}`),turnstile:form.get('turnstile')||undefined});
  const timestamp=String(Date.now());
  // Workers supports manual redirects; never forward signed contact data to a redirect target.
  const response=await deliver(`${target}/api/public/enquiries`,{method:'POST',headers:{'Content-Type':'application/json','X-Enquiry-Time':timestamp,'X-Enquiry-Signature':await signEnquiry(env.ENQUIRY_GATEWAY_SECRET,timestamp,body)},body,redirect:'manual',signal:AbortSignal.timeout(15000)});
  if(response.status>=300&&response.status<400)throw new Error('ENQUIRY_REDIRECT_REJECTED');
  const result=await response.json() as {reference?:string;message?:string;fields?:Record<string,string[]>};
  if(!response.ok)return fail(result.message||'The enquiry could not be saved. Please retry.',response.status,result.fields);
  return data({reference:result.reference},{headers:{'Cache-Control':'no-store'}});
 }catch{return fail('We could not confirm receipt. Your text remains here; retrying will not create a second enquiry.',503);}
}
export const action = submitContact;

export default function Contact() {
 const settings=useLoaderData<typeof loader>(),result=useActionData<any>(),pending=useNavigation().state!=='idle';
 const [requestKey]=useState(settings.requestKey);
 const field=(name:string)=>({'aria-invalid':!!result?.fields?.[name],'aria-describedby':result?.fields?.[name]?`${name}-error`:undefined});
 const error=(name:string)=>result?.fields?.[name]?.length?<p className="error-text" id={`${name}-error`}>{result.fields[name].join(' ')}</p>:null;
 return <>
  <EditorialHero eyebrow="Contact" title="Let’s talk about your property." intro="Tell us about your residential rental, Co-Living property, RoomShare, leasing, maintenance or subscription enquiry. We will confirm the appropriate next step." image="maintenance" />
  <section className="section mkt-section mkt-contact-section"><div className="site-container contact-grid mkt-contact-grid">
   <article className="panel mkt-contact-form-panel">
    {result?.reference?<div role="status" className="stack"><h2>Your enquiry has been received.</h2><p>Reference <strong>{result.reference}</strong></p><p>ProInspect will review your requirements and contact you using the details supplied. This is not a confirmed booking or an account registration.</p><Link className="button" to="/services">Explore services</Link></div>:<>
    <p className="eyebrow">Start a conversation</p><h2>How can we help?</h2><p>Share a little about the property and the support you need.</p><p className="small">Use general property information only. Do not include keys, access codes, confidential evidence or sensitive tenant information.</p>
    {!settings.ready&&<p role="status">Online enquiries are not available on this preview. Use synthetic information for testing; do not enter real customer or property information.</p>}
    <Form method="post" reloadDocument className="form" aria-label="Property enquiry">
      <input type="hidden" name="requestKey" value={requestKey}/>
      <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
      <Field label="Your name" name="name"><input name="name" required minLength={2} maxLength={100} autoComplete="name" {...field('name')}/></Field>{error('name')}
      <Field label="Email address" name="email"><input name="email" required type="email" maxLength={254} autoComplete="email" {...field('email')}/></Field>{error('email')}
      <div className="grid-2"><Field label="Phone (optional)" name="phone"><input name="phone" maxLength={40} type="tel" autoComplete="tel"/></Field><Field label="Organisation (optional)" name="organisation"><input name="organisation" maxLength={180} autoComplete="organization"/></Field></div>
      <Field label="What would you like to discuss?" name="category"><select name="category" aria-label="What would you like to discuss?" defaultValue={settings.serviceId?'service':settings.requestedTopic.startsWith('co-living')?'co-living':settings.requestedTopic==='roomshare'?'roomshare':settings.requestedTopic==='subscription'?'subscription':'portfolio'}><option value="service">An individual property service</option><option value="portfolio">Portfolio or outsourced operations</option><option value="residential">Residential support</option><option value="co-living">Co-Living support</option><option value="roomshare">RoomShare support</option><option value="maintenance">Maintenance or property care</option><option value="subscription">Subscription enquiry</option><option value="other">Another requirement</option></select></Field>
      <Field label="Service (optional)" name="serviceId"><select name="serviceId" defaultValue={settings.serviceId}><option value="">Help me choose</option>{SERVICES.filter(s=>s.sectors.includes('residential')).map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>{error('serviceId')}
      <div className="grid-2"><Field label="Suburb or locality (optional)" name="suburb"><input name="suburb" maxLength={100} autoComplete="address-level2"/></Field><Field label="Postcode (optional)" name="postcode"><input name="postcode" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} autoComplete="postal-code" {...field('postcode')}/></Field></div>{error('postcode')}
      <Field label="How can ProInspect help?" name="message"><textarea name="message" required minLength={15} maxLength={4000} rows={6} defaultValue={settings.initialMessage} {...field('message')}/></Field>{error('message')}
      <label className="check"><input type="checkbox" name="consent" value="yes" required/>I agree to ProInspect using these details to respond to this enquiry. This does not subscribe me to marketing.</label>{error('consent')}
      <p className="small"><Link to="/privacy">Privacy information</Link>. This form is not monitored as an emergency service.</p>
      <Turnstile key={result?.attempt||'initial'} siteKey={settings.siteKey} action="enquiry"/>
      {result?.error&&<div className="notice warning" role="alert">{result.error}</div>}
      <button className="button" disabled={pending||!settings.ready}>{pending?'Sending enquiry...':'Send enquiry'}</button>
    </Form></>}
   </article>
   <aside className="stack mkt-contact-sidebar">
    <section className="panel mkt-contact-support-panel pi-contact-direct"><p className="eyebrow">Get in touch</p><h2>A better starting point for property support.</h2><p>ProInspect Property Services Pty Ltd<br/>ABN 52 703 550 609 · ACN 703 550 609</p><a className="pi-inline-link" href="mailto:info@proinspect.systems">info@proinspect.systems <span aria-hidden="true">↗</span></a><p className="small">Scheduled services across approved Perth and Peel suburb/postcode combinations. Other WA locations by request. Scope, access and appointment availability are confirmed before work proceeds.</p></section>
    <section className="panel mkt-contact-support-panel"><h2>What happens next?</h2><ol className="pi-contact-next"><li>We review your property and requirements.</li><li>We clarify suitability, location and scope.</li><li>You receive the appropriate next step before any work is confirmed.</li></ol></section>
    <section className="panel mkt-contact-support-panel"><h2>Already a client or tenant?</h2><p>Use your authorised workspace for existing property requests and records. Tenancy decisions and urgent repairs should go to your responsible landlord or property manager.</p><p>Existing workspace access is provided separately.</p><p><Link to="/tenants">Find tenant information</Link></p></section>
   </aside>
  </div></section>
 </>;
}
