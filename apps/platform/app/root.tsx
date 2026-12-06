import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  useLocation,
  useRouteError,
  isRouteErrorResponse,
  type LoaderFunctionArgs,
} from 'react-router';
import { runtimeContext, platformEnv } from '../../../packages/database/context';
import { sandboxEnvironment } from '../../../packages/auth/sandbox-boundary';
import '../../../packages/ui/styles.css';
import '../../../packages/ui/portal.css';
import '../../../packages/ui/marketing-nav.css';
import '../../../packages/ui/marketing-redesign.css';
import '../../../packages/ui/marketing-home-focus.css';
import '../../../packages/ui/marketing-public-refresh.css';
import '../../../packages/ui/marketing-editorial-20261121.css';
import '../../../packages/ui/marketing-rebuild-nav.css';
import '../../../packages/ui/marketing-rebuild-home.css';
import '../../../packages/ui/marketing-service-pages.css';
import '../../../packages/ui/leasing.css';
import '../../../packages/ui/rental-application.css';
import '../../../packages/ui/rental-print.css';
import '../../../packages/ui/open-home.css';
import { isMarketingStylePath } from './lib/public-routes';
export function loader({ context }: LoaderFunctionArgs) {
  const { nonce } = context.get(runtimeContext);
  return { nonce, sandbox: sandboxEnvironment(platformEnv(context)) };
}
export function Layout({ children }: { children: React.ReactNode }) {
  const data = useLoaderData<typeof loader>();
  const { pathname } = useLocation();
  return (
    <html lang="en-AU">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className={isMarketingStylePath(pathname) ? 'site' : undefined}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {data?.sandbox && <aside role="note" className="notice warning" style={{margin:0,borderRadius:0,textAlign:'center'}}>DEVELOPMENT SANDBOX — Synthetic data only · No live payments or external email {' · '}<a href="/auth/staging">Switch test portal</a></aside>}
        {children}
        <ScrollRestoration nonce={data?.nonce} />
        <Scripts nonce={data?.nonce} />
      </body>
    </html>
  );
}
export default function App() {
  return <Outlet />;
}
export function ErrorBoundary() {
  const error = useRouteError();
  return (
    <main id="main" className="auth-page">
      <a className="brand" href="/">
        ProInspect<span>PROPERTY OPERATIONS</span>
      </a>
      <section className="panel">
        <p className="eyebrow">Unable to open this page</p>
        <h1>
          {isRouteErrorResponse(error)
            ? `${error.status} · ${error.status === 403 ? 'Access not available' : 'Page unavailable'}`
            : 'Something went wrong'}
        </h1>
        <p>Your records have not been changed. Return to your workspaces or sign in again.</p>
        <a className="button" href="/workspaces">
          Open workspaces
        </a>
        <a className="button secondary" href="/signin">
          Sign in
        </a>
      </section>
    </main>
  );
}
