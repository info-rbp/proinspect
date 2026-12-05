import { Link, Outlet, useLoaderData, useLocation, useRouteError, isRouteErrorResponse, type LoaderFunctionArgs } from 'react-router';
import { platformEnv } from '../../../../packages/database/context';
import { showPrelaunch } from '../lib/prelaunch';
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