import type { Env } from '../database/types';
import { assert } from '../database/types.ts';
export const SANDBOX_ORIGIN = 'https://proinspect-rebuild.delicate-dream-e4c9.workers.dev';
export const SANDBOX_MARKER = 'proinspect-rebuild-synthetic-only-v1';

export function sandboxEnvironment(env: Env) {
  return env.SANDBOX_MODE === 'true' &&
    env.APP_ENV === 'staging' && env.APP_ORIGIN === SANDBOX_ORIGIN &&
    env.EMAIL_PROVIDER === 'local';
}
export function sandboxPage(request: Request, env: Env) {
  return sandboxEnvironment(env) && new URL(request.url).origin === SANDBOX_ORIGIN;
}
// A separate key avoids rotating the encryption key used by the current shared staging deployment.
export function sandboxRuntimeEnv(env: Env): Env {
  if (env.SANDBOX_MODE !== 'true') return env;
  assert(sandboxEnvironment(env),503,'SANDBOX_CONFIGURATION','Sandbox is not configured.');
  const key=env.SANDBOX_ENCRYPTION_KEY;
  assert(typeof key==='string' && /^[A-Za-z0-9+/]{43}=$/.test(key) && atob(key).length===32,503,'SANDBOX_CONFIGURATION','Sandbox encryption is not configured.');
  return {...env,DATA_ENCRYPTION_KEY:key};
}
export async function assertSandboxDatabase(env: Env) {
  assert(sandboxEnvironment(env), 404, 'NOT_FOUND', 'Sandbox unavailable.');
  const marker = await env.DB.prepare('SELECT marker FROM sandbox_environment WHERE id=1').first<{marker:string}>().catch(()=>null);
  assert(marker?.marker === SANDBOX_MARKER, 503, 'SANDBOX_NOT_PROVISIONED', 'The isolated test database is not ready.');
  // Refuse a sandbox that has been configured with an external provider.
  for (const [key,value] of Object.entries(env)) {
    if (key.endsWith('_ENABLED')) assert(value !== 'true',503,'SANDBOX_EXTERNAL_FEATURE','Live feature flags must remain disabled.');
    if (/(API_KEY|PRIVATE_KEY|WEBHOOK_SECRET|HANDOFF_KEY|INGEST_TOKEN|OUTBOUND_SECRET|WEBHOOK_URL|REPORT_TOOL_ORIGIN|SCANNER_ENDPOINT|HANDOFF_ENDPOINT)$/.test(key))
      assert(!value,503,'SANDBOX_PROVIDER_CONFIGURED','External credentials are not permitted.');
  }
  assert(!env.RESEND_API_KEY && !env.STRIPE_SECRET_KEY && !env.STRIPE_RESIDENTIAL_LIVE_KEY &&
    !env.GOOGLE_CALENDAR_PRIVATE_KEY && !env.REPORT_TOOL_SECRET && !env.REPORT_TOOL_V2_HANDOFF_KEY &&
    !env.SHEETS_WEBHOOK_SECRET && !env.RENTAL_APPS_SCRIPT_SECRET && !env.EMAIL,
    503, 'SANDBOX_PROVIDER_CONFIGURED', 'External credentials are not permitted in this test environment.');
}
