import { redirectDocument, type LoaderFunctionArgs } from 'react-router';
import { runtimeContext } from '../../../../packages/database/context';
import { platformOrigin } from '../lib/public-listing-gateway.server';
const allowed=new Set(['/client','/signin','/open-home/check-in','/rental-application/recover']);
export function loader({request,context}:LoaderFunctionArgs){
 const env=context.get(runtimeContext).env as Record<string,string>,url=new URL(request.url);
 const path=url.pathname.replace(/\.data$/,'').replace(/\/$/,'');
 if(!allowed.has(path))throw new Response('Not found',{status:404});
 const target=platformOrigin(env.PLATFORM_ORIGIN,request.url);
 if(!target)throw new Response('The separate operational application is not configured for this preview.',{status:503,headers:{'X-Robots-Tag':'noindex, nofollow'}});
 return redirectDocument(new URL(path,target).href,302);
}
export default function PlatformHandoff(){return null;}
