import {Link,useLoaderData,type LoaderFunctionArgs,type MetaFunction} from 'react-router';
import {RESIDENTIAL_CATEGORIES,residentialCategory} from '../../../../packages/marketing/residential-categories';
import {EditorialHero} from '../components/editorial';
import {BrandImage} from '../components/brand-image';
import {seo} from '../lib/seo';
import {ServiceSection,ServiceTiles,ServiceProcess,ServiceCta} from '../components/service-page';
export function loader({params}:LoaderFunctionArgs){const category=residentialCategory(params.category||'');if(!category)throw new Response('Not found',{status:404});return category;}
export const meta:MetaFunction<typeof loader>=({loaderData:d})=>d?seo(d.title+' — Residential Services | ProInspect',d.intro,'/residential/services/'+d.slug):[];
export default function ResidentialServiceCategory(){
 const c=useLoaderData<typeof loader>();
 return <><EditorialHero eyebrow="Residential Services" title={c.title} intro={c.intro} image={c.image}
  breadcrumbs={[{label:'Residential',to:'/residential'},{label:'Residential services',to:'/residential/services'},{label:c.title}]}
  primary={{label:'Explore services',to:'#residential-options'}}
  secondary={{label:'All Residential Services',to:'/residential/services'}}/>
 <ServiceSection id="residential-options" eyebrow={c.title} title="The right support for the work at hand." intro="Each service is subject to approved instructions, suitability, price and availability. A service enquiry does not create an automatic booking.">
   <div className="pi-category-features">{c.features.filter(f=>f.featured).map((f,i)=><article className={'pi-residential-feature'+(i%2?' pi-residential-feature-reverse':'')} key={f.title}>
     <div className="pi-residential-feature-image"><BrandImage name={c.image}/></div>
     <div className="pi-residential-feature-content"><p className="eyebrow">Featured support</p><h3>{f.title}</h3><p>{f.description}</p>
       <Link className="button" to={f.href}>{f.href.startsWith('/services/')?'View service details':'Explore this support'} <span aria-hidden="true">→</span></Link></div>
   </article>)}</div>
 </ServiceSection>
 {c.features.some(f=>!f.featured)&&<ServiceSection eyebrow="Additional options" title="More ways we can help." neutral><ServiceTiles items={c.features.filter(f=>!f.featured).map(f=>({title:f.title,copy:f.description,href:f.href,action:'Find out more'}))}/></ServiceSection>}
 <ServiceSection eyebrow="How it works" title="From the right service to a confirmed instruction.">
   <ServiceProcess steps={[{title:'Choose',copy:'Review the intended service and property requirement.'},{title:'Agree',copy:'Confirm authority, scope, lawful access, fees and timing.'},{title:'Proceed',copy:'Use the authorised booking or enquiry pathway appropriate to the service.'}]}/>
 </ServiceSection>
 <section className="mkt-section pi-editorial-section pi-neutral"><div className="site-container pi-introduction">
   <div><p className="eyebrow">Know what happens next</p><h2>Your property. Your instructions.</h2></div>
   <div><p>We agree scope, lawful access, expected outputs and any separately chargeable trade work before proceeding. Tenancy, bond and leasing decisions stay with the responsible landlord, agency or statutory process.</p>
     <Link className="pi-inline-link" to="/help-centre">View our Help Centre <span aria-hidden="true">↗</span></Link></div>
 </div></section>
 <section className="mkt-section pi-editorial-section"><div className="site-container"><div className="pi-section-heading"><p className="eyebrow">Keep exploring</p><h2>Other Residential Services</h2></div>
   <nav className="pi-residential-related" aria-label="Other Residential Services">{RESIDENTIAL_CATEGORIES.filter(x=>x.slug!==c.slug).map(x=><Link key={x.slug} to={'/residential/services/'+x.slug}>{x.title}<span aria-hidden="true">↗</span></Link>)}</nav>
 </div></section>
 <ServiceCta title={"Discuss your "+c.title.toLowerCase()+" requirements."} copy="Choose an eligible individual service or discuss a tailored scope. Availability and charges are confirmed before work proceeds." label="Discuss your requirements" href="/contact" secondary={{label:"All Residential services",href:"/residential/services"}}/>
 </>;
}
