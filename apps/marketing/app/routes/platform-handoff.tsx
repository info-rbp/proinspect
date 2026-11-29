import { redirect, type LoaderFunctionArgs } from 'react-router';
import { runtimeContext } from '../../../../packages/database/context';
export function loader({request,context}:LoaderFunctionArgs){
 const env=context.get(runtimeContext).env as Record<string,string>;
 const url=new URL(request.url);
 const target=env.PLATFORM_ORIGIN;
 if(!target || target.endsWith('.invalid') || new URL(target).origin===url.origin) throw new Response('The property detail service is not configured for this preview.',{status:503});
 if(!/^\/properties-for-lease\/residential\/[a-z0-9-]+$/.test(url.pathname))throw new Response('Not found',{status:404});
 return redirect(new URL(url.pathname+url.search,target).href,302);
}
export default function PlatformHandoff(){return null;}
