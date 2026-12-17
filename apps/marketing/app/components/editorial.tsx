import { Link, useLocation } from 'react-router';
import type { ReactNode } from 'react';
import { BrandImage, type BrandImageKey } from './brand-image';

const TOP_LEVEL_LANDING_PATHS = new Set([
  '/residential',
  '/commercial',
  '/co-spaces',
  '/maintenance',
  '/construction',
  '/modular',
  '/tenants',
  '/leasing',
  '/subscriptions',
  '/co-living',
  '/information',
]);

const CONTACT_HERO_ACTION = { label: 'Get In Contact Today', to: '/contact' };

export function EditorialHero({
  eyebrow,
  title,
  intro,
  image,
  primary,
  primaryClassName,
  secondary,
  home = false,
  breadcrumbs,
  benefit,
  qualification,
  band,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image: BrandImageKey;
  primary?: { label: string; to: string };
  primaryClassName?: string;
  secondary?: { label: string; to: string };
  home?: boolean;
  breadcrumbs?: readonly { label: string; to?: string }[];
  benefit?: string;
  qualification?: ReactNode;
  band?: string;
}) {
  const crumbItems = breadcrumbs ?? (eyebrow ? [{ label: eyebrow }] : []);
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const isTopLevelLanding = TOP_LEVEL_LANDING_PATHS.has(path);
  const useSingleAction = isTopLevelLanding || (home && path === '/');
  const primaryAction = useSingleAction && path !== '/leasing' ? CONTACT_HERO_ACTION : primary;
  const secondaryAction = useSingleAction ? undefined : secondary;

  return (
    <header data-public-band={band} className={'pi-editorial-hero' + (home ? ' pi-editorial-hero-home' : '') + (band === 'service-hero' ? ' pi-service-detail-hero' : '')}>
      <div className="site-container">
        {!home && !isTopLevelLanding && crumbItems.length > 0 && (
          <nav className="pi-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbItems.map((crumb, i) => (
              <span className="pi-breadcrumb-part" key={i}>
                <span aria-hidden="true">/</span>
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <div className="pi-editorial-hero-grid">
          <div className="pi-editorial-copy">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title.includes('\n') ? title.split('\n').map((line, i) => <span key={line}>{i > 0 && <br />}{line}</span>) : title}</h1>
            {benefit && <p className="pi-service-benefit">{benefit}</p>}
            {intro && <p className="pi-editorial-intro">{intro}</p>}
            {(primaryAction || secondaryAction) && (
              <div className="actions">
                {primaryAction && (
                  <Link className={primaryClassName ? `button ${primaryClassName}` : 'button'} to={primaryAction.to}>
                    {primaryAction.label}
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
                {secondaryAction && (
                  <Link className="pi-inline-link" to={secondaryAction.to}>
                    {secondaryAction.label}
                    <span aria-hidden="true">↗</span>
                  </Link>
                )}
              </div>
            )}
            {qualification && <p className="pi-service-qualification">{qualification}</p>}
          </div>
          <div className="pi-editorial-hero-image">
            <BrandImage name={image} priority />
          </div>
        </div>
      </div>
    </header>
  );
}

export function EditorialSteps(){
 const steps: Array<{title:string;copy:string;image:'residential'|'leasing'|'maintenance'}>=[
  {title:'Tell us what you need',copy:'Choose an inspection, maintenance visit or other property task, or tell us the outcome you have in mind.',image:'residential'},
  {title:'Agree the details',copy:'Confirm the authorised contact, service scope, lawful access, price and an available appointment where offered.',image:'maintenance'},
  {title:'Keep a useful record',copy:'Follow the instructed work and review issued documents in your authorised property workspace.',image:'leasing'},
 ];
 return <section className="mkt-section pi-editorial-section pi-neutral"><div className="site-container">
  <div className="pi-section-heading"><p className="eyebrow">A straightforward process</p><h2>Design With You In Mind.</h2></div>
  <ol className="pi-process-list pi-process-illustrated">{steps.map((item,i)=><li key={item.title}>
   <BrandImage name={item.image}/><span className="pi-step-number">0{i+1}</span><h3>{item.title}</h3><p>{item.copy}</p></li>)}</ol>
 </div></section>;
}
