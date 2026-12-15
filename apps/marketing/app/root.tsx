import { isWebsiteArchivedPath } from '../../../packages/marketing/website-navigation';
import { v2EditorialPath, v2LaunchReviewPath } from '../../../packages/marketing/public-sitemap-v2';
import { residentialPublicResponse } from '../../../packages/domain/residential-policy';
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
  useLoaderData,
  type LoaderFunctionArgs,
  useRouteError,
  isRouteErrorResponse,
} from 'react-router';
import { runtimeContext } from '../../../packages/database/context';
import '../../../packages/ui/styles.css';
import '../../../packages/ui/marketing-nav.css';
import '../../../packages/ui/marketing-redesign.css';
import '../../../packages/ui/marketing-home-focus.css';
import '../../../packages/ui/marketing-public-refresh.css';
import '../../../packages/ui/marketing-editorial-20261121.css';
import '../../../packages/ui/marketing-rebuild-nav.css';
import '../../../packages/ui/marketing-rebuild-home.css';
import '../../../packages/ui/marketing-service-pages.css';
import '../../../packages/ui/marketing-website-plans.css';
import '../../../packages/ui/leasing.css';
import '../../../packages/ui/rental-application.css';
import '../../../packages/ui/rental-print.css';
import '../../../packages/ui/open-home.css';
import { V2LandingLinks } from './components/v2-landing-links';
import { MarketingHeader, MarketingFooter } from './components/site-chrome';
import { platformOrigin } from './lib/public-listing-gateway.server';
export function loader({ request, context }: LoaderFunctionArgs) {
  const env = context.get(runtimeContext).env as Record<string, string>;
  const path = new URL(request.url).pathname.replace(/\.data$/, '').replace(/\/$/, '');
  if (['GET','HEAD'].includes(request.method) && isWebsiteArchivedPath(path)) throw new Response('Not found',{status:404});
  const editorialPreview = env.APP_ENV !== 'production' && ['GET','HEAD'].includes(request.method) && (v2EditorialPath(path)||v2LaunchReviewPath(path));
  const retired = editorialPreview ? null : residentialPublicResponse(request); if (retired) throw retired;
  const target=platformOrigin(env.PLATFORM_ORIGIN,request.url);
  if(!target)throw new Response('Sandbox platform configuration required',{status:503});
  return { appOrigin: target.origin, preview: env.APP_ENV !== 'production' };
}
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="site">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
export default function Root() {
  const { appOrigin, preview } = useLoaderData<typeof loader>();
  return (
    <>
      <MarketingHeader appOrigin={appOrigin} preview={preview} />
      <main id="main" tabIndex={-1}>
        <Outlet context={{ appOrigin }} />
        <V2LandingLinks preview={preview} />
      </main>
      <MarketingFooter appOrigin={appOrigin} />
    </>
  );
}
export function ErrorBoundary() {
  const error = useRouteError();
  return (
    <main id="main" className="auth-page">
      <h1>
        {isRouteErrorResponse(error) && error.status === 404
          ? 'Page not found'
          : 'This page is unavailable'}
      </h1>
      <p>Find the service or information you were looking for from our current property and accommodation offerings.</p>
      <div className="actions"><Link className="button" to="/">Return to homepage</Link><Link className="button secondary" to="/contact">Contact ProInspect</Link></div>
    </main>
  );
}
