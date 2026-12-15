import {Link,useLoaderData,type LoaderFunctionArgs,type MetaFunction} from 'react-router';
import {EditorialHero} from '../components/editorial';
import {WebsiteIncomeCalculator,WebsiteInclusions,WebsitePlanDisclosure,PlanPrice} from '../components/website-plans';
import {ROOMSHARE_GUIDES,ROOMSHARE_LINKS} from '../../../../packages/marketing/roomshare-hub';
import {seo} from '../lib/seo';
export function loader({params}:LoaderFunctionArgs){
 const topic=params.topic??'overview';
 if(params.topic!==undefined&&!Object.hasOwn(ROOMSHARE_GUIDES,topic))throw new Response('Not found',{status:404});
 return {topic};
}
export const meta:MetaFunction<typeof loader>=({loaderData:d})=>d?seo(d.topic==='overview'?'RoomShare — Share Your Home':ROOMSHARE_LINKS.find(x=>x.slug===d.topic)?.title??'RoomShare','Resident placement and accommodation administration for owner-occupied homes.','/roomshare'+(d.topic==='overview'?'':'/'+d.topic),{noindex:true,type:'Service'}):[];
const guideGroups=[
 {title:'Decide if RoomShare suits you',topics:['how-it-works','eligibility','boarding-and-lodging']},
 {title:'Prepare your home and welcome a resident',topics:['preparing-your-home','resident-placement','homeowner-responsibilities']},
 {title:'Understand the service and costs',topics:['inclusions','pricing','faqs','get-started']},
] as const;
function RoomShareGuideDirectory({current}:{current?:string}){
 return <nav className="pi-guide-directory" aria-label="RoomShare guides"><h2>{current?'More RoomShare guidance':'Your guide to sharing your home'}</h2><div className="pi-guide-directory-grid">{guideGroups.map(group=><section key={group.title} className="pi-guide-directory-group"><h3>{group.title}</h3><ul>{group.topics.map(slug=>{const item=ROOMSHARE_LINKS.find(x=>x.slug===slug)!;return <li key={slug}><Link to={item.href} aria-current={current===slug?'page':undefined}><strong>{item.title}</strong><span>{item.copy}</span></Link></li>;})}</ul></section>)}</div></nav>;
}
export default function RoomShare(){
 const {topic}=useLoaderData<typeof loader>(),overview=topic==='overview',guide=ROOMSHARE_GUIDES[topic];
 const title=overview?'Make more of your home.':ROOMSHARE_LINKS.find(x=>x.slug===topic)?.title??'RoomShare';
 return <><EditorialHero eyebrow="ProInspect RoomShare" title={title} intro={overview?'Make use of spare bedrooms with professional resident placement and ongoing accommodation support, while you retain control of your home.':guide.intro} image="residential" breadcrumbs={overview?[{label:'RoomShare'}]:[{label:'RoomShare',to:'/roomshare'},{label:title}]} primary={{label:overview?'See how RoomShare works':'Read the guide',to:overview?'/roomshare/how-it-works':'#roomshare-content'}} secondary={{label:'Discuss your home',to:'/contact?topic=roomshare'}}/>
 <section id="roomshare-content" className="mkt-section pi-editorial-section"><div className="site-container">
 {overview?<><div className="pi-introduction"><div><p className="eyebrow">For homeowners</p><h2>Your home. Your household.</h2></div><div><p>RoomShare helps homeowners find a suitable resident, establish an appropriate agreement and manage the ongoing administration. You make the final lawful resident selection and manage everyday household life.</p><PlanPrice id="roomshare"/><Link className="button secondary" to="/subscriptions/roomshare">Explore the RoomShare subscription</Link></div></div><div className="pi-roomshare-quick-actions"><Link className="button secondary" to="/roomshare/pricing">Estimate your room income</Link><Link className="pi-inline-link" to="/roomshare/inclusions">Check service inclusions</Link></div><RoomShareGuideDirectory/></>:<><h2>{title}</h2>{guide.sections.map(([heading,copy])=><article key={heading} className="pi-website-guide"><h3>{heading}</h3><p>{copy}</p></article>)}</>}
 {topic==='pricing'&&<><h2>Illustrative RoomShare income calculator.</h2><WebsiteIncomeCalculator plan="roomshare"/></>}
 {topic==='inclusions'&&<WebsiteInclusions id="roomshare"/>}
 <div className="pi-website-disclosure"><h2>Before you get started</h2><WebsitePlanDisclosure/></div>
 {!overview&&<><p><Link className="pi-inline-link" to="/roomshare">Return to RoomShare overview</Link></p><RoomShareGuideDirectory current={topic}/></>}
 </div></section><section className="mkt-final-cta"><div className="site-container mkt-cta-inner"><div><h2>Could RoomShare suit your home?</h2><p>Tell us about your household and spare rooms. We will discuss the appropriate next steps.</p></div><Link className="button mkt-button-light" to="/contact?topic=roomshare">Get Started</Link></div></section></>;
}
