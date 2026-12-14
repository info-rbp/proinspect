import { redirect, type LoaderFunctionArgs } from 'react-router';
import { runtimeContext } from '../../../../packages/database/context';
import { V2_LAUNCH_ALIASES, v2LaunchReviewPath } from '../../../../packages/marketing/public-sitemap-v2';
export function loader({request,context}:LoaderFunctionArgs){
 const path=new URL(request.url).pathname.replace(/\.data$/,'').replace(/\/$/,'');
 const page=V2_LAUNCH_ALIASES.find(p=>p.path===path);
 if(!page||!page.href.startsWith('/')||page.href.startsWith('//'))throw new Response('Not found',{status:404});
 const env=context.get(runtimeContext).env as Record<string,string>;
 if(env.APP_ENV==='production'&&v2LaunchReviewPath(page.href))throw new Response('Not available',{status:404});
 return redirect(page.href,302);
}
export default function V2Alias(){return null;}
