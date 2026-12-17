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
export const meta=()=>seo('Contact ProInspect — Property Inspections & Support in WA','Talk to ProInspect about Residential property inspections, maintenance attendance and portfolio support in Western Australia.','/contact');
export function loader({request,context}:LoaderFunctionArgs) {
 const env=context.get(runtimeContext).env as Record<string,string>;
 const url=new URL(request.url),requested=url.searchParams.get('service')??'';
 const requestedTopic=url.searchParams.get('topic')??'';
 const topics:Record<string,string>={
  'open-homes':'I would like to discuss scheduled Open Home support for my Residential property.',
  'private-viewings':'I would like to discuss a private property viewing and availability.',
  'tenancy-agreements':'I would like to discuss authorised Residential tenancy agreement documentation support.',
  'incidents':'I would like to discuss incident documentation or specialist follow-up at a rental property.',
  'access':'I would like to discuss authorised access, keys and property attendance.',
  'vacate':'I would like to discuss vacate support and outgoing property inspection arrangements.',
  'bond':'I would like to discuss bond-related records and administrative support.',
  'bond-disputes':'I would like to discuss the factual records needed for a bond-related enquiry.',
  'co-living':'I own or represent a residential property and would like to discuss a Co-Living suitability assessment, potential furnishing and the proposed operating arrangement.'
 };
 const service=SERVICES.find(s=>s.id===requested);
 const initialMessage=topics[requestedTopic]??(service?`I would like to enquire about ${service.name}.`:(requestedTopic?'I would like to discuss '+requestedTopic.slice(0,150)+'.':''));
 // Preserve contextual deep links without displaying or submitting a service selector.
 const topicDefault=({ 'co-living':'co-spaces','maintenance':'maintenance','construction':'construction','commercial':'commercial','leasing':'leasing','modular':'construction','subscription':'subscription','subscriptions':'subscription' } as Record<string,string>)[requestedTopic]??(service?'residential':'');
 return data({requestKey:crypto.randomUUID(),initialMessage,topicDefault,
 siteKey:env.MARKETING_TURNSTILE_SITE_KEY,ready:Boolean(env.ENQUIRY_GATEWAY_SECRET&&(env.APP_ENV==='local'||env.MARKETING_TURNSTILE_SITE_KEY)),local:env.APP_ENV==='local'},
 {headers:{'Cache-Control':'no-store'}});
}
/** Shared submission path for both the original marketing build and the unified Worker. */
export async function submitContact({request,context}:ActionFunctionArgs,
  deliver: typeof fetch = fetch) {
 const env=context.get(runtimeContext).env as Record<string,string>;
 const fail=(message:string,status=422,fields:Record<string,string[]|undefined>={})=>data({error:message,fields,attempt:crypto.randomUUID()},{status,headers:{'Cache-Control':'no-store'}});
 const url=new URL(request.url),local=env.APP_ENV==='local'&&['localhost','127.0.0.1','[::1]'].includes(url.hostname);
 if(request.headers.get('Origin')!==(local?url.origin:env.APP_ORIGIN))return fail('Reload the contact page before submitting.',403);
 if(!env.ENQUIRY_GATEWAY_SECRET||env.ENQUIRY_GATEWAY_SECRET.length<32)return fail('The enquiry service is not configured yet.',503);
 if(Number(request.headers.get('Content-Length')??0)>20000)return fail('Your enquiry is too large.',413);
 const raw=await request.text();if(new TextEncoder().encode(raw).byteLength>20000)return fail('Your enquiry is too large.',413);
 const form=new URLSearchParams(raw);
 if(form.get('website'))return fail('Please submit the form directly.',422);
 const category=form.get('category')||undefined;
 const kind=category==='other'?'other':'portfolio';
 // The public contact form collects an enquiry category, not a service catalogue item.
 const parsed=enquirySchema.safeParse({...Object.fromEntries(form),kind,category,serviceId:undefined,consent:form.get('consent')==='yes'});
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
  <EditorialHero band="contact-hero" title="Let’s Talk About Your Property." intro="Need an inspection, maintenance support or help with a Residential property? Tell us what you need and we will confirm the appropriate next steps." image="maintenance" />
  <section className="section mkt-section mkt-contact-section"><div className="site-container contact-grid mkt-contact-grid">
   <article className="panel mkt-contact-form-panel">
    {result?.reference?<div role="status" className="stack"><h2>Your enquiry has been received.</h2><p>Reference <strong>{result.reference}</strong></p><p>ProInspect will review your requirements and contact you using the details supplied. This is not a confirmed booking or an account registration.</p></div>:<>
    <p className="eyebrow">LETS Start a conversation</p>
    <h2>Complete the form below</h2>
    <p className="small">Fill in the form below with everything you need and we'll get in contact with you within 2 business days.</p>
    {!settings.ready&&<p role="status">The enquiry service is not configured in this environment. Use synthetic information for repository testing.</p>}
    <Form method="post" reloadDocument className="form" aria-label="Property enquiry">
      <input type="hidden" name="requestKey" value={requestKey}/>
      <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
      <Field label="Your name" name="name"><input name="name" required minLength={2} maxLength={100} autoComplete="name" {...field('name')}/></Field>{error('name')}
      <Field label="Email address" name="email"><input name="email" required type="email" maxLength={254} autoComplete="email" {...field('email')}/></Field>{error('email')}
      <div className="grid-2"><Field label="Phone (optional)" name="phone"><input name="phone" maxLength={40} type="tel" autoComplete="tel"/></Field><Field label="Organisation (optional)" name="organisation"><input name="organisation" maxLength={180} autoComplete="organization"/></Field></div>
      <Field label="What would you like to discuss?" name="category"><select name="category" required defaultValue={settings.topicDefault}><option value="" disabled>Select a topic</option><option value="residential">Residential Property Services</option><option value="commercial">Commercial Property Services</option><option value="co-spaces">Co-Spaces</option><option value="maintenance">Maintenance</option><option value="construction">Construction</option><option value="leasing">Leasing</option><option value="subscription">Subscriptions</option><option value="other">Other</option></select></Field>{error('category')}
      <Field label="How can ProInspect help?" name="message"><textarea name="message" required minLength={15} maxLength={4000} rows={6} defaultValue={settings.initialMessage} {...field('message')}/></Field>{error('message')}
      <label className="check mkt-contact-consent">
        <input type="checkbox" name="consent" value="yes" required {...field('consent')}/>
        I agree to ProInspect using these details to respond to this enquiry. This does not subscribe me to marketing.
      </label>{error('consent')}
      <Turnstile key={result?.attempt||'initial'} siteKey={settings.siteKey} action="enquiry"/>
      {result?.error&&<div className="notice warning" role="alert">{result.error}</div>}
      <button className="button" disabled={pending||!settings.ready}>{pending?'Sending enquiry...':'Submit Form'}</button>
    </Form></>}
   </article>
   <aside className="stack mkt-contact-sidebar">
    <section className="panel mkt-contact-support-panel pi-contact-direct"><p className="eyebrow">Get in touch</p><h2>A better starting point for property support.</h2><p>ProInspect Property Services Pty Ltd<br/>ABN 52 703 550 609 · ACN 703 550 609</p><a className="pi-inline-link" href="mailto:info@proinspect.systems">info@proinspect.systems <span aria-hidden="true">↗</span></a><p className="small">We will get back to you in two business days. Remember to check your emails for replies.</p></section>
    <section className="panel mkt-contact-support-panel"><h2>Already a client or tenant?</h2><p>Reach out to your account manager or submit a request through our portal.</p></section>
   </aside>
  </div></section>
 </>;
}
