import { RESIDENTIAL_COMMERCIAL_EDITORIAL } from './v2-editorial-residential-commercial.ts';
import { MODULAR_EDITORIAL } from './modular-vikal.ts';
import { OTHER_V2_EDITORIAL } from './v2-editorial-other.ts';
import { V2_PAGES, type V2Page } from './public-sitemap-v2.ts';
import type { V2Editorial } from './v2-editorial-types.ts';
export const V2_EDITORIAL: Readonly<Record<string,V2Editorial>> = {...RESIDENTIAL_COMMERCIAL_EDITORIAL,...OTHER_V2_EDITORIAL,...MODULAR_EDITORIAL,
 '7.6': {
   lead:'Explore the possibility of acquiring a modular home for your property and appointing ProInspect to support its rental, with net rental income contributing towards establishment costs over time.',
   activities:['Assess site suitability, approvals and intended rental use.','Obtain a complete project quotation and consider finance and operating costs.','Explore separate authorised leasing and property-care arrangements after lawful completion.'],
   outcome:'A proposed pathway from a suitable site and modular home acquisition to an established rental property, with project-specific feasibility and commercial terms still to be determined.',
   prepare:'Bring your property address, site plans, budget, intended use, existing finance and any available rental appraisal.',
   boundary:'Concept under development. Rental income may not cover acquisition, installation or financing costs. No guaranteed income, return, finance approval, management appointment, construction commitment or paid service is offered.',
 },
};
export function editorialFor(page:V2Page):V2Editorial|undefined {
 return V2_EDITORIAL[page.ref] ?? V2_EDITORIAL[V2_PAGES.find(p=>p.mode==='review'&&p.path===page.href)?.ref??''];
}
export const V2_RESOURCE_LINKS: Record<string,string[]> = {
 '4.2.3':['4.2.1','4.2.4','4.4.1','4.8.4'],
 '4.2.5':['4.2.2','4.6.1','4.6.1.1','4.6.1.5'],
 '4.5.2':['4.3','4.6.2','4.8.3'],
 '4.6.1.2':['4.2.2','4.8.3','4.6.1.8'],
 '4.8.3':['4.5','4.5.1','4.6','4.8.4'],
 '5.1':['2.5','2.5.1','2.5.3','5.2','5.3','5.4'],
 '5.5':['5.2','8.3'], '5.6':['8.1','8.3','5.2'],
 '7.2':['7.3','7.4'], '7.6':['7.2','7.3','2.11'],
 '8.1':['8.2','8.3','9.1','9.3','9.4','5.6'],
 '8.2':['2.2','2.2.2','8.1'], '8.3':['8.1','5.6'],
 '9.3':['9.1','8.2','9.4'], '9.4.1':['9.1','9.3','2.9.1.3'],
 '9.4.2':['3.3.2','9.1'], '9.4.3':['4.2','4.3','9.1'],
 '10.5':['10.2','10.3','10.4','10.6','10.7'],
 '11.2.1':['2.2','2.2.1','2.2.2','2.5','2.9','2.11'],
 '11.2.2':['3.1','3.2','3.6','3.7','3.9'],
 '11.2.3':['4.1','4.4','4.5','4.6','4.9'],
 '11.2.4':['5.1','5.2','5.5','5.6'],
 '11.2.5':['6.1','6.2','6.3','6.4'],
 '11.2.6':['7.1','7.2','7.3','7.4.1'],
 '11.2.7':['8.1','8.2','8.3','5.6'],
 '11.2.8':['9.1','9.3','9.4','8.1'],
 '11.2.9':['10.1','10.2','10.3','10.4','10.5','10.6','10.7'],
 '11.3.1':['2.2','2.4','2.5','2.9','2.11'],
 '11.3.2':['3.2','3.4','3.5','3.6','3.7'],
 '11.3.3':['4.2','4.4','4.5','4.6','4.7'],
 '11.3.4':['5.1','5.2','5.3','2.5.3'],
 '11.3.5':['6.1','6.2','6.3','6.4'],
 '11.3.6':['7.1','7.2','7.3','7.4','7.6'],
 '11.3.7':['8.1','8.2','9.1','9.4','2.9','5.6'],
};
