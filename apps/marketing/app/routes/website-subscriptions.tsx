import {Link,useLoaderData,type LoaderFunctionArgs,type MetaFunction} from 'react-router';
import {EditorialHero} from '../components/editorial';
import {WebsitePlanCards,WebsiteInclusions,WebsitePriceCalculator,WebsitePlanDisclosure,PlanPrice} from '../components/website-plans';
import {WEBSITE_PLANS,WEBSITE_PLAN_IDS,type WebsitePlanId} from '../../../../packages/marketing/website-plans';
import {seo} from '../lib/seo';
export function loader({params}:LoaderFunctionArgs){
 const topic=params.topic??'overview';
 if(params.topic!==undefined&&!['compare','calculator',...WEBSITE_PLAN_IDS].includes(topic))throw new Response('Not found',{status:404});
 return {topic};
}
export const meta:MetaFunction<typeof loader>=({loaderData:d})=>d?seo(d.topic==='overview'?'Subscriptions':d.topic==='compare'?'Compare Subscription Plans':d.topic==='calculator'?'Subscription Pricing Calculator':WEBSITE_PLANS[d.topic as WebsitePlanId].name+' Subscription','Explore fixed monthly property and accommodation subscriptions.','/subscriptions'+(d.topic==='overview'?'':'/'+d.topic),{noindex:true}):[];
export default function WebsiteSubscriptions(){
 const {topic}=useLoaderData<typeof loader>();
 const id=WEBSITE_PLAN_IDS.find(k=>k===topic);
 const title=id?WEBSITE_PLANS[id].name+' Subscription':topic==='compare'?'Compare Our Subscription Plans':topic==='calculator'?'Subscription Pricing Calculator':'Fixed Monthly Property Support';
 return <><EditorialHero eyebrow="ProInspect Subscriptions" title={title} intro={id?WEBSITE_PLANS[id].summary:'Choose the property or accommodation support that suits you. Clear recurring prices and defined service responsibilities.'} image={id==='co-living'?'co-living':'subscription-care'} primary={{label:'Explore pricing and inclusions',to:'#plan-content'}} secondary={{label:'Discuss your requirements',to:'/contact?topic=subscription'}}/>
 <section id="plan-content" className="mkt-section pi-editorial-section"><div className="site-container">
 {id?<><p className="eyebrow">Monthly subscription</p><h2>{WEBSITE_PLANS[id].basis}</h2><PlanPrice id={id}/><p>{WEBSITE_PLANS[id].summary}</p><WebsiteInclusions id={id}/></>:topic==='calculator'?<><h2>Calculate your monthly subscription.</h2><WebsitePriceCalculator/></>:topic==='compare'?<><h2>Compare the service categories.</h2><WebsitePlanCards/><WebsiteInclusions/></>:<><h2>Three ways to work with us.</h2><WebsitePlanCards/><p><Link to="/subscriptions/compare">Compare detailed inclusions</Link> · <Link to="/subscriptions/calculator">Calculate your subscription</Link></p><WebsiteInclusions/></>}
 <div className="pi-website-disclosure"><h2>Clear inclusions and responsibilities.</h2><WebsitePlanDisclosure/></div></div></section>
 <section className="mkt-final-cta"><div className="site-container mkt-cta-inner"><div><h2>Find the right support for your property.</h2><p>Request a proposal. No recurring charge starts through this website.</p></div><Link className="button mkt-button-light" to={'/contact?topic='+(id==='roomshare'?'roomshare':id==='co-living'?'co-living':'subscription')}>Contact Us</Link></div></section></>;
}
