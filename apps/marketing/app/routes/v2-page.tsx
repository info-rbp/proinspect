import { isModularPublicPath } from '../../../../packages/marketing/modular-release';
import { ModularEditorialPage } from '../components/modular-pages';
import { Link, useLoaderData, type LoaderFunctionArgs, type MetaFunction } from 'react-router';
import { runtimeContext } from '../../../../packages/database/context';
import { v2ByPath, v2LaunchByPath, v2LaunchByRef, v2LaunchChildren, isLaunchPage, type V2Page } from '../../../../packages/marketing/public-sitemap-v2';
import { editorialFor, V2_RESOURCE_LINKS } from '../../../../packages/marketing/v2-editorial';
import { EditorialHero } from '../components/editorial';
import { ServiceSection, ServiceTiles, ServiceProcess, ServiceCta, ServiceFeature } from '../components/service-page';
import { MarketingFaq } from '../components/page-patterns';
import type { BrandImageKey } from '../components/brand-image';
import { seo } from '../lib/seo';

const images:Record<string,BrandImageKey> = {'2':'residential','3':'commercial','4':'co-living','5':'maintenance','6':'construction','7':'modular','8':'leasing','9':'leasing','10':'subscription-care','11':'innovation'};
function imageFor(p:V2Page):BrandImageKey {
 if(p.ref.startsWith('4.6.2')||p.ref==='4.4.2'||p.ref==='4.5.2'||p.ref==='10.4.2'||p.ref==='10.6.4')return 'co-working';
 if(p.ref.startsWith('2.3')||p.ref.startsWith('2.4'))return 'leasing';
 if(p.ref.startsWith('2.5')||p.ref.startsWith('3.5'))return 'maintenance';
 return images[p.ref.split('.')[0]]??'residential';
}
function tile(p:V2Page,photo=false){
 return {title:p.title,copy:editorialFor(p)?.lead??('Explore '+p.title+' and the relevant existing information.'),href:p.href,action:'Explore '+p.title,...(photo?{image:imageFor(p)}:{})};
}
export function loader({request,context}:LoaderFunctionArgs) {
 const path=new URL(request.url).pathname.replace(/\.data$/,'').replace(/\/$/,'');
 const env=context.get(runtimeContext).env as Record<string,unknown>;
 // Preserve the historical modular editorial review only in the unified local/staging platform.
 // The independent marketing Worker has no DB binding and keeps the archived route gate.
 const archivedModular=Boolean(env.DB)&&env.APP_ENV!=='production'&&isModularPublicPath(path);
 const page=archivedModular?v2ByPath(path):v2LaunchByPath(path);
 if(!page||(!archivedModular&&!isLaunchPage(page))||page.mode!=='review'||!editorialFor(page))throw new Response('Not found',{status:404});
 if(env.APP_ENV==='production')throw new Response('Not available',{status:404,headers:{'X-Robots-Tag':'noindex, nofollow'}});
 return page;
}
export const meta:MetaFunction<typeof loader>=({loaderData:p})=>p?seo(p.title,editorialFor(p)?.lead??p.title,p.path,{noindex:true}):[];
export default function V2PageRoute(){
 const p=useLoaderData<typeof loader>(), d=editorialFor(p)!;
 if(isModularPublicPath(p.path))return <ModularEditorialPage page={p} d={d}/>;
 const root=p.ref.split('.')[0], parent=p.parent?v2LaunchByRef(p.parent):undefined, primary=v2LaunchByRef(root), image=imageFor(p);
 const children=v2LaunchChildren(p.ref).filter(c=>c.ref!=='2.11.1');
 const refs=V2_RESOURCE_LINKS[p.ref]??[];
 const related=[...new Map([...refs.map(v2LaunchByRef),...(parent?v2LaunchChildren(parent.ref):[])].filter((x):x is V2Page=>Boolean(x)&&isLaunchPage(x!)&&x!.ref!=='2.11.1'&&x!.ref!==p.ref&&!children.some(c=>c.ref===x!.ref)).map(x=>[x.href,x] as const)).values()].slice(0,6);
 const enquiry='/contact?topic='+encodeURIComponent(p.ref==='4.9'?'co-living-discovery-call':p.title);
 const crumbs=p.ref.split('.').slice(0,-1).map((_,i)=>v2LaunchByRef(p.ref.split('.').slice(0,i+1).join('.'))!).filter(Boolean).filter((x,i,arr)=>i===0||x.href!==arr[i-1].href).map(x=>({label:x.title,to:x.href}));
 const steps=d.activities.map((copy,i)=>({title:['Prepare','Review','Confirm'][i]??'Follow up',copy}));
 const checklist=<ul className="mkt-check-list">{d.activities.map(item=><li key={item}>{item}</li>)}</ul>;
 const faq:[string,string][]=d.questions??[['What should I have ready?',d.prepare],['What is the intended outcome?',d.outcome],['What are the limitations?',d.boundary]];
 const links=related.length>0?<ServiceTiles items={related.map(x=>tile(x))}/>:<p><Link to={parent?.href??'/information'}>Explore {parent?.title??'ProInspect information'}</Link> or <Link to="/help-centre">visit the Help Centre</Link>.</p>;
 const close=<ServiceCta title="Let’s discuss the next step." copy={d.boundary} label="Contact Us" href={enquiry}/>;
 const heading=p.type==='PT06-C'?'Purpose of this document':p.type==='PT07-A'?'Before you begin':p.type==='PT05-C'?'Explore the design requirements':'What to consider';
 const legal=p.type==='PT06-C';
 return <article data-page-type={p.type} data-sitemap-ref={p.ref} data-public-review="true" className={p.type==='PT05-A'?'pi-service-detail':undefined}>
  {legal?<header className="mkt-section pi-editorial-section pi-neutral"><div className="site-container prose"><nav className="pi-breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link>{crumbs.map(c=><span key={c.to} className="pi-breadcrumb-part"><span aria-hidden="true">/</span><Link to={c.to}>{c.label}</Link></span>)}<span aria-current="page">{p.title}</span></nav><p className="eyebrow">Tenancy document guidance</p><h1>{p.title}</h1><p>{d.lead}</p></div></header>:<EditorialHero eyebrow={primary?.title??'ProInspect'} title={p.title} intro={d.lead} image={image} breadcrumbs={[...crumbs,{label:p.title}]} primary={{label:'Contact Us',to:enquiry}} secondary={children.length?{label:'Explore this section',to:'#v2-children'}:undefined} band={p.type==='PT05-A'?'service-hero':undefined}/>}
  <div className="site-container"><p className="notice" role="note">Editorial preview — subject to publication acceptance. Images are illustrative, not photographs of a listed property or named modular model.</p></div>
  {children.length>0&&<ServiceSection id="v2-children" eyebrow={p.title} title="Explore this section" neutral><ServiceTiles items={children.map(x=>tile(x,p.type==='PT04-A'||p.type==='PT04-B'||p.ref==='7.2'))}/></ServiceSection>}
  {p.type==='PT05-A'?<>
   <ServiceSection band="purpose-and-scope" eyebrow="Purpose and scope" title={'How '+p.title.toLowerCase()+' can help'} neutral>
    <div className="pi-introduction"><div><h3>Proposed scope</h3>{checklist}</div><aside className="mkt-at-glance"><h3>Before you enquire</h3><p>{d.prepare}</p><h3>Scope boundaries</h3><p>{d.boundary}</p></aside></div>
   </ServiceSection>
   <ServiceFeature band="documented-outcome" tone="deep" eyebrow="The documented outcome" title="A clear record of the agreed work" media={<div className="pi-pcr-preview mkt-service-record-preview"><p className="eyebrow">Illustrative outcome · not an issued record</p><h3>{p.title}</h3><p>{d.outcome}</p><ul className="mkt-check-list">{d.activities.map(a=><li key={a}>{a}</li>)}</ul></div>}><p>{d.outcome}</p><p>Actual records and deliverables are agreed for the authorised instruction.</p></ServiceFeature>
   <ServiceSection band="delivery-and-preparation" eyebrow="Delivery and preparation" title="From discussion to an agreed scope"><ServiceProcess steps={steps}/><p>{d.prepare}</p></ServiceSection>
   <ServiceSection band="guidance-and-related-services" eyebrow="Guidance and related services" title="What to know before arranging this service" neutral><MarketingFaq questions={faq}/><h3>Related information</h3>{links}</ServiceSection>
   <ServiceCta band="booking-and-conversion" title="Discuss your property requirements." copy={d.boundary} label="Contact Us" href={enquiry}/>
  </>:p.type==='PT05-B'?<>
   <ServiceSection eyebrow="Proposed scope" title="Inclusions, responsibilities and fees" neutral>{checklist}<p>{d.boundary}</p><p><Link to="/subscription-terms">Review subscription terms and approval status</Link>.</p></ServiceSection>
   <ServiceFeature image={image} eyebrow="The intended arrangement" title="A defined scope for your property" tone="white"><p>{d.outcome}</p><p>{d.prepare}</p></ServiceFeature>
   <ServiceSection eyebrow="Onboarding" title="Establish an agreed arrangement"><ServiceProcess steps={steps}/><p>No paid arrangement begins until the relevant approved terms are accepted.</p></ServiceSection>
   <ServiceSection eyebrow="Guidance" title="Compare your options" neutral><MarketingFaq questions={faq}/>{links}</ServiceSection>{close}
  </>:p.type==='PT05-C'?<>
   <ServiceSection eyebrow="Design information" title={'Discover '+p.title} neutral>{checklist}<p>{d.outcome}</p><p>{d.boundary}</p></ServiceSection>
   <ServiceSection eyebrow="Preparing your project" title="What to bring to your design discussion"><p>{d.prepare}</p><p>Verified design drawings, specifications and supplier-approved images are required before this model can be advertised as a defined product.</p><Link className="button secondary" to="/modular/modular-designs">Compare modular designs</Link></ServiceSection>
   <ServiceSection eyebrow="Related guidance" title="Plan your next step" neutral>{links}</ServiceSection>{close}
  </>:p.type==='PT06-B'?<>
   <ServiceSection eyebrow="Process guidance" title="Prepare, review and confirm" neutral><ServiceProcess steps={steps}/></ServiceSection>
   <ServiceFeature image={image} tone="white" eyebrow="What you need" title="Be ready for the next step"><p>{d.prepare}</p><h3>Intended outcome</h3><p>{d.outcome}</p><p>{d.boundary}</p></ServiceFeature>
   <ServiceSection eyebrow="Related guidance" title="Explore the relevant information" neutral>{links}</ServiceSection>{close}
  </>:legal?<>
   <section className="mkt-section"><div className="site-container prose"><h2>{heading}</h2><p>{d.outcome}</p><h2>Information to review</h2>{checklist}<h2>Preparation</h2><p>{d.prepare}</p><h2>Document status and limitations</h2><p>{d.boundary}</p><p>The current prescribed source, effective version and applicable requirements must be verified before use. No downloadable or executable statutory form is provided in this preview.</p><p><a href="https://www.consumerprotection.wa.gov.au/rental-forms-and-notices">Current WA Consumer Protection rental forms and notices</a> — official source for the prescribed and other published documents.</p><p><Link to="/residential/forms-and-notices">Browse forms and notices</Link>.</p></div></section>{close}
  </>:p.type==='PT07-A'?<>
   <ServiceSection eyebrow="Next steps" title={heading} neutral><ServiceProcess steps={steps}/><p>{d.prepare}</p><p>{d.outcome}</p><p>{d.boundary}</p>{p.ref.startsWith('9.')&&<Link className="button secondary" to="/leasing">Browse advertised properties</Link>}</ServiceSection>
   <ServiceSection eyebrow="Related assistance" title="Find the right pathway">{links}</ServiceSection>{close}
  </>:<>
   <ServiceSection eyebrow="Understanding your options" title={heading} neutral>{checklist}<div className="pi-introduction"><div><h3>Intended outcome</h3><p>{d.outcome}</p></div><aside className="mkt-at-glance"><h3>What to prepare</h3><p>{d.prepare}</p></aside></div><p>{d.boundary}</p></ServiceSection>
   <ServiceSection eyebrow={p.type==='PT03-C'?'Help and resources':'Related information'} title="Explore the relevant guidance">{links}{p.type==='PT03-C'&&<MarketingFaq questions={faq}/>}</ServiceSection>{close}
  </>}
 </article>;
}
