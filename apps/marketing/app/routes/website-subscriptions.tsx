import {Link,useLoaderData,type LoaderFunctionArgs,type MetaFunction} from 'react-router';
import {EditorialHero} from '../components/editorial';
import {WebsitePlanCards,WebsiteInclusions,WebsitePriceCalculator,WebsitePlanDisclosure,PlanPrice} from '../components/website-plans';
import {WEBSITE_PLANS,WEBSITE_PLAN_IDS,type WebsitePlanId} from '../../../../packages/marketing/website-plans';
import {seo} from '../lib/seo';
export function loader({params,request}:LoaderFunctionArgs){
 const topic=params.topic??'overview';
 if(params.topic!==undefined&&!['compare','calculator',...WEBSITE_PLAN_IDS].includes(topic))throw new Response('Not found',{status:404});
 const requested=new URL(request.url).searchParams.get('plan');
 const initial=WEBSITE_PLAN_IDS.find(k=>k===requested)??'co-living';
 return {topic,initial};
}
export const meta:MetaFunction<typeof loader>=({loaderData:d})=>d?seo(d.topic==='overview'?'Subscriptions':d.topic==='compare'?'Compare Subscription Plans':d.topic==='calculator'?'Subscription Pricing Calculator':WEBSITE_PLANS[d.topic as WebsitePlanId].name+' Subscription','Explore fixed monthly property and accommodation subscriptions.','/subscriptions'+(d.topic==='overview'?'':'/'+d.topic),{noindex:true}):[];
export default function WebsiteSubscriptions(){
 const {topic,initial}=useLoaderData<typeof loader>();
 const id=WEBSITE_PLAN_IDS.find(k=>k===topic);
 const title=id?WEBSITE_PLANS[id].name+' Subscription':topic==='compare'?'Compare Our Subscription Plans':topic==='calculator'?'Subscription Pricing Calculator':'Fixed Monthly Property Support';
 return <><EditorialHero eyebrow="ProInspect Subscriptions" title={title} intro={id?WEBSITE_PLANS[id].summary:'Choose the property or accommodation support that suits you. Clear recurring prices and defined service responsibilities.'} image={id==='co-living'?'co-living':'subscription-care'} breadcrumbs={topic==='overview'?[{label:'Subscriptions'}]:[{label:'Subscriptions',to:'/subscriptions'},{label:title}]} primary={{label:topic==='calculator'?'Calculate your fee':topic==='compare'?'Compare service inclusions':'Explore pricing and inclusions',to:'#plan-content'}} secondary={{label:'Discuss your requirements',to:'/contact?topic=subscription'}}/>
 <section id="plan-content" className="mkt-section pi-editorial-section"><div className="site-container">
 <nav className="pi-plan-page-nav" aria-label="Subscription pages">{[{label:'All plans',to:'/subscriptions',key:'overview'},{label:'Compare inclusions',to:'/subscriptions/compare',key:'compare'},{label:'Pricing calculator',to:'/subscriptions/calculator'+(id?'?plan='+id:''),key:'calculator'}].map(link=><Link key={link.key} to={link.to} aria-current={topic===link.key?'page':undefined}>{link.label}</Link>)}</nav>
 {id?<><p className="eyebrow">Monthly subscription</p><h2>{WEBSITE_PLANS[id].basis}</h2><PlanPrice id={id}/><p>{WEBSITE_PLANS[id].summary}</p><div className="pi-roomshare-quick-actions"><Link className="button secondary" to={'/subscriptions/calculator?plan='+id}>Calculate this plan</Link><Link className="pi-inline-link" to="/subscriptions/compare">Compare other plans</Link></div><WebsiteInclusions id={id}/></>:topic==='calculator'?<><h2>Calculate your monthly subscription.</h2><WebsitePriceCalculator key={initial} initial={initial}/></>:topic==='compare'?<><h2>Compare the service categories.</h2><WebsitePlanCards/><WebsiteInclusions/></>:<><h2>Three ways to work with us.</h2><WebsitePlanCards/><div className="pi-subscription-next"><div><h3>Compare what each plan covers</h3><p>See which property, placement, maintenance and household responsibilities are included in the agreed scope.</p><Link className="button secondary" to="/subscriptions/compare">Compare detailed inclusions</Link></div><div><h3>Work out your monthly fee</h3><p>Choose a plan and enter your managed room count to view weekly equivalents, monthly and annual totals.</p><Link className="button secondary" to="/subscriptions/calculator">Calculate your subscription</Link></div></div></>}
 <div className="pi-website-disclosure"><h2>Clear inclusions and responsibilities.</h2><WebsitePlanDisclosure/></div></div></section>
 <section className="mkt-final-cta"><div className="site-container mkt-cta-inner"><div><h2>Find the right support for your property.</h2><p>Request a proposal. No recurring charge starts through this website.</p></div><Link className="button mkt-button-light" to={'/contact?topic='+(id==='roomshare'?'roomshare':id==='co-living'?'co-living':'subscription')}>Contact Us</Link></div></section></>;
}
