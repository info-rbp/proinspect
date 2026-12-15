import { Link } from 'react-router';
import { BrandImage, type BrandImageKey } from '../components/brand-image';
import { EditorialHero } from '../components/editorial';
import { seo } from '../lib/seo';
import { WebsitePlanCards } from '../components/website-plans';

export const meta = () => seo(
  'Property Solutions. Built Around You. — Western Australia',
  'Explore ProInspect Residential, Co-Living, RoomShare, maintenance, leasing and fixed monthly subscriptions in Western Australia.',
  '/'
);

type HomeBanner={id:string;title:string;copy:string;image:BrandImageKey;href:string;action:string;label:string};
const serviceBanners:HomeBanner[]=[
 {id:'home-residential',label:'Residential',title:'Your property. Our support.',copy:'Professional inspections, leasing, tenancy administration and outsourced residential property services for landlords and property management firms.',image:'residential',href:'/residential',action:'Explore Residential'},
 {id:'home-co-living',label:'Co-Living',title:'Unlock your property’s potential.',copy:'Prepare suitable investment properties for professionally managed shared accommodation, with individual resident and household support.',image:'co-living',href:'/co-living',action:'Explore Co-Living'},
 {id:'home-roomshare',label:'RoomShare',title:'Make more of your home.',copy:'Generate additional household income from spare bedrooms. We assist with finding suitable residents, accommodation agreements and ongoing administration while you retain household control.',image:'residential',href:'/roomshare',action:'Explore RoomShare'},
 {id:'home-maintenance',label:'Maintenance',title:'Taking care of your property.',copy:'Practical maintenance solutions, approved contractor coordination, repairs and property improvements.',image:'maintenance',href:'/maintenance',action:'Explore Maintenance'},
 {id:'home-leasing',label:'Leasing',title:'Find your next home.',copy:'Explore published residential properties and information about shared accommodation. Browse advertised inspections and application pathways.',image:'leasing',href:'/leasing',action:"See What's Available"},
];
function HomeServiceBanner({item,index}:{item:HomeBanner;index:number}){return <section id={item.id} className={'mkt-section pi-editorial-section pi-website-banner'+(index%2?' pi-neutral':'')} aria-labelledby={item.id+'-heading'}><div className={'site-container pi-residential-feature'+(index%2?' pi-residential-feature-reverse':'')}><div className="pi-residential-feature-image"><BrandImage name={item.image}/></div><div className="pi-residential-feature-content"><p className="eyebrow">{item.label}</p><h2 id={item.id+'-heading'}>{item.title}</h2><p>{item.copy}</p><Link className="button secondary" to={item.href}>{item.action} <span aria-hidden="true">→</span></Link></div></div></section>;}
const ownerPaths=[
 {title:'I have a residential rental',copy:'Inspections, leasing and ongoing property support.',label:'Residential',to:'/residential'},
 {title:'I want to rent rooms in an investment property',copy:'Property and individual resident management.',label:'Co-Living',to:'/co-living'},
 {title:'I live in the home I want to share',copy:'Resident placement while you manage your household.',label:'RoomShare',to:'/roomshare'},
] as const;
function HomePathways(){return <nav className="pi-property-pathways" aria-label="Choose property support"><h3>What would you like to do?</h3><div className="pi-property-pathway-grid">{ownerPaths.map(item=><Link key={item.to} to={item.to} className="pi-property-pathway"><strong>{item.title}</strong><span>{item.copy}</span><span className="pi-pathway-label">{item.label}</span></Link>)}</div></nav>;}
function CustomerCommitment() {
  return <section className="mkt-section pi-editorial-section" id="customer-commitment" aria-labelledby="customer-commitment-heading">
    <div className="site-container">
      <div className="pi-section-heading pi-home-stacked-heading">
        <p className="eyebrow">Our Commitment to You</p><h2 id="customer-commitment-heading">Property support that puts you first.</h2>
        <p>Every property is different, and so are the people behind it. We believe in building lasting working relationships through understanding, flexibility and responsive service.</p>
      </div>
      <div className="pi-home-principles">
        <article><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M27 15c0 6-5 10-11 10H8l-5 4v-9a10 10 0 0 1-1-5C2 9 8 4 15 4s12 5 12 11z"/><path d="M9 14h13M9 18h9"/></svg>
          <h3>We listen first.</h3><p>We take the time to understand your property, priorities and expectations before working with you to identify the right solution.</p></article>
        <article><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 8h24M4 16h24M4 24h24"/><circle cx="11" cy="8" r="3" fill="white"/><circle cx="22" cy="16" r="3" fill="white"/><circle cx="14" cy="24" r="3" fill="white"/></svg>
          <h3>We adapt to your needs.</h3><p>Our approach is flexible. We work with you to shape property services that fit your circumstances and evolve as your requirements change.</p></article>
        <article><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="5" width="24" height="18" rx="4"/><path d="m9 13 5 5 9-9M12 23v5h8v-5"/></svg>
          <h3>We stay connected.</h3><p>Clear communication, responsive support and a collaborative approach help keep you informed and involved along the way.</p></article>
      </div>
    </div>
  </section>;
}
export default function Home() {
  return <div className="pi-public-home pi-home-rebuild">
    <EditorialHero home eyebrow="ProInspect Property Services"
      title={'Property Solutions.\nBuilt Around You.'}
      intro="Residential property services, Co-Living, RoomShare, maintenance and leasing support, backed by practical expertise and connected property records."
      image="residential" primary={{ label: 'Explore Our Services', to: '#home-residential' }}
      secondary={{ label: 'Contact Us', to: '/contact' }}/>
    <section id="home-introduction" className="mkt-section pi-editorial-section"><div className="site-container"><div className="pi-introduction"><div><p className="eyebrow">About ProInspect</p><h2>A better approach to property services.</h2></div><div><p>ProInspect brings together practical property services, accommodation solutions and connected technology for landlords, property investors, homeowners and property management firms. Choose individual services or ongoing support tailored to your property.</p><Link className="pi-inline-link" to="/about">Discover the ProInspect approach</Link></div></div><HomePathways/></div></section>
    {serviceBanners.map((item,index)=><HomeServiceBanner key={item.id} item={item} index={index}/>)}
    <section id="home-subscriptions" className="mkt-section pi-editorial-section pi-neutral"><div className="site-container"><p className="eyebrow">ProInspect Subscriptions</p><h2>Comprehensive support. Predictable pricing.</h2><p>Explore fixed monthly property and accommodation subscriptions. Compare the scope and responsibilities before you decide.</p><WebsitePlanCards/><Link className="button" to="/subscriptions">Explore Our Subscriptions</Link></div></section>
    <section id="proinspect-approach" className="mkt-section pi-editorial-section pi-deep"><div className="site-container pi-residential-feature"><div className="pi-residential-feature-image"><BrandImage name="innovation"/></div><div className="pi-residential-feature-content"><p className="eyebrow">Innovation with purpose</p><h2>Innovative property solutions. Connected by design.</h2><p>Flexible services, clear prices, practical expertise and connected property records support the people behind each property.</p><Link className="pi-inline-link" to="/about">Discover the ProInspect approach</Link></div></div></section>
    <CustomerCommitment/>
 <section className="mkt-final-cta"><div className="site-container mkt-cta-inner">
  <div><p className="eyebrow">Ready for the next step?</p><h2>Let’s make property work easier.</h2>
   <p>Tell us about your property and the support you need. We will discuss your requirements and confirm the appropriate next step.</p></div>
  <div className="actions"><Link className="button mkt-button-light" to="/contact">Contact Us <span aria-hidden="true">→</span></Link></div>
 </div></section>

  </div>;
}
