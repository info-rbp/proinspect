import {Link} from 'react-router';
import {EditorialHero} from '../components/editorial';
import {BrandImage} from '../components/brand-image';
import {IllustrativeReport} from '../components/marketing-ui';
import {seo} from '../lib/seo';
import landlordImage from '../components/images/residential-small.webp';
import agencyImage from '../components/images/co-working-small.jpg';
import coLivingImage from '../components/images/co-living-small.webp';
import '../../../platform/app/routes/prelaunch.css';

export const meta=()=>seo('About ProInspect — Residential Property Services in WA',
 'Learn how ProInspect supports private landlords, property management agencies and Co-Living owners with inspections, maintenance and connected property records.','/about',
 {breadcrumbs:[{name:'About Us',path:'/about'}]});
const audiences=[
 {name:'Property Investors',description:'Support for landlords who manage their own rentals: condition reports, routine inspections, maintenance attendance and practical help across the tenancy.',image:landlordImage},
 {name:'Property Managers',description:'Extra property-inspection and on-site capacity for authorised agency teams, with reports and follow-up linked to the relevant instruction.',image:agencyImage},
 {name:'Accommodation Providers',description:'Room and shared-space inspections, resident turnovers and agreed property care for accommodation managed room by room.',image:coLivingImage},
];
export default function About(){return <>
 <div className="pi-about-hero"><EditorialHero eyebrow="ABOUT PROINSPECT PROPERTY SERVICES" breadcrumbs={[]} title="Property Support. Designed Around You."
  intro="ProInspect brings together the services needed to keep rental properties moving, with innovative inspection, leasing and maintenance solutions designed to save owners time and help maximise rental income."
  image="residential" primary={{label:'Get Connected Today',to:'/contact'}}/></div>
 <section className="mkt-section pi-editorial-section"><div className="site-container pi-introduction pi-about-purpose">
  <div className="pi-about-purpose-image"><BrandImage name="maintenance"/></div>
  <div><p className="eyebrow">Our Purpose</p><h2>Less time chasing tasks. More clarity over your property.</h2>
   <p>Owning a rental property involves much more than inspections. Finding the right tenant, organising routine visits, responding to maintenance and keeping records up to date all demand time and attention.</p>
   <p>ProInspect provides practical inspections, leasing assistance and property support so private landlords and property managers can spend less time coordinating individual tasks and more time on what matters to them.</p>
   <p>We work on the instructions of the responsible owner or authorised property manager. Property-management, leasing and statutory decisions remain with the appropriately authorised person.</p>
  </div>
 </div></section>
 <section id="who-we-help" className="pl-site lg:grid lg:min-h-[720px] lg:content-center" aria-labelledby="about-audiences-heading">
  <div className="pl-wrap pl-section">
   <p className="pl-eyebrow">Who We Help</p>
   <h2 id="about-audiences-heading">Support for the people behind the property.</h2>
   {/* The visual editor can add attributes to this paragraph before hydration. */}
   <p className="pl-intro" style={{ position: 'static', padding: 0 }} suppressHydrationWarning>We work with private landlords, professional residential agencies and shared-accommodation operators. We also provide the right information pathways for tenants and prospective renters.</p>
   <div className="pl-grid pl-three">
    {audiences.map((person) => (
     <article key={person.name} className="pl-tile">
      <div className="pl-tile-photo relative grid aspect-[1.75] place-items-center bg-[var(--pl-sage)]">
       <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
       </svg>
       <img
        src={person.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0"
        onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }}
       />
      </div>
      <div className="pl-tile-copy">
       <h3>{person.name}</h3>
       <p>{person.description}</p>
      </div>
     </article>
    ))}
   </div>
  </div>
 </section>
 <section className="mkt-section pi-editorial-section lg:grid lg:min-h-[500px] lg:content-center lg:py-8!"><div className="site-container pi-residential-feature">
  <div className="pi-residential-feature-image"><IllustrativeReport compact/></div>
  <div className="pi-residential-feature-content"><p className="eyebrow">What makes us different</p><h2>Real work. A connected record.</h2>
   <p>Services and records are connected to the property, not scattered across separate conversations. Authorised customers can review bookings, requests and issued reports using their appropriate ProInspect workspace.</p>
   <p>For inspections, our reporting tools help record relevant observations and evidence. Completed reports follow review and issue controls before they become available to authorised recipients.</p>
   <Link to="/example-reports" className="button secondary">View Example Inspection Reports <span aria-hidden="true">→</span></Link>
   <p className="pi-residential-note">The report illustration is synthetic, not an issued report.</p>
  </div>
 </div></section>
 <section className="pl-site" aria-labelledby="about-commitment-heading">
  <div className="pl-wrap pl-section">
   <p className="pl-eyebrow">Our commitment to you</p>
   <h2 id="about-commitment-heading">Supporting the people behind the properties.</h2>
   <p>We understand that every owner, investor and property management business has different priorities.</p>
   <div className="pl-grid pl-three pl-principles">
    {[
     ['We understand your priorities.', 'Your investments, your clients and your business objectives shape the support we provide.'],
     ['We adapt to your portfolio.', 'Flexible property solutions, from a single rental to a growing property management business.'],
     ['We keep you connected.', 'Practical services, clear communication and connected technology to keep you informed.'],
    ].map(([title, copy]) => (
     <article key={title}>
      <h3>{title}</h3>
      <p>{copy}</p>
     </article>
    ))}
   </div>
  </div>
 </section>
 <section className="mkt-section pi-editorial-section"><div className="site-container pi-residential-feature pi-residential-feature-reverse">
  <div className="pi-residential-feature-image"><BrandImage name="co-living"/></div>
  <div className="pi-residential-feature-content"><p className="eyebrow">Supporting shared homes</p><h2>From a single rental to Co-Living.</h2>
   <p>Different property arrangements need different inspection and care routines. We can support whole-property rentals or discuss tailored room turnover and shared-area services for Co-Living operators.</p>
   <Link to="/co-living" className="pi-inline-link">Explore Our Co-Living Solutions <span aria-hidden="true">↗</span></Link>
  </div>
 </div></section>
 <section className="mkt-final-cta"><div className="site-container mkt-cta-inner"><div>
  <p className="eyebrow">Get started</p><h2>Let’s make property work easier.</h2>
  <p>Explore Residential services or contact us about an agreed property workload. We will review your requirements and clarify the next step.</p>
 </div><div className="actions"><Link className="button mkt-button-light" to="/contact">Contact Us <span aria-hidden="true">→</span></Link></div></div></section>
</>}
