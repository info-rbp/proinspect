import { useLocation } from 'react-router';
import { V2_PAGES, v2Children } from '../../../../packages/marketing/public-sitemap-v2';
import { editorialFor } from '../../../../packages/marketing/v2-editorial';
import { ServiceSection, ServiceTiles } from './service-page';
export function V2LandingLinks({preview}:{preview:boolean}){
 const {pathname}=useLocation();
 // The dedicated Modular landing renders its own complete section navigation.
 if(pathname.replace(/\/$/,'')==='/modular')return null;
 const page=V2_PAGES.find(p=>p.mode==='existing'&&p.href===pathname&&v2Children(p.ref).length>0);
 if(!page)return null;
 const children=v2Children(page.ref).filter(p=>preview||!V2_PAGES.some(r=>r.mode==='review'&&r.path===p.href));
 if(!children.length)return null;
 return <ServiceSection eyebrow={page.title} title="Explore this section" neutral><ServiceTiles items={children.map(p=>({title:p.title,copy:editorialFor(p)?.lead??('Explore '+p.title+' and the existing information.'),href:p.href,action:'Explore '+p.title}))}/></ServiceSection>;
}
