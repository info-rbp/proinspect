import { Link } from 'react-router';
import { EditorialHero } from './editorial';
import { ServiceSection, ServiceTiles, ServiceFeature, ServiceProcess, ServiceFaq, ServiceCta } from './service-page';
import { BrandImage } from './brand-image';
import { MODULAR_DESIGNS, MODULAR_PROCESS, MODULAR_PERMIT_STEPS, MODULAR_SOURCES, modularDesign, modularDesignFacts, modularDesignPath } from '../../../../packages/marketing/modular-vikal';
import { V2_PAGES, v2ByRef, type V2Page } from '../../../../packages/marketing/public-sitemap-v2';
import type { V2Editorial } from '../../../../packages/marketing/v2-editorial-types';

const catalogue = '/modular/modular-designs';
const processPath = '/modular/the-modular-construction-process';
const infoPath = '/modular/modular-information';
const rentalPath = '/modular/buy-to-rent-with-proinspect';
const contact = (topic:string) => '/contact?topic='+encodeURIComponent(topic);
const supplier = 'https://www.vikalmodular.com.au/';
const illustration = 'Concept imagery only — not a photograph or plan of a particular Vikal home.';

function CatalogueTiles() {
  return <ServiceTiles items={MODULAR_DESIGNS.map(m=>({
    title:m.name, copy:modularDesignFacts(m)+' — '+m.summary+(m.status==='coming-soon'?' Supplier concept coming soon.':''),
    href:modularDesignPath(m),action:'Explore '+m.name,icon:'home' as const,
  }))}/>;
}

function SupplierLinks({refId}:{refId:string}) {
  const design=modularDesign(refId);
  const links=design?[{label:'View the original Vikal design information and any available plans and photographs',url:design.source}]:MODULAR_SOURCES[refId]??[];
  return links.length?<div className="prose"><h3>Supplier information</h3><ul>{links.map(s=><li key={s.url}><a href={s.url}>{s.label}</a></li>)}</ul><p>Specifications and inclusions are indicative; confirm the current supplier documents for your project.</p></div>:null;
}

function EcosystemTiles() {
  return <ServiceTiles items={[
    {title:'Construction',copy:'Discuss the project scope, responsibilities and authorised support.',href:'/construction',image:'construction'},
    {title:'Leasing',copy:'Explore existing leasing services and property marketing pathways.',href:'/leasing',image:'leasing'},
    {title:'Inspections and property care',copy:'Consider ongoing inspections, maintenance and property support under separately agreed arrangements.',href:'/residential/services',image:'maintenance'},
  ]}/>;
}
function ModularCta({topic,copy}:{topic:string;copy:string}) {
  return <ServiceCta title="Discuss your modular project." copy={copy} label="Contact Us" href={contact(topic)} secondary={{label:'Explore designs',href:catalogue}}/>;
}

export function ModularLanding() {
  return <article data-page-type="PT02-A" data-sitemap-ref="7" data-modular-page="landing">
    <EditorialHero band="modular-hero" eyebrow="ProInspect Modular" title="Modular homes. More possibilities for your property."
      intro="Discover flexible home designs from Vikal Modular and explore how a new dwelling could fit your property, family or investment plans."
      image="modular" qualification={illustration+' ProInspect is not a builder.'} primary={{label:'Explore Modular Designs',to:catalogue}} secondary={{label:'Discuss your project',to:contact('Modular homes')}}/>
    <ServiceSection band="modular-introduction" eyebrow="A different way to build" title="Make more of the property you have." neutral>
      <p>Modular construction brings much of the building work into a controlled off-site setting. Vikal develops and manufactures homes in Western Australia for transport and installation at a suitable site. ProInspect's proposed sales and property-support pathway connects your initial enquiry with the relevant building provider and longer-term property services.</p>
      <Link className="pi-inline-link" to="/modular/what-is-modular-construction">What is modular construction? →</Link>
    </ServiceSection>
    <ServiceSection band="modular-catalogue" eyebrow="Find your design" title="From compact studios to family homes." intro="Compare Vikal’s published designs. Final plans, specifications, availability and project-specific prices require confirmation."><CatalogueTiles/></ServiceSection>
    <ServiceFeature band="modular-partner" image="construction" tone="deep" eyebrow="Our approach" title="Building expertise and connected property services.">
      <p>Vikal Modular is the specialist building provider. ProInspect is your proposed customer engagement and property-services contact, not the designer, manufacturer or builder. Building contracts, permits, construction warranties and project responsibilities must be agreed with the responsible parties.</p>
      <p><a className="pi-inline-link" href={supplier}>Explore Vikal Modular</a></p><Link className="pi-inline-link" to="/modular/how-modular-works-with-proinspect">How Modular works with ProInspect →</Link>
    </ServiceFeature>
    <ServiceSection band="modular-process" eyebrow="Your building journey" title="From your first discussion to installation." neutral>
      <ServiceProcess steps={MODULAR_PROCESS}/><Link className="button secondary" to={processPath}>Explore the construction process</Link>
    </ServiceSection>
    <ServiceSection band="modular-guidance" eyebrow="Plan with confidence" title="Understand your options before committing.">
      <ServiceTiles items={[
        {title:'Modular Information',copy:'Review finish selections, customisation, site access and technical considerations.',href:infoPath,icon:'report'},
        {title:'Building Permit Application',copy:'Understand the documentation and approvals to discuss with the responsible builder and local authority.',href:infoPath+'/building-permit-application',icon:'building'},
        {title:'Build to Rent with ProInspect',copy:'Explore the proposed pathway for a new rental dwelling and ongoing management. Commercial terms are under development.',href:rentalPath,icon:'keys'},
      ]}/>
    </ServiceSection>
    <ServiceSection band="modular-ecosystem" eyebrow="Beyond the build" title="Support for the life of your property." neutral><EcosystemTiles/></ServiceSection>
    <ServiceFaq title="Your modular questions, answered." questions={[
      ['Who builds the home?','Vikal Modular is the proposed building partner. ProInspect is not a builder. The relevant building contract and project responsibilities must be confirmed directly with the responsible provider.'],
      ['Can I change a design?','Vikal offers standard and custom design options. Discuss changes, approvals, engineering, transport and quotation before relying on a particular layout.'],
      ['How much will it cost?','Costs vary with the design, site, finishes, delivery, foundations, service connections and installation scope. Request a project-specific quotation; no advertised price or finance offer is implied.'],
      ['Can I rent out a modular home?','Potentially, if the site and use meet all applicable requirements. The Build to Rent concept is in development and does not guarantee rent, approval or a financial return.'],
    ]}/>
    <ModularCta topic="Modular homes" copy="Tell us about your site, intended use, budget and preferred design. We can discuss the next step without committing you to a building contract."/>
  </article>;
}

function BuildToRent({page,d}:{page:V2Page;d:V2Editorial}) {
  return <>
    <ServiceSection band="rental-overview" eyebrow="A new possibility for your property" title="Create an additional dwelling. Establish a rental income stream." neutral>
      <p>{d.outcome}</p><p>The proposed arrangement is for a property owner to acquire and install a suitable modular home, then appoint ProInspect for eligible leasing and ongoing property services under separate written agreements. Net rental income may contribute to the establishment cost or financing commitments over time.</p>
      <p><strong>Concept under development.</strong> This is an expression-of-interest pathway, not an approved investment, finance, construction or rental-management package.</p>
    </ServiceSection>
    <ServiceSection band="rental-journey" eyebrow="How it could work" title="From site potential to an occupied home.">
      <ServiceProcess steps={[
        {title:'Assess your property',copy:'Review land, intended use, site access, planning restrictions, services and likely rental demand.'},
        {title:'Choose a suitable home',copy:'Discuss the layout, technical design, approvals and complete installation quotation with Vikal and relevant providers.'},
        {title:'Establish the dwelling',copy:'Arrange finance independently if required, agree building contracts and complete approvals, works and handover.'},
        {title:'Prepare for leasing',copy:'Confirm lawful occupancy, safety, property readiness, rental appraisal and authorised management arrangements.'},
        {title:'Manage the rental',copy:'Subject to eligibility and an agreed appointment, ProInspect may coordinate marketing, tenant engagement, inspections and property care.'},
      ]}/>
    </ServiceSection>
    <ServiceFeature band="rental-feasibility" image="leasing" eyebrow="Understand the numbers" title="Rental income is only one part of the calculation." tone="deep">
      <p>Compare the complete establishment cost with realistic rental income over time. Allow for vacancy, management fees, maintenance, insurance, rates and taxes where applicable, utility costs and finance repayments. The amount remaining may be available to offset the original investment.</p>
      <p>Rental income may be lower than expected and may not cover acquisition, installation or financing costs. No return, payback period, tenancy, finance approval or rent guarantee is offered.</p>
    </ServiceFeature>
    <ServiceSection band="rental-inputs" eyebrow="Before you proceed" title="Information needed to assess a project." neutral>
      <ServiceTiles items={[
        {title:'Property and site',copy:'Address, title and survey, existing buildings, access, site services, proposed placement and approvals.',icon:'home'},
        {title:'Project costs',copy:'Written building quote, transport, foundations, installation, connections, approvals, contingency and finance terms.',icon:'report'},
        {title:'Rental operating costs',copy:'Independent rental appraisal, vacancy assumptions, insurance, maintenance, fees and ongoing owner obligations.',icon:'keys'},
      ]}/><p>{d.prepare}</p>
    </ServiceSection>
    <ServiceSection band="rental-support" eyebrow="ProInspect ecosystem" title="Connect your rental property with ongoing support."><EcosystemTiles/></ServiceSection>
    <ServiceFaq questions={[
      ['Who owns the modular home?','The intended model is customer acquisition on their property. Ownership, title, security interests, funding and contractual terms must be established for each project.'],
      ['Will the rent cover the installation cost?','That is the objective, not a guaranteed result. Net income depends on cost, occupancy, rent, finance and ongoing expenses.'],
      ['Does ProInspect provide finance or build the home?','No finance product or building contract is offered by this page. Discuss project-specific construction with Vikal and financing with the appropriate provider.'],
      ['Can I start now?','Register your interest to discuss feasibility. Availability, fees, rental arrangements, agreements and approvals are not finalised.'],
    ]}/>
    <ServiceCta title="Explore whether Build to Rent could suit your property." copy={d.boundary} label="Register your interest" href={contact(page.title)} secondary={{label:'Explore designs',href:catalogue}}/>
  </>;
}

export function ModularEditorialPage({page,d}:{page:V2Page;d:V2Editorial}) {
  const model=modularDesign(page.ref);
  const crumbs=page.ref.split('.').slice(0,-1).map((_,i)=>v2ByRef(page.ref.split('.').slice(0,i+1).join('.'))).filter((p):p is V2Page=>Boolean(p)).map(p=>({label:p.title,to:p.href}));
  const isRent=page.ref==='7.6';
  const steps=page.ref==='7.3'?MODULAR_PROCESS:page.ref==='7.4.1'?MODULAR_PERMIT_STEPS:undefined;
  const siblingLinks=V2_PAGES.filter(p=>p.parent==='7'&&p.ref!==page.ref&&p.ref!=='7.7').map(p=>({title:p.title,copy:'Explore '+p.title.toLowerCase()+'.',href:p.href,icon:'report' as const}));
  const questions:[string,string][]=d.questions??[['What should I prepare?',d.prepare],['What is the intended outcome?',d.outcome],['What must be confirmed?',d.boundary]];
  return <article data-page-type={page.type} data-sitemap-ref={page.ref} data-public-review="true" data-modular-page={model?'design':isRent?'build-to-rent':page.ref==='7.2'?'catalogue':'guide'}>
    <EditorialHero band="modular-hero" eyebrow="ProInspect Modular" title={page.title} intro={d.lead} image="modular"
      qualification={illustration+(isRent?' Concept under development.':'')} breadcrumbs={[...crumbs,{label:page.title}]}
      primary={{label:isRent?'Register your interest':'Contact Us',to:contact(page.title)}} secondary={{label:page.ref==='7.2'?'Explore the range':'Explore Modular Designs',to:page.ref==='7.2'?'#modular-range':catalogue}}/>
    {isRent?<BuildToRent page={page} d={d}/>:model?<>
      <ServiceSection band="design-facts" eyebrow="Design at a glance" title={modularDesignFacts(model)} neutral>
        <dl className="pi-solution-grid pi-solution-grid-thirds">
          {[[model.status==='bespoke'?'Layout':'Bedrooms',model.layout],['Bathrooms',model.bathrooms===undefined?'Custom':String(model.bathrooms)],['Published floor area',model.area===undefined?'Project-specific':model.area+' m²'+(model.status==='coming-soon'?' (provisional)':'')]].map(([label,value])=><div key={label} className="pi-solution-tile"><div className="pi-solution-content"><dt>{label}</dt><dd><strong>{value}</strong></dd></div></div>)}
        </dl><p>{model.dimensions?'Published overall dimensions: '+model.dimensions+'. ':''}{model.status==='coming-soon'?'Coming soon — availability and final design must be confirmed.':model.status==='bespoke'?'A tailored design rather than a fixed catalogue product.':'Published dimensions and inclusions are indicative and subject to supplier confirmation.'}</p>
      </ServiceSection>
      <ServiceSection band="design-plan" eyebrow="Floor plan and layout" title="Understand the arrangement.">
        <p>{d.outcome}</p><p>Use the original Vikal model information for available floor plans, drawings and dimensions. Supplier-approved drawings and product photography will be added to this page when reproduction is authorised.</p><SupplierLinks refId={page.ref}/>
      </ServiceSection>
      <ServiceSection band="design-features" eyebrow="Design features" title={'Discover '+model.name} neutral>
        <ul className="mkt-check-list">{model.features.map(feature=><li key={feature}>{feature}</li>)}</ul>
        <p>View photographs and any available plan on the <a href={model.source}>Vikal design page</a>. No unverified model photograph or floor plan is reproduced here.</p>
      </ServiceSection>
      <ServiceFeature band="design-finishes" image="innovation" eyebrow="Make it your own" title="Discuss finishes and customisation." tone="white">
        <p>Consider the interior package, external cladding, appliances, storage, glazing and any changes to the layout. Vikal must confirm technical feasibility and the current inclusions.</p><p>Illustrative property image, not this Vikal design.</p><Link className="pi-inline-link" to={infoPath}>Explore modular information →</Link>
      </ServiceFeature>
      <ServiceSection band="design-delivery" eyebrow="Construction and delivery" title="Prepare your project." neutral>
        <ServiceProcess steps={MODULAR_PROCESS}/><p>{d.prepare}</p><p><Link to={processPath}>Explore the construction process</Link> · <Link to={catalogue}>Compare modular designs</Link></p>
      </ServiceSection>
      <ServiceCta band="design-conversion" title={'Discuss '+model.name+'.'} copy={d.boundary} label="Contact Us" href={contact(model.name)} secondary={{label:'Compare designs',href:catalogue}}/>
    </>:<>
      {page.ref==='7.2'&&<ServiceSection id="modular-range" band="modular-range" eyebrow="The Vikal design range" title="Compare published designs." neutral><CatalogueTiles/></ServiceSection>}
      <ServiceSection band="modular-content" eyebrow={steps?'Your project journey':'Understand your options'} title={steps?'Prepare, review and confirm':page.ref==='7.2'?'Find the right layout':'What to consider'} neutral={page.ref!=='7.2'}>
        {steps?<ServiceProcess steps={steps}/>:<ul className="mkt-check-list">{d.activities.map(a=><li key={a}>{a}</li>)}</ul>}
        <div className="pi-introduction"><div><h3>Intended outcome</h3><p>{d.outcome}</p></div><aside className="mkt-at-glance"><h3>What to prepare</h3><p>{d.prepare}</p></aside></div><p>{d.boundary}</p><SupplierLinks refId={page.ref}/>
      </ServiceSection>
      {page.ref==='7.4'&&<ServiceSection eyebrow="Approval guidance" title="Building permits and site preparation."><ServiceTiles items={[{title:'Building Permit Application',copy:'Review the approvals and documents to discuss with your builder and local authority.',href:infoPath+'/building-permit-application',icon:'report'}]}/></ServiceSection>}
      {page.ref==='7.5'&&<ServiceSection eyebrow="After completion" title="Connect your property services."><EcosystemTiles/></ServiceSection>}
      <ServiceFaq questions={questions}/>
      <ServiceSection band="modular-related" eyebrow="Related information" title="Explore the Modular section."><ServiceTiles items={siblingLinks}/></ServiceSection>
      <ModularCta topic={page.title} copy={d.boundary}/>
    </>}
  </article>;
}
