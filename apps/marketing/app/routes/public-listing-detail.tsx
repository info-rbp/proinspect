import { Link,useLoaderData,type LoaderFunctionArgs,type MetaFunction } from 'react-router';
import { runtimeContext } from '../../../../packages/database/context';
import { fetchPublicMarketingListings,platformOrigin } from '../lib/public-listing-gateway.server';
import { displayPrice,propertyUrl,safeApplicationUrl } from '../../../../packages/marketing/leasing';
import { leasingResultsUrl,listingFacts,leasingDate,listingInspectionLabel,listingApplicationLabel } from '../../../../packages/marketing/leasing-presentation';
import { ListingPhotoMedia,PhotoPlaceholder } from '../components/leasing-gallery';
import { ServiceSection,ServiceCta } from '../components/service-page';
import { seo } from '../lib/seo';
export async function loader({request,params,context}:LoaderFunctionArgs){
 const env=context.get(runtimeContext).env as Record<string,string>,url=new URL(request.url);
 if(params.kind!=='residential'||!params.slug||!/^[a-z0-9-]+$/.test(params.slug))throw new Response('Property not found',{status:404});
 let listings:Awaited<ReturnType<typeof fetchPublicMarketingListings>>;
 try{listings=await fetchPublicMarketingListings(env.PLATFORM_ORIGIN,request.url);}catch{throw new Response('Public listing feed is temporarily unavailable',{status:503});}
 const listing=listings.find(p=>p.slug===params.slug);
 if(!listing)throw new Response('Property not found',{status:404});
 const origin=platformOrigin(env.PLATFORM_ORIGIN,request.url);
 const portal=origin?new URL(propertyUrl(listing.kind,listing.slug),origin).href:null;
 return {listing,portal,back:leasingResultsUrl(url.searchParams.get('type'),url.searchParams.get('q'))};
}
export const meta:MetaFunction<typeof loader>=({loaderData:d})=>d?seo(d.listing.title,d.listing.description?.slice(0,160)??d.listing.display_address,propertyUrl(d.listing.kind,d.listing.slug),{noindex:true}):[];
export default function PublicListingDetail(){
 const {listing:p,portal,back}=useLoaderData<typeof loader>();
 const available=leasingDate(p.available_from),facts=listingFacts(p),photo='/api/public/leasing/photos/'+encodeURIComponent(p.id)+'/cover';
 return <article className="pi-listing-detail" data-page-type="PT07-B">
 <header className="mkt-section pi-editorial-section pi-neutral"><div className="site-container">
 <nav className="pi-breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true"> / </span><Link to={back}>Advertised properties</Link><span aria-hidden="true"> / </span><span aria-current="page">{p.title}</span></nav>
 <div className="pi-introduction"><div><p className="eyebrow">Residential · {p.suburb}</p><h1>{p.title}</h1><p>{p.display_address}</p><p className="leasing-price">{displayPrice(p.price_cents,p.price_period)}</p>{available&&<p><strong>Available from:</strong> {available}</p>}<ul className="pi-leasing-card-facts">{facts.map(f=><li key={f.label}>{f.value} {f.label}</li>)}</ul></div>
 <div className="leasing-image">{p.photo_count>0?<ListingPhotoMedia src={photo} alt={'Photograph of '+p.title}/>:<PhotoPlaceholder text="Property photos not yet available"/>}</div></div>
 </div></header>
 <ServiceSection eyebrow="About the property" title="Property information"><p>{p.description||'Further property information is available through the responsible leasing representative.'}</p></ServiceSection>
 <ServiceSection eyebrow="Inspections and applications" title="Explore the actual available options" neutral><p>{listingInspectionLabel(p.inspection_count,p.available_inspection_count,p.next_inspection_at)}</p><p>{listingApplicationLabel(p.application_mode,Boolean(safeApplicationUrl(p.application_url)),null)}</p><p>Inspection registration, additional photographs and the approved application process remain on the operational platform. A viewing or application does not establish tenancy approval.</p>{portal&&<a className="button" href={portal}>View inspection and application options</a>}<p><Link to={back}>Return to advertised properties</Link></p></ServiceSection>
 <ServiceCta title="Have a question about this property?" copy="For general enquiries, tell us which property you are interested in. Use the approved application pathway for confidential documents." label="Contact Us" href={'/contact?topic='+encodeURIComponent(p.title)}/>
 </article>;
}
