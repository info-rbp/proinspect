import { Link, Outlet, useLoaderData, useLocation, useRouteError, isRouteErrorResponse, type LoaderFunctionArgs } from 'react-router';
import { platformEnv } from '../../../../packages/database/context';
import { showPrelaunch } from '../lib/prelaunch';
import './prelaunch.css';
import { MarketingHeader, MarketingFooter } from '../../../marketing/app/components/site-chrome';

/** The public marketing chrome is displayed inside the authenticated app's SSR root. */
export function loader({ request, context }: LoaderFunctionArgs) {
  // Empty base ensures every customer link stays on the currently visited
  // origin, including workers.dev until the canonical domain is connected.
  return { appOrigin: '', prelaunch: showPrelaunch(request, platformEnv(context).APP_ENV) };
}

export default function PublicLayout() {
  const { appOrigin, prelaunch } = useLoaderData<typeof loader>();
  const { pathname } = useLocation();
  if (prelaunch && pathname === '/') return <Outlet context={{ appOrigin }} />;
  // Privacy, legal notices and existing direct operational journeys must not expose the full marketing navigation during prelaunch.
  if (prelaunch) return <div className="pl-site"><header className="pl-header"><div className="pl-wrap pl-header-inner"><Link to="/" className="pl-brand" aria-label="ProInspect home">ProInspect<span>PROPERTY SERVICES</span></Link><a href="/#register" className="pl-button pl-light">Register Your Interest</a></div></header><main id="main" tabIndex={-1}><Outlet context={{ appOrigin }}/></main><footer className="pl-footer"><div className="pl-wrap"><Link to="/" className="pl-brand">ProInspect<span>PROPERTY SERVICES</span></Link><p>Launching January 2027 · <a href="mailto:info@proinspect.systems">info@proinspect.systems</a></p><Link to="/privacy">Privacy information</Link></div></footer></div>;
  return (
    <>
      <MarketingHeader appOrigin={appOrigin} />
      <main id="main" tabIndex={-1}>
        <Outlet context={{ appOrigin }} />
      </main>
      <MarketingFooter appOrigin={appOrigin} />
    </>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  return (
    <main id="main" className="site section">
      <div className="site-container prose">
        <h1>{isRouteErrorResponse(error) && error.status === 404 ? 'Page not found' : 'This page is unavailable'}</h1>
        <p>Return to the service catalogue to find the right property service.</p>
        <Link className="button" to="/services">Explore services</Link>
      </div>
    </main>
  );
}