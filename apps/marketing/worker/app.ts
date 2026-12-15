import { isWebsiteArchivedPath } from '../../../packages/marketing/website-navigation';
import { createRequestHandler, RouterContextProvider } from 'react-router';
import { platformOrigin, HOSTED_MARKETING_ORIGIN, SANDBOX_PLATFORM_ORIGIN } from '../app/lib/public-listing-gateway.server';
import { shouldIndexPublicPage } from '../../platform/app/lib/public-routes';
import { runtimeContext } from '../../../packages/database/context';

const handle = createRequestHandler(
  () => import('virtual:react-router/server-build'),
  import.meta.env.MODE,
);
export default {
  async fetch(request: Request, env: Record<string, string>, ctx: ExecutionContext) {
    const url = new URL(request.url);
    const hosted=url.origin===HOSTED_MARKETING_ORIGIN;
    // Fail closed rather than exposing the production backend through an accidental configuration.
    if(hosted&&(env.APP_ENV!=='staging'||env.PLATFORM_ORIGIN!==SANDBOX_PLATFORM_ORIGIN)){
      return new Response('Sandbox platform configuration required',{status:503,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
    }
    if (url.pathname === '/api/health') {
      return Response.json({
        ok: true,
        application: 'marketing',
        environment: env.APP_ENV,
        source: env.BUILD_SHA,
        platformOrigin: env.PLATFORM_ORIGIN,
      });
    }
    const context = new RouterContextProvider();
    context.set(runtimeContext, { env, ctx, nonce: btoa(crypto.randomUUID()) });
    if (['GET','HEAD'].includes(request.method) && isWebsiteArchivedPath(url.pathname)) return new Response('Not found',{status:404,headers:{'X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff','Cache-Control':'no-store'}});
    // Only allow explicitly known operational GET/HEAD handoffs; do not forward POSTs, tokens, cookies or arbitrary URLs.
    if (['GET','HEAD'].includes(request.method) && ['/client','/signin','/open-home/check-in','/rental-application/recover'].includes(url.pathname)) {
      const origin=platformOrigin(env.PLATFORM_ORIGIN,request.url);
      if (!origin) return new Response('The separate application is not configured for this preview.',{status:503,headers:{'X-Robots-Tag':'noindex, nofollow'}});
      return Response.redirect(new URL(url.pathname,origin),302);
    }
    if (url.pathname.startsWith('/api/')) {
      if (!['GET','HEAD'].includes(request.method) || !/^\/api\/public\/leasing\/photos\/[a-zA-Z0-9_-]+(?:\/cover)?$/.test(url.pathname)) return new Response('Not found',{status:404});
      const origin=platformOrigin(env.PLATFORM_ORIGIN,request.url);
      if (!origin) return new Response('Unavailable',{status:503});
      try {
        const upstream = await fetch(new URL(url.pathname,origin),{method:request.method,redirect:'manual',signal:AbortSignal.timeout(10000)});
        if (!upstream.ok) return new Response('Photo unavailable',{status:upstream.status===404?404:503});
        const type=upstream.headers.get('Content-Type')??'';
        if (!/^image\/(jpeg|png|webp|gif|avif)(?:;|$)/i.test(type)) return new Response('Photo unavailable',{status:502});
        return new Response(upstream.body,{headers:{'Content-Type':type,'X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age=300','X-Robots-Tag':'noindex'}});
      } catch { return new Response('Photo unavailable',{status:503}); }
    }
    const response = await handle(request, context);
    const headers = new Headers(response.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('X-Frame-Options', 'DENY');
    if (!response.ok || !shouldIndexPublicPage(url.pathname,url.origin,env.APP_ENV)) headers.set('X-Robots-Tag', 'noindex, nofollow');
    headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');
    return new Response(response.body, { status: response.status, headers });
  },
};
