import { EditorialHero } from '../components/editorial';
import { ServiceSection, ServiceTiles, ServiceFeature, ServiceProcess, ServiceCta } from '../components/service-page';
import { Link } from 'react-router';
import { seo } from '../lib/seo';
export const meta = () => seo('Co-Working', 'Explore Co-Working within ProInspect Co-Spaces.', '/co-spaces/co-working', { noindex: true });
export default function CoWorking() {
  return <>
    <EditorialHero eyebrow="Co-Spaces" title="Co-Working" image="co-working" intro="Explore possibilities for flexible working and shared facilities. Detailed services and availability remain under development." breadcrumbs={[{label:'Co-Spaces',to:'/co-spaces'},{label:'Co-Working'}]} primary={{label:'Discuss your requirements',to:'/contact'}} secondary={{label:'Explore Co-Spaces',to:'/co-spaces'}}/>
    <ServiceSection eyebrow="Shared working environments" title="Consider the possibilities for your space." neutral intro="These are areas for discussion, not available booking products.">
      <ServiceTiles items={[{title:'Shared facilities',copy:'Consider the layout, facilities and needs of potential users.',image:'co-working'},{title:'Property establishment',copy:'Discuss site suitability, permissions and establishment costs.',image:'innovation'},{title:'Ongoing care',copy:'Explore what a property-specific operating arrangement might need to cover.',image:'maintenance'}]}/>
    </ServiceSection>
    <ServiceFeature image="commercial" tone="deep" eyebrow="Your premises" title="Start with the space.">
      <p>Any property suitability, required permissions, costs and operating responsibilities need a property-specific assessment. No occupancy or financial return is guaranteed.</p>
      <Link className="pi-inline-link" to="/co-spaces">Explore other shared-space information <span aria-hidden="true">↗</span></Link>
    </ServiceFeature>
    <ServiceSection eyebrow="From concept to scope" title="Discuss the requirements before proceeding."><ServiceProcess steps={[{title:'Discuss',copy:'Tell us about the space and intended use.'},{title:'Assess',copy:'Identify suitability, required approvals and responsibilities.'},{title:'Review',copy:'Consider a proposed scope before any agreement.'}]}/></ServiceSection>
    <ServiceCta title="Explore your Co-Working requirements." copy="Co-Working remains introductory and enquiry-only. No new service, price or booking availability is represented."/>
  </>;
}
