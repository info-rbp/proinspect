import { isPublicSitePath } from './public-routes.ts';

const legalPaths = new Set(['/privacy','/terms','/website-terms','/platform-terms','/booking-policy','/service-scopes','/subscription-terms']);

/** This branch presents the January launch page in production. Local dev can opt in for visual review. */
export function showPrelaunch(request: Request, appEnv: string) {
  const url = new URL(request.url);
  return appEnv === 'production' || (appEnv === 'local' && url.searchParams.get('preview') === 'prelaunch');
}

/** Public presentation only. Do not change authentication, API, token or private workspace routing. */
export function prelaunchPublicResponse(request: Request, appEnv: string): Response | null {
  if (appEnv !== 'production') return null;
  const url = new URL(request.url);
  let path: string;
  try { path = decodeURIComponent(url.pathname).replace(/\.data$/, '').replace(/\/+$/, '') || '/'; }
  catch { return null; }
  if (path === '/' || path === '/_root' || legalPaths.has(path) || path === '/robots.txt') return null;
  const read = request.method === 'GET' || request.method === 'HEAD';
  const headers = {'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin'};
  if (path === '/sitemap.xml' && read) {
    return new Response(request.method === 'HEAD' ? null : '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://proinspect.systems/</loc></url></urlset>', {
      headers:{...headers,'Content-Type':'application/xml; charset=utf-8'},
    });
  }
  // Existing appointment, cancellation, application and account journeys are not marketing pages.
  if (/^\/properties-for-lease\/(?:cancel\/[^/]+|(?:residential|commercial)\/[^/]+\/apply)$/.test(path)) return null;
  const marketing = isPublicSitePath(path) || /^\/(?:residential\/services|co-living|co-spaces|modular|properties-for-lease)(?:\/.*)?$/.test(path);
  if (!marketing) return null;
  if (!read) return new Response('This public website route is unavailable during prelaunch.', {status:405,headers:{...headers,Allow:'GET, HEAD'}});
  return new Response(null,{status:302,headers:{...headers,Location:new URL('/',url.origin).href}});
}
