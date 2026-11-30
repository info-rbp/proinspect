import type { V2Editorial } from './v2-editorial-types.ts';

export type ModularDesign = {
  ref: string;
  name: string;
  source: string;
  summary: string;
  layout: string;
  bathrooms?: number;
  area?: number;
  dimensions?: string;
  features: string[];
  status: 'standard' | 'coming-soon' | 'bespoke';
};

const supplier = 'https://www.vikalmodular.com.au/';
export const MODULAR_SOURCE_DATE = '2026-11-30';
export const MODULAR_DESIGNS: readonly ModularDesign[] = [
  {
    ref: '7.2.1', name: 'Baronia Display', source: supplier + 'baronia-coming-soon/',
    summary: 'A compact studio that makes everyday living and sleeping share the same flexible floor space.',
    layout: 'Studio', bathrooms: 1, area: 30, status: 'coming-soon',
    features: ['Open-plan studio with a fold-away bed', 'Central service core bringing the kitchen, bathroom and laundry together', 'Upgraded fixtures and finishes proposed for the display model'],
  },
  {
    ref: '7.2.2', name: 'Petunia', source: supplier + 'petunia/',
    summary: 'A one-bedroom dwelling for independent living or extra accommodation on a suitable property.',
    layout: '1 bedroom', bathrooms: 1, area: 38.7, dimensions: '10.75 m frontage × 3.6 m depth', status: 'standard',
    features: ['Combined kitchen, dining and lounge with a single-sided galley kitchen', 'Bathroom positioned between the bedroom and living area', 'Concealed laundry space and a choice of exterior cladding'],
  },
  {
    ref: '7.2.3', name: 'Swan River Daisy', source: supplier + 'swan-river-daisy/',
    summary: 'A two-bedroom ancillary dwelling with bedrooms at opposite ends of the living space.',
    layout: '2 bedrooms', bathrooms: 1, area: 65.1, dimensions: '15.5 m frontage × 4.2 m depth', status: 'standard',
    features: ['Generously sized bedrooms suited to guests or family', 'Central living area with alternative galley, corner or U-shaped kitchen configurations', 'Concealed laundry and selectable exterior finishes'],
  },
  {
    ref: '7.2.4', name: 'Iris Retreat', source: supplier + 'iris-retreat/',
    summary: 'A two-module three-bedroom home developed for relaxed country living and adaptable for year-round use.',
    layout: '3 bedrooms', bathrooms: 1, area: 100, dimensions: '7.92 m frontage × 12.66 m depth', status: 'standard',
    features: ['Open-plan kitchen and living zone', 'Separate toilet and dedicated laundry', 'Optional 2.5 m living-module extension adding approximately 20 m², subject to design'],
  },
  {
    ref: '7.2.5', name: 'Grasslands', source: supplier + 'grasslands/',
    summary: 'A two-module design arranged around an outdoor gathering area, combining private rooms with flexible shared spaces.',
    layout: '3 bedrooms', bathrooms: 2, area: 104, dimensions: '12.2 m frontage × 15 m depth', status: 'standard',
    features: ['Main module with kitchen, dining, lounge and separate laundry', 'Two bathrooms and an outdoor space between the modules', 'Optional connecting deck or independent access to a bedroom used as a home office'],
  },
  {
    ref: '7.2.6', name: 'Banksia', source: supplier + 'banksia/',
    summary: 'A family-sized home formed from two staggered modules with bedrooms grouped at either end.',
    layout: '4 bedrooms', bathrooms: 2, area: 130, dimensions: '8.4 m frontage × 17 m depth', status: 'standard',
    features: ['Central kitchen, dining and living hub separating bedroom wings', 'Dedicated laundry and bathrooms accessible from different parts of the home', 'Optional front and rear decks and external access to a bedroom for home-office use'],
  },
  {
    ref: '7.2.7', name: 'Avon Range', source: supplier + 'avon-range/',
    summary: 'A three-module U-shaped home centred on a sheltered outdoor entertainment space.',
    layout: '4 bedrooms', bathrooms: 2, area: 176, dimensions: '22.4 m frontage × 14 m depth', status: 'standard',
    features: ['Central kitchen and two living areas with access to the courtyard', 'Three bedrooms in one wing and a master suite in the other', 'Alternative smaller two-module configuration may allow later expansion, subject to design and approvals'],
  },
  {
    ref: '7.2.8', name: 'Farmhouse', source: supplier + 'farmhouse/',
    summary: 'A spacious rural-inspired three-wing home arranged to capture views and embrace a central alfresco area.',
    layout: '4 bedrooms', bathrooms: 2, area: 216, status: 'standard',
    features: ['Private master wing with ensuite and walk-through laundry', 'Central galley kitchen, generous glazing and living room with bifold doors', 'Three-bedroom family wing and a courtyard adaptable to outdoor living; optional decking, windows and storage'],
  },
  {
    ref: '7.2.9', name: 'Custom Designed Homes', source: supplier + 'custom-designed-homes/',
    summary: 'A bespoke design developed around the intended use, site, budget, transport constraints and personal preferences.',
    layout: 'Custom layout', status: 'bespoke',
    features: ['Define room requirements, style and use with the design team', 'Review module joins, access, site services and transport limitations before manufacture', 'Select finishes and discuss energy-efficient options and site-specific approvals'],
  },
];

export const MODULAR_PROCESS = [
  {title: 'Consultation', copy: 'Discuss your property, preferred layout, intended use, budget and options. Vikal can prepare an initial estimate for a defined scope.'},
  {title: 'Design and drafting', copy: 'Develop plans, selections and a detailed proposal with Vikal. Confirm the applicable design fee, site responsibilities and required approvals before the build proceeds.'},
  {title: 'Manufacture', copy: 'Following the necessary approvals, agreed contract conditions and accepted drawings, Vikal manufactures the modules off-site. The programme is project-specific and a factory inspection can be arranged.'},
  {title: 'Transport', copy: 'Confirm the delivery route, site access, transport provider and unloading arrangements. Vikal can assist with delivery or work with a nominated carrier.'},
  {title: 'Installation and handover', copy: 'Agree whether Vikal or another qualified provider will install the home. Confirm service connections, site readiness, completion documentation and handover before occupation.'},
] as const;

export const MODULAR_PERMIT_STEPS = [
  {title:'Check the site',copy:'Establish the intended use, planning requirements, site constraints and applicable permit authority.'},
  {title:'Prepare documents',copy:'Work with the responsible builder and qualified practitioners on plans, site layout, title information and relevant insurance or design compliance documentation.'},
  {title:'Obtain approvals',copy:'Confirm the applicable permit application with the local authority, including BA1 or BA2 where appropriate. Obtain required approvals before manufacture or work proceeds under the agreed project programme.'},
] as const;

export const MODULAR_SOURCES: Readonly<Record<string, readonly {label:string;url:string}[]>> = {
  '7.1': [{label:'Vikal Modular — builder and manufacturing approach',url:supplier+'about-us/'}],
  '7.2': [{label:'Vikal Modular — complete design range',url:supplier+'our-designs/'}],
  '7.3': [{label:'Vikal Modular — construction process',url:supplier+'the-vikal-modular-process/'}],
  '7.4': [{label:'Vikal Modular — architecture, design and finishes',url:supplier+'architecture-and-design/'}],
  '7.4.1': [{label:'Vikal Modular — permit preparation',url:supplier+'building-permit-application/'},{label:'WA Building and Energy — current building approval forms',url:'https://www.wa.gov.au/organisation/building-and-energy/building-approvals'}],
  '7.5': [{label:'Vikal Modular — builder capabilities',url:supplier+'about-us/'}],
};

const boundary = 'ProInspect is not the builder. Vikal must confirm the current design, scope, availability, project quotation and building arrangements. No building contract or payment is established by an enquiry.';
export const MODULAR_EDITORIAL: Readonly<Record<string,V2Editorial>> = {
  '7.1': {
    lead:'Explore a different way to establish a home: modules manufactured at Vikal’s Bibra Lake facility, transported to the property and installed under an agreed project scope.',
    activities:['Choose a standard or individually drafted home design.','Review the site, delivery access, foundations and utility connections before ordering.','Explore separate living for relatives, a principal home or holiday accommodation, where lawful and suitable.','Discuss future relocation feasibility with Vikal if needed.'],
    outcome:'Understand how off-site manufacturing may reduce work on the final site and how it fits the proposed property use.',
    prepare:'Bring the location, intended occupancy, land information and preferred layout.',
    boundary,
  },
  '7.2': {
    lead:'Compare Vikal Modular’s published home range, from a compact studio to larger multi-module family homes and bespoke designs.',
    activities:['Compare bedrooms, bathrooms, indicative floor area and layout.','Consider available site area, setbacks, access, intended use and service connections.','Request a project-specific design discussion and quotation rather than relying on a catalogue price.'],
    outcome:'A shortlist of suitable designs to discuss with ProInspect and Vikal.',
    prepare:'Bring the intended use, location, room requirements and budget.',
    boundary,
  },
  '7.3': {
    lead:'Follow Vikal’s five-stage build journey, from initial consultation through design, manufacture, transport and installation.',
    activities:MODULAR_PROCESS.map(s=>s.copy),
    outcome:'Understand the responsibilities, approvals and scope that need to be agreed at each stage.',
    prepare:'Bring a site address or plan, your preferred design, desired time frame and budget. Confirm who handles permits, earthworks, utilities and delivery.',
    boundary:'Vikal’s design fee, transport and installation arrangements, lead times and payment milestones must be confirmed in the project proposal. ProInspect does not undertake or certify construction.',
  },
  '7.4': {
    lead:'Explore the practical decisions that shape a modular home: finishes, site suitability, energy performance and location-specific technical requirements.',
    activities:['Simply Standard: Vikal’s baseline interior inclusions, rather than an unfinished shell; confirm the exact product schedule.','Premium Package: additional cabinetry, appliances and storage options for a more complete interior.','Custom Superior: expanded finish and equipment choices, with upgrades quoted individually.','Discuss wind region and bushfire exposure with Vikal; engineering and compliance requirements depend on the site and design.','Review glazing, insulation, solar and off-grid options with the design team, along with transport, site access and connections.'],
    outcome:'Select finishes and performance priorities for a project-specific scope, rather than assuming every upgrade is included.',
    prepare:'Bring preferred materials, site constraints and any available wind or bushfire assessment.',
    boundary:'Finishes, upgrades, compliance and energy performance are subject to Vikal’s project-specific specification; no universal performance or certification is implied.',
  },
  '7.4.1': {
    lead:'Plan the building approval pathway before committing to manufacture or installation. The responsible builder and relevant permit authority must establish the requirements for the actual site.',
    activities:MODULAR_PERMIT_STEPS.map(s=>s.copy),
    outcome:'A project-specific approvals checklist and identified responsible parties.',
    prepare:'Collect site and title details, proposed plans and placement, builder or owner-builder information and insurance or compliance documents where required. Confirm planning and building approvals separately.',
    boundary:'This is general guidance, not a permit application, approved plan or certification. Use the current WA forms and the applicable local authority’s requirements.',
  },
  '7.5': {
    lead:'ProInspect’s proposed modular offering connects customers with Vikal Modular’s design and building capabilities and with relevant property services after completion.',
    activities:['Discuss your property and shortlist suitable Vikal designs through ProInspect.','Refer project-specific design, approvals, construction scope and quotations to Vikal and other responsible qualified providers.','Agree any separately authorised ProInspect inspection, maintenance or leasing support only where eligible and available.','Keep handover records, construction warranties and ongoing property obligations distinct.'],
    outcome:'A clear pathway from modular home enquiries to appropriate ongoing property services without confusing builder and property-service responsibilities.',
    prepare:'Tell us about the property, the intended use and any existing management arrangements.',
    boundary:'The partnership and commercial arrangements remain subject to confirmation and publication acceptance. ProInspect is not the builder and does not issue construction approvals, building warranties or financing.',
  },
  ...Object.fromEntries(MODULAR_DESIGNS.map(m=>[m.ref,{
    lead:m.summary,
    activities:m.features,
    outcome:m.status==='coming-soon'?'A preliminary understanding of the display concept while Vikal finalises specifications.':m.status==='bespoke'?'A design brief ready for Vikal’s consultation and drafting process.':'A shortlist-ready understanding of the model and its possible adaptations.',
    prepare:m.status==='bespoke'?'Prepare your intended use, preferred rooms and style, land or site survey, access constraints, approximate budget, timing, finish and energy preferences, service connections and any existing plans.':'Bring a site address or plan, your intended use, required rooms, site access information and budget.',
    boundary:m.status==='coming-soon'?'The supplier lists this concept as coming soon; its dimensions, final specification, availability and price require confirmation. '+boundary:boundary,
  }])),
};

export function modularDesign(ref:string) { return MODULAR_DESIGNS.find(m=>m.ref===ref); }
export function modularDesignPath(m:ModularDesign) {
  const slugs:Record<string,string> = {'7.2.1':'baronia-display','7.2.2':'petunia','7.2.3':'swan-river-daisy','7.2.4':'iris-retreat','7.2.5':'grasslands','7.2.6':'banksia','7.2.7':'avon-range','7.2.8':'farmhouse','7.2.9':'custom-designed-homes'};
  return '/modular/modular-designs/'+slugs[m.ref];
}
export function modularDesignFacts(m:ModularDesign) {
  return [m.layout, m.bathrooms===undefined?'Custom bathrooms':m.bathrooms+' bathroom'+(m.bathrooms===1?'':'s'), m.area===undefined?'Project-specific area':m.area+' m²'+(m.status==='coming-soon'?' (provisional)':'')].join(' · ');
}
