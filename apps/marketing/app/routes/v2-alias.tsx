import { MODULAR_ENQUIRY_ALIAS } from '../../../../packages/marketing/modular-release';
import { redirect, type LoaderFunctionArgs } from 'react-router';
import { runtimeContext } from '../../../../packages/database/context';
import { V2_ALIASES, V2_LAUNCH_ALIASES, v2LaunchReviewPath } from '../../../../packages/marketing/public-sitemap-v2';
export function loader({request,context}:LoaderFunctionArgs){
 const path=new URL(request.url).pathname.replace(/\.data$/,'').replace(/\/$/,'');
 const env=context.get(runtimeContext).env as Record<string,unknown>;
 const aliases=Boolean(env.DB)&&env.APP_ENV!=='production'&&path===MODULAR_ENQUIRY_ALIAS?V2_ALIASES:V2_LAUNCH_ALIASES;
 const page=aliases.find(p=>p.path===path);
 if(!page||!page.href.startsWith('/')||page.href.startsWith('//'))throw new Response('Not found',{status:404});
 if(env.APP_ENV==='production'&&v2LaunchReviewPath(page.href))throw new Response('Not available',{status:404});
 return redirect(page.href,302);
}
export default function V2Alias(){return null;}
