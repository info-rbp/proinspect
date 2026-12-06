import { createRemoteJWKSet, jwtVerify } from 'jose';
import { assert, type Env } from '../database/types';
import { email as emailSchema } from '../validation/index';
import { createVerifiedSession, requireOrigin } from './server';
import { sandboxPage } from './sandbox-boundary';
export const REBUILD_TESTER_AUDIENCE = '51a53ffe08ac5e0e498e72d2a9d9fa908e0f824f41db96545b971112bbb92211';

const allowedOrigins = new Set([
  'https://proinspect-v3-staging.delicate-dream-e4c9.workers.dev',
  'https://proinspect-rebuild.delicate-dream-e4c9.workers.dev',
]);
export const STAGING_ACCESS_ISSUER = 'https://delicate-dream-e4c9.cloudflareaccess.com';
const keys = createRemoteJWKSet(new URL('/cdn-cgi/access/certs', STAGING_ACCESS_ISSUER));

export function stagingAccess(request: Request, env: Env) {
  return (
    env.APP_ENV === 'staging' && env.SANDBOX_MODE !== 'true' &&
    allowedOrigins.has(env.APP_ORIGIN) &&
    new URL(request.url).origin === env.APP_ORIGIN &&
    /^[a-f0-9]{64}$/.test(env.STAGING_ACCESS_AUD ?? '')
  );
}

export async function verifyStagingIdentity(request: Request, env: Env) {
  assert(stagingAccess(request, env), 404, 'NOT_FOUND', 'Page unavailable.');
  return verifyAccessIdentity(request, env.STAGING_ACCESS_AUD!);
}

/** One tester perimeter check, not the synthetic portal user's identity. */
export async function verifySandboxTester(request: Request, env: Env) {
  assert(sandboxPage(request, env) && new URL(request.url).pathname === '/auth/staging' && env.STAGING_ACCESS_AUD === REBUILD_TESTER_AUDIENCE, 404, 'NOT_FOUND', 'Page unavailable.');
  return verifyAccessIdentity(request, REBUILD_TESTER_AUDIENCE);
}

async function verifyAccessIdentity(request: Request, audience: string) {
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  assert(token, 403, 'ACCESS_REQUIRED', 'Verify your staging email with Cloudflare to continue.');
  try {
    const { payload } = await jwtVerify(token, keys, {
      issuer: STAGING_ACCESS_ISSUER,
      audience,
      algorithms: ['RS256'],
      requiredClaims: ['exp', 'iat', 'sub', 'email'],
    });
    if (payload.type !== 'app' || !payload.sub) throw Error('User identity required');
    return { email: emailSchema.parse(payload.email), expires: payload.exp! * 1000 };
  } catch {
    assert(
      false,
      403,
      'INVALID_ACCESS_IDENTITY',
      'Your staging verification expired. Sign in again.',
    );
  }
}

export async function confirmStagingIdentity(request: Request, env: Env) {
  requireOrigin(request, env);
  const identity = await verifyStagingIdentity(request, env);
  return createVerifiedSession(request, env, identity.email, identity.expires);
}
