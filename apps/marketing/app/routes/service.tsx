import { SERVICE_FOCUS } from '../../../../packages/marketing/content';
import { PRIVATE_SERVICE_PRICING, SERVICE_COVERAGE } from '../../../../packages/marketing/public-facts';
import { SERVICE_EDITORIAL } from '../../../../packages/marketing/service-editorial';
import { RELATED_SERVICE_IDS, SERVICE_EXAMPLES } from '../../../../packages/marketing/related-services';
import { serviceScopeFor } from '../../../../packages/marketing/service-scopes';
import { Link, useLoaderData, useOutletContext, type LoaderFunctionArgs, type MetaFunction } from 'react-router';
import { findService, SERVICE_SEEDS, FAMILIES } from '../../../../packages/service-catalogue/index';
import { IllustrativeReport } from '../components/marketing-ui';
import { MarketingFaq } from '../components/page-patterns';
import { EditorialHero } from '../components/editorial';
import { ServiceSection, ServiceFeature, ServiceTiles, ServiceProcess, ServiceCta, ServiceIcon } from '../components/service-page';
import type { BrandImageKey } from '../components/brand-image';
import { seo } from '../lib/seo';

export function loader({ params }: LoaderFunctionArgs) {
  const service = findService(params.slug ?? '');
  if(service && !service.sectors.includes('residential')) throw new Response('This service is retired.', {status:410});
  if (!service) throw new Response('Not found', { status: 404 });
  return {
    service,
    editorial: SERVICE_EDITORIAL[service.id],
    scope: serviceScopeFor(service.id),
    related: (RELATED_SERVICE_IDS[service.id] ?? []).map(id => SERVICE_SEEDS.find(s => s.id === id)).filter((s): s is (typeof SERVICE_SEEDS)[number] => Boolean(s) && s!.sectors.includes('residential')),
    examples: SERVICE_EXAMPLES[service.id] ?? [],
  };
}
export const meta: MetaFunction<typeof loader> = ({ loaderData }) =>
  loaderData
    ? seo(loaderData.service.name + ' — Western Australia', loaderData.editorial.lead, '/services/' + loaderData.service.id, {
        type: 'Service',
        breadcrumbs: [
          { name: 'Services', path: '/services' },
          { name: FAMILIES[loaderData.service.family].name, path: '/services/category/' + loaderData.service.family },
          { name: loaderData.service.name, path: '/services/' + loaderData.service.id },
        ],
      })
    : [{ title: 'Service not found | ProInspect' }];

const routineSteps = [
  ['01', 'Choose the inspection', 'Tell us about the property and your preferred timeframe.'],
  ['02', 'Confirm access and scope', 'Provide the authorised access arrangements and relevant prior information.'],
  ['03', 'Property attendance', 'The agreed visible-condition inspection is undertaken on site.'],
  ['04', 'Receive the record', 'The issued result is associated with your authorised property account.'],
];
const routineFaq: [string, string][] = [
  ['Is a routine inspection the same as a Property Condition Report?', 'No. A routine inspection records visible condition and matters needing attention during the tenancy. A PCR serves a different incoming-condition documentation purpose.'],
  ['Does the service include repairs?', 'No. The inspection documents observations within scope. Repair work and specialist assessments require separate arrangements.'],
  ['Will an online request reserve a time?', 'Not automatically. One-off requests may require a quotation and confirmation. Eligible subscription customers can select available appointments through their signed-in workspace.'],
  ['What if access or specialist assessment is needed?', 'Provide any known restrictions before attendance. Any additional specialist work requires a separate scope and approval.'],
];
const generalSteps: [string, string, string][] = [
  ['01', 'Describe the task', 'Select the service and give the property details and intended outcome.'],
  ['02', 'Confirm the instruction', 'Agree scope, relevant access arrangements, timing and any applicable charges.'],
  ['03', 'On-site attendance', 'ProInspect undertakes the agreed activity within the accepted service limits.'],
  ['04', 'Review the outcome', 'The issued observations or service record are available in the authorised property context.'],
];
const generalFaq: [string, string][] = [
  ['Does a request confirm an appointment?', 'Not by itself. A one-off request may require a quotation, while eligible signed-in clients may reserve an included service when an appointment is available.'],
  ['What if the matter requires specialist assessment?', 'Visible observations, operational attendance and specialist assessment are different services. Additional technical work or certification requires a separately agreed scope.'],
  ['How do access and supporting documents work?', 'Provide the authorised access arrangements and relevant context as part of the instruction. Do not submit private entry codes through a public enquiry.'],
];


const pcrSteps: [string, string, string][] = [
  ['01', 'Provide property details', 'Share the property, tenancy and relevant inventory details.'],
  ['02', 'Confirm arrangements', 'Agree the instruction, lawful access, timing, scope and applicable fees.'],
  ['03', 'Document the property', 'Record the agreed accessible areas, nominated fixtures and visible incoming condition.'],
  ['04', 'Review the issued record', 'The appropriate record is reviewed and issued through the authorised process. The responsible party manages statutory issue and tenant response.'],
];
const pcrFaq: [string, string][] = [
  ['What is the difference between a PCR and a routine inspection?', 'A PCR establishes the incoming visible condition at the start of a tenancy. A routine inspection records visible condition during a tenancy. They serve different purposes.'],
  ['Does a PCR decide responsibility or a bond deduction?', 'No. A condition record supplies evidence for the responsible parties and applicable tenancy process. It does not determine legal responsibility, repair liability or bond deductions.'],
];
const heroImages: Partial<Record<string, BrandImageKey>> = {
  'property-condition-report': 'leasing',
  'routine-inspection': 'residential',
  'pre-vacate-inspection': 'leasing',
  'final-exit-inspection': 'leasing',
  'maintenance-attendance': 'maintenance',
  'completed-works-inspection': 'maintenance',
  'follow-up-reinspection': 'maintenance',
  'property-meeting': 'residential',
  'contractor-access-attendance': 'maintenance',
  'key-handover-collection': 'subscription-care',
  'other-custom-appointment': 'innovation',
};

function PcrPreview() {
  return <div className="pi-pcr-preview" aria-label="Illustrative condition record, not an issued report">
    <p className="eyebrow">Illustrative example only</p>
    <h3>Incoming condition record</h3>
    <p className="pi-pcr-preview-meta">Example room: Kitchen · Item: Walls</p>
    <div className="pi-pcr-photo-placeholder"><ServiceIcon name="report"/><span>Sample photograph area</span></div>
    <dl><dt>Example observation</dt><dd>Visible scuff marks near the doorway.</dd><dt>Record context</dt><dd>Incoming condition — date recorded at attendance</dd><dt>Supporting evidence</dt><dd>Relevant photographs and room-by-room observations</dd></dl>
    <p className="pi-pcr-preview-note">Synthetic demonstration — not an issued PCR, genuine customer record or approved statutory form.</p>
  </div>;
}

export default function ServicePage() {
  const { service: s, related, scope, editorial, examples } = useLoaderData<typeof loader>();
  const { appOrigin } = useOutletContext<{ appOrigin: string }>();
  const routine = s.id === 'routine-inspection';
  const pcr = s.id === 'property-condition-report';
  const focus = SERVICE_FOCUS[s.id];
  const booking = appOrigin.replace(/\/$/, '') + '/book/' + s.id;
  const quote = '/contact?service=' + s.id;
  const steps = pcr ? pcrSteps : routine ? routineSteps : generalSteps;
  const questions: [string, string][] = [[editorial.question, editorial.answer], ...(routine ? routineFaq : pcr ? [...pcrFaq, ...generalFaq] : generalFaq)];
  return <div className="pi-service-detail" data-public-page="service-detail">
    <EditorialHero
      band="service-hero"
      eyebrow={pcr ? 'Residential property inspections' : FAMILIES[s.family].name}
      title={s.name}
      benefit={pcr ? "Start the tenancy with a clear record of your property's condition." : undefined}
      intro={editorial.lead}
      image={heroImages[s.id] ?? 'residential'}
      breadcrumbs={[{label:'Services',to:'/services'},{label:FAMILIES[s.family].name,to:'/services/category/'+s.family},{label:s.name}]}
      primary={{label:'Sign in to view pricing',to:booking}}
      secondary={{label:'Request a quote',to:quote}}
      qualification={PRIVATE_SERVICE_PRICING + ' A request or quotation does not reserve an appointment until confirmed.'}
    />
    <ServiceSection id="service-scope" band="purpose-and-scope" neutral eyebrow="The service explained"
      title={pcr ? 'A clear starting point for your tenancy.' : 'What is ' + s.name + '?'}
      intro={pcr ? 'Understand the incoming visible condition of the property, fixtures and nominated inventory.' : editorial.lead}>
      <div className="pi-introduction pi-service-scope-intro">
        <div><h3>Purpose and responsibilities</h3><p>{editorial.distinction}</p>
          {(routine||pcr) && <Link className="pi-inline-link" to="/resources/routine-inspection-vs-pcr">Routine inspection or PCR? Compare the services <span aria-hidden="true">↗</span></Link>}
          <p><Link className="pi-inline-link" to={quote}>Discuss the scope <span aria-hidden="true">↗</span></Link></p>
        </div>
        <aside className="mkt-at-glance"><p className="eyebrow">At a glance</p><h3>Who this is for</h3><p>{editorial.audience}</p><h3>What to prepare</h3><p>{editorial.preparation}</p></aside>
      </div>
      {scope && <>
        <h3 className="pi-service-subheading">Inclusions, exclusions and deliverables.</h3>
        <p>Indicative guidance only. The accepted instruction specifies the actual areas, output, access and any applicable fees.</p>
        <div className="pi-scope-grid">
          {[
            {title:'Typical activities',items:scope.included},
            {title:'Not included unless separately agreed',items:scope.excluded},
            {title:'Intended deliverables',items:scope.deliverables},
          ].map(group=><article className="mkt-related-card" key={group.title}><ServiceIcon/><h3>{group.title}</h3><ul className="mkt-check-list">{group.items.map(item=><li key={item}>{item}</li>)}</ul></article>)}
        </div>
      </>}
      <p className="mkt-section-footnote">{SERVICE_COVERAGE} No technical certification, legal determination or guaranteed timing is implied by general attendance. Statutory reporting requirements are confirmed for the relevant instruction.</p>
    </ServiceSection>
    <ServiceFeature id="service-outcome" band="documented-outcome" tone="deep" eyebrow="The documented outcome"
      title={pcr ? 'A useful starting point for the life of the tenancy.' : routine ? 'See what a useful inspection record can contain.' : 'Know what the attendance is intended to produce.'}
      media={pcr ? <PcrPreview/> : routine ? <IllustrativeReport/> : <div className="pi-pcr-preview mkt-service-record-preview"><p className="eyebrow">Illustrative service outcome</p><h3>{s.name}</h3><dl><dt>Focus</dt><dd>{focus?.[0] ?? s.summary}</dd><dt>Preparation</dt><dd>{focus?.[1] ?? 'Agreed property and access details'}</dd><dt>Intended record</dt><dd>{focus?.[2] ?? 'A documented service outcome'}</dd></dl><p className="pi-pcr-preview-note">Sample layout only. Issued records reflect the agreed service and actual observations.</p></div>}>
      <p>{focus?.[2] ?? 'The agreed attendance produces an appropriate service record within its defined scope.'}</p>
      <ul className="mkt-check-list pi-service-outcome-list">
        <li>The instruction and relevant property context are identified</li>
        <li>Agreed tasks and location-based observations are recorded</li>
        {(pcr||routine) && <li>Supporting photographs where relevant</li>}
        <li>Matters needing review can inform separately authorised next steps</li>
        <li>Issued results are linked to the relevant authorised property account</li>
      </ul>
      {routine && <p>Illustrative example only. Not a genuine customer record, issued report, or promise of a fixed report format.</p>}
      {pcr && <p>The example is not an approved statutory form. Tenant review and response are recorded separately through the applicable process.</p>}
      <Link className="pi-inline-link" to="/example-reports">View example reports <span aria-hidden="true">↗</span></Link>
      {(pcr||routine) && <p><Link className="pi-inline-link" to="/resources/routine-inspection-vs-pcr">Compare inspection types <span aria-hidden="true">↗</span></Link></p>}
    </ServiceFeature>
    <ServiceSection id="service-process" band="delivery-and-preparation" eyebrow="How the service works" title={pcr ? 'From instruction to completed condition record.' : 'From instruction to an issued record.'}>
      <ServiceProcess steps={steps.map(([,title,copy])=>({title,copy}))}/>
      <div className="pi-service-preparation pi-introduction">
        <div><h3>Before the visit</h3><p>{editorial.preparation}</p><p>Confirm authorised access, relevant records, any restrictions and the intended outcome. Keep private entry codes out of public enquiries.</p></div>
        <div><h3>After the visit</h3><p>{editorial.distinction}</p><p>Any repair, specialist work or return attendance needs a separate decision and instruction.</p></div>
      </div>
    </ServiceSection>
    <ServiceSection id="service-guidance" band="guidance-and-related-services" neutral eyebrow="Common questions" title={'What to know before arranging this service.'}>
      <div className="pi-faq-layout"><div><h3>Your questions, answered.</h3><p>Find more guidance in the <Link to="/help-centre">Help Centre</Link>.</p></div><MarketingFaq questions={questions}/></div>
      {examples.length>0 && <><h3 className="pi-service-subheading">When this service can help.</h3><ServiceTiles items={examples.map((copy,i)=>({title:'Example '+(i+1),copy,icon:'report'}))}/><p className="mkt-section-footnote">Examples describe suitable requests, not guaranteed reports or unlimited attendance. Report format, photographic coverage, delivery and specialist work are confirmed for the accepted instruction.</p></>}
      {related.length>0 && <><h3 className="pi-service-subheading">Related property services.</h3><ServiceTiles items={related.map(r=>({title:r.name,copy:r.summary,href:'/services/'+r.id,action:'Explore '+r.name,image:heroImages[r.id]??'residential'}))}/><Link className="pi-inline-link" to="/services">All services <span aria-hidden="true">↗</span></Link></>}
    </ServiceSection>
    <ServiceCta band="booking-and-conversion" eyebrow="Booking, fees and availability"
      title={pcr ? 'Ready to arrange your Property Condition Report?' : 'Ready to arrange ' + s.name + '?'}
      copy="Choose a one-off instruction or access your existing authorised property workspace. A subscription is not required for a single eligible service."
      href={booking} label="See booking options" secondary={{label:'Request a quote',href:quote}}>
      <div className="pi-service-booking-terms">
        <p>Sign in for individual service prices or request a tailored quote. The accepted instruction confirms scope, fees, travel, urgency, authorised access, timing and any specialist extras. An enquiry does not reserve an appointment.</p>
        <p>Included services depend on existing approved entitlements and appointment availability. Creating a free account does not activate a paid subscription.</p>
        <p>{SERVICE_COVERAGE}</p>
      </div>
    </ServiceCta>
  </div>;
}
