import {Link,useLoaderData,type LoaderFunctionArgs,type MetaFunction} from 'react-router';
import {EditorialHero} from '../components/editorial';
import {BrandImage} from '../components/brand-image';
import {WebsiteIncomeCalculator,WebsiteInclusions,WebsitePlanDisclosure,PlanPrice} from '../components/website-plans';
import {ROOMSHARE_GUIDES,ROOMSHARE_LINKS} from '../../../../packages/marketing/roomshare-hub';
import {seo} from '../lib/seo';
export function loader({params}:LoaderFunctionArgs){
 const topic=params.topic??'overview';
 if(params.topic!==undefined&&!Object.hasOwn(ROOMSHARE_GUIDES,topic))throw new Response('Not found',{status:404});
 return {topic};
}
export const meta:MetaFunction<typeof loader>=({loaderData:d})=>d?seo(d.topic==='overview'?'RoomShare — Share Your Home':ROOMSHARE_LINKS.find(x=>x.slug===d.topic)?.title??'RoomShare','Resident placement and accommodation administration for owner-occupied homes.','/roomshare'+(d.topic==='overview'?'':'/'+d.topic),{noindex:true,type:'Service'}):[];
export default function RoomShare(){
 const {topic}=useLoaderData<typeof loader>(),overview=topic==='overview',guide=ROOMSHARE_GUIDES[topic];
 const title=overview?'Make more of your home.':ROOMSHARE_LINKS.find(x=>x.slug===topic)?.title??'RoomShare';
 return <><EditorialHero eyebrow="ProInspect RoomShare" title={title} intro={overview?'Make use of spare bedrooms with professional resident placement and ongoing accommodation support, while you retain control of your home.':guide.intro} image="residential" primary={{label:overview?'Explore RoomShare':'Explore this guide',to:'#roomshare-content'}} secondary={{label:'Discuss your home',to:'/contact?topic=roomshare'}}/>
 <section id="roomshare-content" className="mkt-section pi-editorial-section"><div className="site-container">
 {overview?<><div className="pi-introduction"><div><p className="eyebrow">For homeowners</p><h2>Your home. Your household.</h2></div><div><p>RoomShare helps homeowners find a suitable resident, establish an appropriate agreement and manage the ongoing administration. You make the final lawful resident selection and manage everyday household life.</p><PlanPrice id="roomshare"/><Link className="button secondary" to="/subscriptions/roomshare">Explore the RoomShare subscription</Link></div></div><div className="pi-website-guide-grid">{ROOMSHARE_LINKS.map((x,i)=><article key={x.slug} className="pi-property-card"><div className="pi-home-card-media"><BrandImage name={i%2?'residential':'co-living'}/></div><div className="pi-home-card-body"><h3>{x.title}</h3><p>{x.copy}</p><Link to={x.href} className="pi-inline-link">Explore {x.title}</Link></div></article>)}</div></>:<><h2>{title}</h2>{guide.sections.map(([heading,copy])=><article key={heading} className="pi-website-guide"><h3>{heading}</h3><p>{copy}</p></article>)}</>}
 {topic==='pricing'&&<><h2>Illustrative RoomShare income calculator.</h2><WebsiteIncomeCalculator plan="roomshare"/></>}
 {topic==='inclusions'&&<WebsiteInclusions id="roomshare"/>}
 <div className="pi-website-disclosure"><h2>Before you get started</h2><WebsitePlanDisclosure/></div>
 {!overview&&<p><Link to="/roomshare">RoomShare overview</Link> · <Link to="/roomshare/pricing">Pricing and potential income</Link> · <Link to="/roomshare/inclusions">Service inclusions</Link></p>}
 </div></section><section className="mkt-final-cta"><div className="site-container mkt-cta-inner"><div><h2>Could RoomShare suit your home?</h2><p>Tell us about your household and spare rooms. We will discuss the appropriate next steps.</p></div><Link className="button mkt-button-light" to="/contact?topic=roomshare">Get Started</Link></div></section></>;
}
