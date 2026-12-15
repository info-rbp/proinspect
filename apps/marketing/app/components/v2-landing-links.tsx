import { useLocation } from 'react-router';
import { V2_LAUNCH_PAGES, v2LaunchChildren } from '../../../../packages/marketing/public-sitemap-v2';
import { editorialFor } from '../../../../packages/marketing/v2-editorial';
import { ServiceSection, ServiceTiles } from './service-page';
export function V2LandingLinks({preview}:{preview:boolean}){
 const pathname=useLocation().pathname.replace(/\/+$/,'')||'/';
 const page=V2_LAUNCH_PAGES.find(p=>p.mode==='existing'&&p.href===pathname&&v2LaunchChildren(p.ref).length>0);
 if(!page)return null;
 const children=v2LaunchChildren(page.ref).filter(p=>p.ref!=='2.11.1').filter(p=>preview||!V2_LAUNCH_PAGES.some(r=>r.mode==='review'&&r.path===p.href));
 if(!children.length)return null;
 return <ServiceSection eyebrow={page.title} title="Explore this section" neutral><ServiceTiles items={children.map(p=>({title:p.title,copy:editorialFor(p)?.lead??('Explore '+p.title+' and the existing information.'),href:p.href,action:'Explore '+p.title}))}/></ServiceSection>;
}
