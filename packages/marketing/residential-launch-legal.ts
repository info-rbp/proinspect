import { PUBLIC_LEGAL_DRAFTS, type PublicLegalKey } from './legal-drafts.ts';
import { SERVICE_SCOPE_SECTIONS } from './contractual-service-scopes.ts';
import { SERVICE_SEEDS } from '../service-catalogue/index.ts';

/** Editorial view for the independent residential website, never an approved contract.
 * The complete historical drafts and operative documents remain untouched.
 * No price, authority, scope limitation or publication approval is activated here.
 */
export function residentialLaunchLegalDraft(key:PublicLegalKey) {
 const draft=PUBLIC_LEGAL_DRAFTS[key];
 if(key==='service-scopes'){
  const schedules=SERVICE_SEEDS.flatMap((service,i):Array<[string,string]>=>service.sectors.includes('residential')?[[service.name+' — Residential',SERVICE_SCOPE_SECTIONS[i][1]]]:[]);
  const sections:Array<[string,string]>=[
   ['How these schedules operate','The accepted property, scope, approved price or subscription entitlement, lawful access and Work Order determine what is commissioned. This schedule does not supply a binding quote or confer statutory/licensed authority. Residential and Co-Living arrangements require separately agreed scopes.'],
   draft.sections[1],
   ...schedules
  ];
  return {...draft,intro:'Draft service scope guidance for the residential property services offered on this website. These explain proposed work, deliverables and key limitations; they do not publish or activate a price.',sections};
 }
 if(key==='terms'){
  const sections:Array<[string,string]>=draft.sections.map(([title,body]):[string,string]=>{
   if(title==='Service families and 23 service schedules')return ['Residential service schedules','The scope schedules at /service-scopes describe the residential inspection, maintenance, access and attendance services offered on this website. Co-Living and leasing support are subject to their agreed property-specific scope. Each service is limited to its confirmed property, purpose, service area and stated deliverable. A catalogue entry does not guarantee availability or a published fixed price.'];
   if(title==='Commercial and strata responsibilities')return ['Residential and Co-Living responsibilities','Tenancy, occupancy, rent, bond, statutory and financial decisions remain with the legally responsible landlord or authorised manager. Property support does not create a statutory appointment or authorise expenditure. Historical agreements and lawful obligations are unaffected.'];
   return [title,body];
  });
  return {...draft,sections};
 }
 if(key==='platform-terms')return {...draft,intro:'Proposed terms for ProInspect accounts, property records and authorised client, tenant, resident and Staff workspaces.'};
 return draft;
}
