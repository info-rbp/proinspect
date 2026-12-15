import { z } from 'zod';
import { isLeasingDemoListing } from '../../../../packages/marketing/leasing-presentation.ts';
export const HOSTED_MARKETING_ORIGIN='https://proinspect-website.delicate-dream-e4c9.workers.dev';
export const SANDBOX_PLATFORM_ORIGIN='https://proinspect-v3-staging.delicate-dream-e4c9.workers.dev';
/** Only the already-public residential listing fields may enter the marketing loader response. */
const listingSchema=z.object({
 id:z.string().regex(/^[a-zA-Z0-9_-]+$/),kind:z.literal('residential'),slug:z.string().regex(/^[a-z0-9-]+$/),title:z.string(),description:z.string().nullable().optional(),
 display_address:z.string(),suburb:z.string(),postcode:z.string(),price_cents:z.number().nonnegative().nullable(),price_period:z.string(),
 bedrooms:z.number().nullable(),bathrooms:z.number().nullable(),parking:z.number().nullable(),area_sqm:z.number().nullable(),available_from:z.string().nullable(),
 application_mode:z.string(),application_url:z.string().nullable(),photo_count:z.number().nonnegative(),inspection_count:z.number().nonnegative(),available_inspection_count:z.number().nonnegative(),next_inspection_at:z.string().nullable()
});
export type PublicMarketingListing=z.infer<typeof listingSchema>;
export function platformOrigin(value:string|undefined,requestUrl:string):URL|null{
 try{if(!value)return null;const u=new URL(value),request=new URL(requestUrl);const local=request.hostname==='localhost'||request.hostname==='127.0.0.1';
 if(request.origin===HOSTED_MARKETING_ORIGIN&&u.origin!==SANDBOX_PLATFORM_ORIGIN)return null;
 if(u.origin===request.origin||u.hostname.endsWith('.invalid')||u.username||u.password||u.pathname!=='/'||u.search||u.hash)return null;
 if(u.protocol!=='https:'&&!(local&&u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))return null;
 return u;}catch{return null;}
}
export async function fetchPublicMarketingListings(value:string|undefined,requestUrl:string,requestFetch:typeof fetch=fetch):Promise<PublicMarketingListing[]>{
 const origin=platformOrigin(value,requestUrl);
 if(!origin)throw Error('Public listing feed is not configured');
 const response=await requestFetch(new URL('/api/public/leasing',origin),{redirect:'manual',signal:AbortSignal.timeout(10000),headers:{Accept:'application/json'}});
 if(!response.ok)throw Error('Public listing feed unavailable');
 const envelope=z.object({listings:z.array(z.unknown()).max(1000)}).parse(await response.json());
 return envelope.listings.flatMap(raw=>{const result=listingSchema.safeParse(raw);return result.success&&!isLeasingDemoListing(result.data.id)?[result.data]:[];});
}
