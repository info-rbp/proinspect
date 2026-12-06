import { assertSandboxDatabase, sandboxPage, sandboxRuntimeEnv } from '../../../packages/auth/sandbox-boundary';
import { stagingAccess, STAGING_ACCESS_ISSUER } from '../../../packages/auth/staging-access';
import { residentialPublicResponse } from '../../../packages/domain/residential-policy';
import {dispatchTemporaryDocumentRetention} from './features/rental-temporary-documents.server';
import { canonicalPageRedirect } from '../../../packages/security/canonical';
import {dispatchGuestReminders} from './features/guest-reminders.server';
import { createRequestHandler, RouterContextProvider } from 'react-router';
import { runtimeContext } from '../../../packages/database/context';
import type { Env } from '../../../packages/database/types';
import { handleApi } from './api';
import { consumeQueue, dispatchOutbox } from '../../../packages/notifications/server';
import { dispatchNotices } from '../../../packages/notifications/notices';
import { dispatchIntegrations } from './features/integrations.server';
import { dispatchLeasingReminders } from './features/leasing.server';
import { dispatchRentalScans } from './features/rental-scan-dispatch.server';
import { dispatchRentalHandoffs } from './features/rental-script-dispatch.server';
import { dispatchRentalRetention } from './features/rental-privacy.server';
import { dispatchWaResidentialReminders } from './features/wa-reminders.server';
import { dispatchBondAlerts } from './features/bond-alerts.server';
import { dispatchNextDayOpenHomeReports } from './features/open-home-reports.server';
import { shouldIndexPublicPage } from '../app/lib/public-routes';
import { readOnlyCalendarDiagnostic, shouldRunCalendarReleaseProbe } from './features/google-calendar.server';
import { calendarSchedulingEnabled, dispatchCalendarSync } from './features/calendar-scheduling.server';
export { BookingScheduler } from './scheduler';
export { BookingCoordinator } from './legacy-booking-coordinator';
const handle = createRequestHandler(() => import('virtual:react-router/server-build'),import.meta.env.MODE);
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    if (env.SANDBOX_MODE === 'true') {
      try { env=sandboxRuntimeEnv(env); if (!sandboxPage(request,env)) throw new Error('Wrong sandbox origin'); await assertSandboxDatabase(env); }
      catch { return new Response('Sandbox is not provisioned.',{status:503,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}}); }
    }
    const canonical = canonicalPageRedirect(request, env.APP_ORIGIN, env.APP_ENV);
    if (canonical) return canonical;
    const retired = residentialPublicResponse(request);
    if (retired) return retired;
    const nonce = btoa(crypto.randomUUID());
    const context = new RouterContextProvider();
    context.set(runtimeContext, { env, ctx, nonce });
    const response = new URL(request.url).pathname.startsWith('/api/') ? await handleApi(request, env, ctx) : await handle(request, context);
    const headers = new Headers(response.headers);
    headers.set('Cache-Control', 'private, no-store');
    headers.set('X-Content-Type-Options', 'nosniff');
    // Chrome sends Origin: null for native POST forms under no-referrer,
    // which React Router correctly rejects as a potential CSRF attempt.
    // strict-origin sends only the origin, never account paths or tokens.
    headers.set('Referrer-Policy', 'strict-origin');
    headers.set('X-Frame-Options', 'DENY');
    const requestUrl = new URL(request.url);
    if (response.ok && shouldIndexPublicPage(requestUrl.pathname, requestUrl.origin, env.APP_ENV))
      headers.delete('X-Robots-Tag');
    else
      headers.set('X-Robots-Tag', 'noindex, nofollow');
    headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    if (env.APP_ENV !== 'local') {
      headers.set('Strict-Transport-Security', 'max-age=31536000');
      if(headers.get('Content-Disposition')?.startsWith('attachment'))headers.set('Content-Security-Policy',"sandbox; default-src 'none'");
      else headers.set('Content-Security-Policy',`default-src 'self'; script-src 'self' 'nonce-${nonce}' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self'${stagingAccess(request, env) ? ' ' + STAGING_ACCESS_ISSUER : ''}; frame-ancestors 'none'`);
    }
    if (request.method === 'POST') ctx.waitUntil(dispatchNotices(env).then(() => dispatchOutbox(env)).catch(() => console.error('outbox.dispatch_failed')));
    if (request.method === 'POST' && calendarSchedulingEnabled(env))
      ctx.waitUntil(dispatchCalendarSync(env, 1).catch(() => console.error('calendar.sync_dispatch_failed')));
    return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
  },
  async scheduled(_event: ScheduledController, env: Env, ctx: ExecutionContext) {
    if (env.SANDBOX_MODE === 'true') return;
    if (env.OPEN_HOME_REPORTS_ENABLED === 'true' && _event.cron === '0 1 * * *') {
      ctx.waitUntil(dispatchNextDayOpenHomeReports(env, _event.scheduledTime).then(() => dispatchOutbox(env)));
    }
    ctx.waitUntil(dispatchGuestReminders(env).then(() => dispatchLeasingReminders(env)).then(() => dispatchNotices(env)).then(() => dispatchOutbox(env)));
    ctx.waitUntil(dispatchTemporaryDocumentRetention(env).then(()=>dispatchRentalRetention(env)));
    ctx.waitUntil(dispatchRentalScans(env).catch(()=>console.error('rental.scanning_dispatch_failed')));
    ctx.waitUntil(dispatchRentalHandoffs(env).catch(()=>console.error('rental.handoff_dispatch_failed')));
    ctx.waitUntil(dispatchWaResidentialReminders(env).then(() => dispatchOutbox(env)));
    if (env.WA_BONDS_ENABLED === 'true') ctx.waitUntil(dispatchBondAlerts(env).then(() => dispatchOutbox(env)));
    ctx.waitUntil(dispatchIntegrations(env));
    if (calendarSchedulingEnabled(env))
      ctx.waitUntil(dispatchCalendarSync(env).catch(() => console.error('calendar.sync_dispatch_failed')));
    // Check the scheduled trigger time, not actual execution time: Cron
    // invocations may start later than their scheduled minute.
    // Temporary, automatically expiring read-only release smoke test.
    // Runs without any anonymous HTTP route, calendar mutation, D1 write
    // or privileged response body. Logs contain only fixed diagnostic codes.
    if (env.APP_ENV === 'production' && shouldRunCalendarReleaseProbe(new Date(_event.scheduledTime))) {
      ctx.waitUntil(
        readOnlyCalendarDiagnostic(env)
          .then((check) => console.info(JSON.stringify({
            event: 'google_calendar.readonly_probe',
            ...check,
          })))
          .catch(() => console.info(JSON.stringify({
            event: 'google_calendar.readonly_probe',
            ok: false,
            phase: 'configuration',
            code: 'UNEXPECTED_DIAGNOSTIC_ERROR',
          }))),
      );
    }
  },
  async queue(batch: MessageBatch<{ eventId: string }>, env: Env) {
    if (env.SANDBOX_MODE === 'true') { env=sandboxRuntimeEnv(env); await assertSandboxDatabase(env); }
    await consumeQueue(batch, env);
  },
} satisfies ExportedHandler<Env, { eventId: string }>;