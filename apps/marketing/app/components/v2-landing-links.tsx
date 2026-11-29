import { useLocation } from 'react-router';
import { V2_PAGES, v2Children } from '../../../../packages/marketing/public-sitemap-v2';
import { ServiceSection, ServiceTiles } from './service-page';
export function V2LandingLinks(){
 const {pathname}=useLocation();
 const page=V2_PAGES.find(p=>p.mode==='existing'&&p.href===pathname&&v2Children(p.ref).length>0);
 if(!page)return null;
 const children=v2Children(page.ref);
 return <ServiceSection eyebrow={page.title} title="Explore this section" neutral><ServiceTiles items={children.map(p=>({title:p.title,copy:p.mode==='review'?'Design review — details subject to approval.':'Explore existing information.',href:p.href,action:'Explore '+p.title}))}/></ServiceSection>;
}
