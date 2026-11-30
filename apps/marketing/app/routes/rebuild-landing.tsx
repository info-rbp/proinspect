import { ModularLanding } from '../components/modular-pages';
import { CommercialLanding } from '../components/commercial-landing';
import { CoSpacesLanding } from '../components/co-spaces-landing';
import { Link, useLoaderData, type LoaderFunctionArgs, type MetaFunction } from 'react-router';
import { EditorialHero } from '../components/editorial';
import { RebuildSubscriptionTiles } from '../components/rebuild-subscription-tiles';
import { ServiceSection, ServiceTiles, ServiceFeature, ServiceProcess, ServiceFaq, ServiceCta } from '../components/service-page';
import { PLAN_TERM, PLAN_SCOPE, RESIDENTIAL_BILLING_UNIT } from '../../../../packages/marketing/public-facts';
import type { BrandImageKey } from '../components/brand-image';
import { seo } from '../lib/seo';

type Resource = { title: string; description: string; href: string; action: string };
type Landing = { label: string; title: string; intro: string; image: BrandImageKey; heading: string; note?: string; resources: Resource[] };

// Editorial landing pages only. No price, service eligibility or provider
// configuration is changed by navigation. Existing detailed pages remain canonical.
const landings: Record<string, Landing> = {
  commercial: {
    label: 'Commercial',
    title: 'Commercial property services.',
    intro: 'Explore property support for commercial premises and discuss your requirements with ProInspect.',
    image: 'commercial',
    heading: 'Discuss your property requirements.',
    note: 'Commercial service scopes and availability are being reviewed. Contact ProInspect to discuss your requirements. Commercial bookings and paid plans are not currently available through this page.',
    resources: [
      { title: 'Property requirements', description: 'Outline your property type, the work you need and the outcomes you want to discuss.', href: '/contact', action: 'Contact ProInspect' },
      { title: 'Maintenance support', description: 'Explore the existing maintenance information and discuss the appropriate scope for your property.', href: '/maintenance', action: 'Explore maintenance' },
      { title: 'Discuss your property', description: 'Tell us about your premises and the support you would like to explore.', href: '/contact', action: 'Contact Us' },
    ],
  },
  'co-spaces': {
    label: 'Co-Spaces',
    title: 'Support for shared living and working.',
    intro: 'Explore Co-Living and Co-Working within Co-Spaces, with information for property owners, operators and residents.',
    image: 'co-living',
    heading: 'Explore Co-Spaces.',
    resources: [
      { title: 'Co-Living', description: 'Discover the existing Co-Living programme and shared accommodation information.', href: '/co-living', action: 'Explore Co-Living' },
      { title: 'Co-Working', description: 'Explore the dedicated Co-Working section.', href: '/co-spaces/co-working', action: 'Explore Co-Working' },
      { title: 'Property setup', description: 'Review the existing guidance on preparing a property, furnishings and shared facilities.', href: '/co-living/property-setup', action: 'Explore property setup' },
      { title: 'Tenants and residents', description: 'Find information for renters and residents, including the appropriate account access pathway.', href: '/tenants', action: 'Tenant information' },
    ],
  },
  modular: {
    label: 'Modular',
    title: 'Modular.',
    intro: 'Explore Vikal Modular home designs and the proposed ProInspect property support pathway.',
    image: 'modular',
    heading: 'Modular information and enquiries.',
    note: 'The detailed Modular offering and its service boundaries are yet to be specified. No new service, pricing or booking availability is represented on this page.',
    resources: [
      { title: 'Discuss your requirements', description: 'Contact ProInspect to discuss your requirements while the detailed Modular information is being prepared.', href: '/contact', action: 'Contact ProInspect' },
      { title: 'Existing property services', description: 'Explore the existing service information in the meantime.', href: '/services', action: 'Explore services' },
    ],
  },
  construction: {
    label: 'Construction',
    title: 'Construction property services.',
    intro: 'Explore the Construction section of ProInspect and discuss your property or project requirements.',
    image: 'construction',
    heading: 'Construction information and enquiries.',
    note: 'Construction service scopes and availability are being reviewed. Contact ProInspect to discuss your project. Construction bookings and paid services are not currently available through this page.',
    resources: [
      { title: 'Project requirements', description: 'Tell us about your construction project, its stage and the support you would like to discuss.', href: '/contact', action: 'Contact ProInspect' },
      { title: 'Existing property services', description: 'Explore existing property service information while the Construction offering is being developed.', href: '/services', action: 'Explore services' },
    ],
  },
  subscriptions: {
    label: 'Subscriptions',
    title: 'Explore ProInspect subscriptions.',
    intro: 'Review existing subscription information, proposed service inclusions and terms before deciding what suits your property.',
    image: 'residential',
    heading: 'Subscription information.',
    note: 'Creating an account does not activate a paid subscription. Any paid plan remains subject to its approved terms, agreed scope and availability.',
    resources: [
      { title: 'Residential subscriptions', description: 'Review the existing Residential All Inclusive Subscription, its proposed inclusions and contract terms.', href: '/residential/subscriptions', action: 'View residential subscriptions' },
      { title: 'Subscription terms', description: 'Read the existing proposed subscription terms and conditions.', href: '/subscription-terms', action: 'Review subscription terms' },
      { title: 'Individual services', description: 'Explore individual Residential services separately from an ongoing subscription.', href: '/residential/services', action: 'View residential services' },
    ],
  },
  information: {
    label: 'Information',
    title: 'Information about ProInspect.',
    intro: 'Find company information, property resources, helpful guidance and the right contact details in one place.',
    image: 'leasing',
    heading: 'Find the information you need.',
    resources: [
      { title: 'About Us', description: 'Learn about ProInspect, our approach and the people we support.', href: '/about', action: 'About ProInspect' },
      { title: 'Contact', description: 'Get in touch with ProInspect about your property or service enquiry.', href: '/contact', action: 'Contact ProInspect' },
      { title: 'Help Centre', description: 'Find answers to common questions about services and account access.', href: '/help-centre', action: 'Open Help Centre' },
      { title: 'Resources', description: 'Explore the existing property guides and helpful information.', href: '/resources', action: 'View resources' },
      { title: 'Example reports', description: 'Review illustrative inspection reports and reporting information.', href: '/example-reports', action: 'View example reports' },
      { title: 'Privacy and terms', description: 'Review existing privacy information and website terms.', href: '/privacy', action: 'Privacy information' },
    ],
  },
};

export function loader({ request }: LoaderFunctionArgs) {
  const key = new URL(request.url).pathname.replace(/\.data$/, '').replace(/\/+$/, '').slice(1);
  if (!Object.hasOwn(landings, key)) throw new Response('Not found', { status: 404 });
  return { ...landings[key], key };
}
export const meta: MetaFunction<typeof loader> = ({ loaderData: page }) =>
  page ? seo(page.label, page.intro, '/' + page.key, { noindex: true }) : [];

// These sections are editorial, not a catalogue or an activation of services.
function ProjectLanding({ page }: { page: Landing & {key:string} }) {
  const modular = page.key === 'modular';
  return <>
    <EditorialHero eyebrow={page.label} title={page.title} intro={page.intro} image={page.image}
      primary={{label:'Contact ProInspect',to:'/contact'}} secondary={{label:'Explore information',to:'#landing-options'}}/>
    <ServiceSection id="landing-options" eyebrow={page.label} title={page.heading} intro={page.note} neutral>
      <ServiceTiles items={(modular ? [
        {title:'Residential possibilities',copy:'Discuss potential layouts and site considerations for a residential project.',image:'residential'},
        {title:'Shared accommodation',copy:'Consider how a proposed layout could suit shared facilities and the people using them.',image:'co-living'},
        {title:'Commercial possibilities',copy:'Discuss potential business-space requirements, subject to site suitability and approvals.',image:'commercial'},
      ] : [
        {title:'Project coordination',copy:'Discuss the proposed scope, milestones and responsibilities before any engagement.',image:'construction'},
        {title:'Property attendance and progress records',copy:'Explore what observations or records may be useful to the responsible project team.',image:'innovation'},
        {title:'Handover considerations',copy:'Discuss access, information and qualified-provider requirements for the project.',image:'subscription-care'},
      ])}/>
    </ServiceSection>
    <ServiceFeature image={page.image} tone="deep" eyebrow={modular?'Building possibilities':'Project considerations'} title={modular?'Start with the property and the possibilities.':'Keep scope and responsibilities in view.'}>
      <p>{modular?'Property layout, site constraints, intended use and required approvals need assessment. Discuss these considerations before any design or establishment commitment.':'A project-specific discussion helps identify the intended outcomes, responsible parties and work that would require separately authorised specialists.'}</p>
      <p>{page.note}</p>
      <Link className="pi-inline-link" to="/contact">Discuss your requirements <span aria-hidden="true">↗</span></Link>
    </ServiceFeature>
    <ServiceSection eyebrow="From concept to a reviewed scope" title="Understand the next steps before committing.">
      <ServiceProcess steps={[
        {title:'Discuss',copy:'Tell us about the property, intended outcome and general location.'},
        {title:'Assess',copy:'Consider site constraints, required approvals, responsibilities and appropriate providers.'},
        {title:'Review',copy:'Confirm whether a suitable scope can be proposed. No work or booking is established by an enquiry.'},
      ]}/>
    </ServiceSection>
    <ServiceSection eyebrow="Related property information" title="Explore the existing ProInspect website." neutral>
      <ServiceTiles items={[
        ...page.resources.map(r=>({title:r.title,copy:r.description,href:r.href,action:r.action,image:page.image})),
        {title:modular?'Construction':'Modular',copy:'Explore introductory property project information.',href:modular?'/construction':'/modular',image:modular?'construction':'modular'},
        {title:'Maintenance',copy:'Read existing maintenance information and approved-work boundaries.',href:'/maintenance',image:'maintenance'},
      ]}/>
    </ServiceSection>
    <ServiceFaq questions={[
      ['Can I book this service online?', 'No. This page provides information and an enquiry pathway only. Detailed scope and availability must be confirmed.'],
      ['Does an enquiry authorise project work?', 'No. Property-specific responsibilities, required approvals, scope and costs must be agreed before any work proceeds.'],
      ['Are design, building or specialist certifications included?', 'No specialist qualification, certification or approved project scope is represented by this introductory page.'],
    ]}/>
    <ServiceCta title={modular?'Explore your modular requirements.':'Tell us about your project.'} copy="Discuss the property, your objectives and what needs to be confirmed. No new service availability is established here."/>
  </>;
}

function SubscriptionLanding({page}:{page:Landing}) {
  return <>
    <EditorialHero eyebrow={page.label} title={page.title} intro={page.intro} image="subscription-care"
      primary={{label:'Explore information',to:'#landing-options'}} secondary={{label:'Existing Residential subscription',to:'/residential/subscriptions'}}/>
    <ServiceSection id="landing-options" eyebrow="Subscription information" title={page.heading} intro={page.note} neutral>
      <div className="pi-subscription-landing-options"><RebuildSubscriptionTiles/>
      <p>Subscription details and inclusions will be available as each offering is finalised. These concepts do not activate a paid service.</p></div>
    </ServiceSection>
    <ServiceFeature image="residential" tone="deep" eyebrow="Existing Residential subscription" title="Support throughout the life of your rental.">
      <p>{RESIDENTIAL_BILLING_UNIT}</p><p>{PLAN_TERM} {PLAN_SCOPE}</p>
      <p>Proposed contract terms and live payment activation remain subject to the necessary approvals.</p>
      <Link className="pi-inline-link" to="/residential/subscriptions">View residential subscriptions <span aria-hidden="true">↗</span></Link>
    </ServiceFeature>
    <ServiceSection eyebrow="How subscriptions work" title="Understand the arrangement before joining.">
      <ServiceProcess steps={[
        {title:'Contact Us',copy:'Tell us about the property and recurring services you need.'},
        {title:'Review scope',copy:'Confirm the service schedule, visit limits, applicable charges and availability.'},
        {title:'Agree terms',copy:'Review approved contractual terms before accepting any paid arrangement.'},
      ]}/>
    </ServiceSection>
    <ServiceSection eyebrow="Existing subscription information" title="Explore your options." neutral>
      <ServiceTiles items={page.resources.map(r=>({title:r.title,copy:r.description,href:r.href,action:r.action,icon:'report' as const}))}/>
    </ServiceSection>
    <ServiceFeature image="maintenance" reverse eyebrow="Individual services" title="Choose a service when you need it.">
      <p>Individual eligible services remain available independently of a subscription. Contact us for applicable pricing or a quote; scope and availability must be confirmed.</p>
      <Link className="button secondary" to="/residential/services">View individual services <span aria-hidden="true">→</span></Link>
    </ServiceFeature>
    <ServiceFaq questions={[
      ['Does making an enquiry start a paid subscription?', 'No. Scope, availability and approved terms must be agreed before any paid arrangement begins.'],
      ['Are the proposed subscription concepts available to purchase?', 'No. Their pricing, inclusions and availability are being finalised. Review existing Residential information separately.'],
      ['Does the Residential subscription cover unlimited work?', 'No. The agreed service schedule sets inclusions, visit limits, extras and any early-exit terms.'],
    ]}/>
    <ServiceCta title="Explore the support that suits your property." copy="Review the existing Residential information or contact ProInspect about your requirements." label="Existing Residential subscription" href="/residential/subscriptions" secondary={{label:'Contact ProInspect',href:'/contact'}}/>
  </>;
}

function InformationLanding({page}:{page:Landing}) {
  const info = (href:string)=>page.resources.find(r=>r.href===href)!;
  const tile=(href:string)=>{const r=info(href);return {title:r.title,copy:r.description,href:r.href,action:r.action}};
  return <>
    <EditorialHero eyebrow={page.label} title={page.title} intro={page.intro} image={page.image} primary={{label:'Explore information',to:'#landing-options'}} secondary={{label:'Contact ProInspect',to:'/contact'}}/>
    <ServiceSection id="landing-options" eyebrow="Company information" title={page.heading} neutral>
      <ServiceTiles items={[
        {...tile('/about'),image:'innovation'},
        {title:'Who we help',copy:'Explore the existing audience and property support information.',href:'/who-we-help',image:'residential'},
        {title:'Areas we service',copy:'Check the service-area reference and individual coverage requirements.',href:'/areas-we-service',image:'maintenance'},
      ]}/>
    </ServiceSection>
    <ServiceSection eyebrow="Property knowledge" title="Find practical information for your property.">
      <ServiceTiles items={[{...tile('/resources'),image:'residential'},{...tile('/example-reports'),image:'subscription-care'},{title:'Service Finder',copy:'Identify a service around the task and intended outcome.',href:'/service-finder',image:'maintenance'}]}/>
    </ServiceSection>
    <ServiceFeature image="innovation" tone="deep" eyebrow="The ProInspect approach" title="Practical work. Connected information.">
      <p>Learn how authorised property instructions, observations and issued records can support the people responsible for the property.</p>
      <Link className="pi-inline-link" to="/how-it-works">How ProInspect works <span aria-hidden="true">↗</span></Link>
      <p><Link className="pi-inline-link" to="/client-experience">The client experience <span aria-hidden="true">↗</span></Link></p>
    </ServiceFeature>
    <ServiceSection eyebrow="Customer assistance" title="Find the right help." neutral>
      <ServiceTiles items={[tile('/help-centre'),tile('/contact')]}/>
    </ServiceSection>
    <ServiceSection eyebrow="Legal and policy information" title="Review the relevant documents.">
      <p>Publication and approval status are shown on the individual document pages. Review drafts are not approved or operative terms.</p>
      <ServiceTiles items={[tile('/privacy'),...[
        ['Website terms','/website-terms'],['Platform terms','/platform-terms'],['Booking policy','/booking-policy'],['Service scopes','/service-scopes'],['Subscription terms','/subscription-terms'],['Terms overview','/terms'],
      ].map(([title,href])=>({title,href,copy:'Review the document and its current publication status.',action:'View '+title.toLowerCase(),icon:'report' as const}))]}/>
    </ServiceSection>
    <ServiceCta title="How can we help you?" copy="Find general guidance or contact ProInspect about the property and your requirements." label="Contact ProInspect" href="/contact" secondary={{label:'Help Centre',href:'/help-centre'}}/>
  </>;
}

export default function RebuildLanding() {
  const page = useLoaderData<typeof loader>();
  if (page.key === 'modular') return <ModularLanding/>;
  if (page.key === 'commercial') return <CommercialLanding/>;
  if (page.key === 'co-spaces') return <CoSpacesLanding/>;
  if (page.key === 'subscriptions') return <SubscriptionLanding page={page}/>;
  if (page.key === 'information') return <InformationLanding page={page}/>;
  return <ProjectLanding page={page}/>;
}
