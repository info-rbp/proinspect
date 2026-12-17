import { Link } from 'react-router';
import {
  ServiceSection,
  ServiceFeature,
  ServiceFaq,
  ServiceCta,
  ServiceIcon,
  type ServiceIconName,
} from './service-page';
import finishedProperty from './images/residential-drive-finished.svg';
import propertyWork from './images/residential-drive-renovation.svg';
import propertyCare from './images/residential-drive-care.svg';
import './residential-landing.css';

const services: Array<{title:string; copy:string; icon:ServiceIconName}> = [
  {title:'Inspections',icon:'report',copy:'Understand the condition of your investment property with Property Condition Reports, routine inspections and supporting photographic evidence. We help identify visible items that may require attention throughout the tenancy.'},
  {title:'Open Homes',icon:'home',copy:'Save time arranging and attending open homes. We facilitate agreed property viewings on behalf of the responsible landlord or leasing representative and support the inspection process.'},
  {title:'Leasing Support',icon:'people',copy:'Receive practical assistance with property advertising, prospective tenant enquiries, application administration and tenancy handovers, while the responsible landlord or appointed agency retains tenant selection and approval decisions.'},
  {title:'Maintenance Management',icon:'tools',copy:'From everyday repairs to larger approved maintenance requirements, we help coordinate approved contractors, arrange authorised access and keep you informed of progress.'},
  {title:'Access Control',icon:'keys',copy:'We assist with authorised property access, key handovers and contractor attendance, helping maintain clear records of access to your investment property.'},
  {title:'Exit Inspections',icon:'report',copy:'Understand how your property condition has changed during the tenancy through documented outgoing inspections and supporting photographic evidence.'},
  {title:'Bond Administration',icon:'report',copy:'Receive administrative support with bond-related documentation, property condition evidence and end-of-tenancy records. Bond decisions and funds remain with the responsible parties and statutory process.'},
  {title:'Tailored Property Solutions',icon:'message',copy:'Whether you need assistance with a particular property issue or ongoing operational support, tell us what you need and we can discuss an appropriate service scope.'},
];

const stages = [
  {title:'Preparing your property',copy:'Get your investment ready for its next tenancy with open homes, leasing support and an incoming Property Condition Report.',items:['Open Homes','Leasing Support','Property Condition Reports']},
  {title:'During the tenancy',copy:'Stay informed about condition, maintenance and authorised property access while the tenancy is underway.',items:['Routine Inspections','Maintenance Management','Access Control']},
  {title:'Ending the tenancy',copy:'Document outgoing condition and support a clear transition when a tenancy comes to an end.',items:['Exit Inspections','Bond Administration','Key Handovers']},
  {title:'Ongoing property support',copy:'Use individual services when you need them or discuss a broader support arrangement around your property.',items:['Tailored Property Solutions','Managed Solutions','Ongoing Support']},
];

const questions: [string,string][] = [
  ['Can I use ProInspect without handing over management of my property?','Yes. You can engage ProInspect for agreed property services while retaining control of your investment and the decisions that remain with the landlord or appointed property manager.'],
  ['Do I need an ongoing arrangement to use a residential service?','No. You can contact us about an individual service or discuss ongoing support separately. We confirm the scope, price and availability before work proceeds.'],
  ['Where do you provide residential property services?','Scheduled services cover approved suburbs across Perth and Peel. Other Western Australian locations may be considered on request, subject to travel and staff availability.'],
  ['Can ProInspect communicate with tenants or contractors?','We can handle ordinary communication and authorised attendance within an agreed scope. The landlord or appointed property manager retains tenancy, statutory and expenditure decisions.'],
  ['How do I get started?','Send us an enquiry with your property details and the support you need. We will review the request and contact you to confirm the appropriate next step.'],
];

function DrivePhoto({src,alt,priority=false}:{src:string;alt:string;priority?:boolean}) {
  return <img className="pi-brand-image pi-residential-drive-photo" src={src} alt={alt} width="1200" height="800" loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding={priority?'auto':'async'}/>;
}

export function ResidentialLanding() {
  return <>
    <header className="pi-editorial-hero pi-residential-owner-hero">
      <div className="site-container">
        <div className="pi-editorial-hero-grid">
          <div className="pi-editorial-copy">
            <p className="eyebrow">Residential property services</p>
            <h1>Your Investment. Your Control. Our Support.</h1>
            <p className="pi-editorial-intro">Owning an investment property shouldn't mean spending your time managing paperwork, arranging inspections and following up on maintenance. ProInspect provides practical support throughout the tenancy, helping you look after your investment while keeping important property decisions in your hands.</p>
            <div className="actions">
              <Link className="button" to="#residential-services">Explore Residential Services <span aria-hidden="true">→</span></Link>
              <Link className="pi-inline-link" to="/contact">Contact Us <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="pi-editorial-hero-image">
            <DrivePhoto src={finishedProperty} priority alt="Finished residential kitchen with dark green cabinetry, stone features and a garden outlook"/>
          </div>
        </div>
      </div>
    </header>

    <ServiceSection id="residential-services" eyebrow="Supporting the tenancy lifecycle" title="Support throughout the tenancy." intro="Your requirements change as a tenancy progresses. Our residential services are organised around the work that typically needs attention before, during and at the end of a tenancy.">
      <div className="pi-residential-stage-grid">
        {stages.map((stage,index)=><article key={stage.title} className="pi-residential-stage">
          <span className="pi-step-number">{String(index+1).padStart(2,'0')}</span>
          <h3>{stage.title}</h3><p>{stage.copy}</p>
          <ul>{stage.items.map(item=><li key={item}>{item}</li>)}</ul>
        </article>)}
      </div>
    </ServiceSection>

    <ServiceSection eyebrow="Residential services" title="Practical support, when you need it." intro="Choose the support that fits your property and circumstances. Each engagement is scoped around the task, authority, access requirements and outcome you need." neutral>
      <div className="pi-residential-service-grid">
        {services.map(item=><article key={item.title} className="pi-residential-service">
          <ServiceIcon name={item.icon}/><div><h3>{item.title}</h3><p>{item.copy}</p></div>
        </article>)}
      </div>
    </ServiceSection>

    <ServiceSection eyebrow="Who we support" title="Property support built around how you invest." intro="From a single self-managed rental to a larger portfolio or agency operation, we can provide practical on-site and administrative support within an agreed scope.">
      <div className="pi-residential-audience-grid">
        <article><h3>Private landlords</h3><p>Manage your own investment property without having to do everything yourself. Choose the services you need while retaining control of your property and tenancy decisions.</p></article>
        <article><h3>Property investors</h3><p>Whether you own two properties or a growing portfolio, we help coordinate inspections, property attendance, maintenance follow-up and consistent records across your investments.</p></article>
        <article><h3>Property management agencies</h3><p>Extend your team's operational capacity by outsourcing agreed inspections, open homes, property attendance and administrative tasks without adding permanent on-site resources.</p></article>
      </div>
    </ServiceSection>

    <section className="mkt-section pi-editorial-section pi-deep pi-residential-difference" aria-labelledby="residential-difference-heading">
      <div className="site-container pi-residential-difference-grid">
        <div className="pi-residential-difference-image"><DrivePhoto src={propertyCare} alt="Finished residential laundry with dark green cabinetry and garden access"/></div>
        <div>
          <p className="eyebrow">The ProInspect difference</p>
          <h2 id="residential-difference-heading">Your Property. Without the Administrative Burden.</h2>
          <p>You shouldn't have to give up control of your investment property to receive practical support. We work within agreed instructions so you know what is being done, why it is being done and what needs your decision.</p>
          <div className="pi-residential-benefits">
            <article><h3>Transparent pricing</h3><p>Know the price and agreed scope before work proceeds.</p></article>
            <article><h3>Retain control</h3><p>Keep important property, tenancy and expenditure decisions in your hands.</p></article>
            <article><h3>Flexible support</h3><p>Use an individual service or discuss broader ongoing support around your property.</p></article>
            <article><h3>Clear documentation</h3><p>Receive useful records of observations, attendance and completed work where included in the service.</p></article>
          </div>
        </div>
      </div>
    </section>

    <ServiceFeature tone="white" eyebrow="The ProInspect approach" title="Know What's Happening at Your Property." media={<DrivePhoto src={propertyWork} alt="Residential living area during renovation with tools and protective floor covering"/>}>
      <p>Looking after an investment property starts with having clear information about what is happening on site.</p>
      <p>Through property inspections, photographic evidence, authorised attendance and clear communication, we help you understand visible property condition, identify maintenance requirements and make informed decisions.</p>
      <p>Our approach is practical: the work we undertake is documented so you can see what has been completed and what may require further attention.</p>
      <Link className="pi-inline-link" to="/contact">Discuss your property <span aria-hidden="true">↗</span></Link>
    </ServiceFeature>

    <ServiceFeature id="managed-solutions" tone="neutral" reverse eyebrow="Managed Solutions" title="Discover the Untapped Potential of Your Investment." media={<DrivePhoto src={finishedProperty} alt="Finished residential kitchen with dark green cabinetry and garden outlook"/>}>
      <p>Traditional residential tenancies are not the only way to use an investment property.</p>
      <p>Our Managed Solutions help property owners explore alternative tenancy arrangements, including shared living environments, that may provide opportunities to improve rental returns and make different use of the property.</p>
      <p>We work with you to assess the property's suitability and discuss the setup, resident support and operating requirements before any arrangement proceeds.</p>
      <Link className="button secondary" to="/co-living">Explore Managed Solutions <span aria-hidden="true">→</span></Link>
    </ServiceFeature>

    <ServiceFaq questions={questions} title="Residential property questions." />

    <ServiceCta eyebrow="Ready for the next step?" title="Let's make looking after your investment property easier." copy="Tell us about your property, where it is located and the support you need. We will review your requirements and contact you to confirm the appropriate next step." label="Discuss Your Property" href="/contact"/>
  </>;
}
