import { timingSafeEqual } from 'node:crypto';
import { assert, statement, now, type Env } from '../database/types';
import { digest, randomToken } from './crypto';
import { sessionCookie, rateLimit, requireOrigin } from './server';
import { assertSandboxDatabase, sandboxPage } from './sandbox-boundary';
export const SANDBOX_ROLES = {
  landlord: 'landlord-testing@proinspect.test',
  agency: 'property-manager-testing@proinspect.test',
  tenant: 'tenant-testing@proinspect.test',
  commercial: 'commercial-testing@proinspect.test',
  strata: 'strata-manager-testing@proinspect.test',
  resident: 'building-resident-testing@proinspect.test',
  council: 'building-council-testing@proinspect.test',
  staff: 'staff-testing@proinspect.test',
} as const;
type SandboxRole = keyof typeof SANDBOX_ROLES;
const hashPattern = /^[a-f0-9]{64}$/;
const generic = 'Incorrect test username or password.';

export async function sandboxSignIn(request: Request, env: Env, username: unknown, password: unknown) {
  assert(sandboxPage(request,env),404,'NOT_FOUND','Page unavailable.');
  requireOrigin(request,env);
  await assertSandboxDatabase(env);
  assert(env.DATA_ENCRYPTION_KEY && env.SANDBOX_CREDENTIALS_JSON,503,'SANDBOX_NOT_PROVISIONED','Test credentials are not configured.');
  // The IP limit applies even to unknown usernames. Do not enumerate accounts.
  await rateLimit(env,'sandbox:ip:'+(request.headers.get('CF-Connecting-IP')??'unknown'),30);
  const key = typeof username === 'string' ? username.trim().toLowerCase() : '';
  assert(Object.hasOwn(SANDBOX_ROLES,key),401,'INVALID_TEST_CREDENTIALS',generic);
  const role = key as SandboxRole;
  await rateLimit(env,'sandbox:role:'+role,12);
  assert(typeof password==='string' && /^[a-f0-9]{48}$/.test(password),401,'INVALID_TEST_CREDENTIALS',generic);
  let credentials: Record<string,unknown>;
  try { credentials=JSON.parse(env.SANDBOX_CREDENTIALS_JSON); } catch { throw new Error('Invalid sandbox credential configuration'); }
  const expected=credentials?.[role];
  assert(typeof expected==='string' && hashPattern.test(expected),401,'INVALID_TEST_CREDENTIALS',generic);
  const actual=await digest('proinspect-sandbox-v1:'+role+':'+password);
  assert(timingSafeEqual(new TextEncoder().encode(actual),new TextEncoder().encode(expected)),401,'INVALID_TEST_CREDENTIALS',generic);
  const email=SANDBOX_ROLES[role];
  const user=await statement(env.DB,'SELECT id FROM users WHERE email=? AND active=1 AND verified_at IS NOT NULL AND id LIKE ?',email,'usr_pi_test_%').first<{id:string}>();
  assert(user,401,'INVALID_TEST_CREDENTIALS',generic);
  // Use the normal session store and permission checks; do not accept arbitrary user IDs or roles.
  const token=randomToken();
  const maxAge=8*60*60;
  await statement(env.DB,'INSERT INTO sessions(token_hash,user_id,expires_at,created_at) VALUES(?,?,?,?)',await digest(token),user.id,new Date(Date.now()+maxAge*1000).toISOString(),now()).run();
  return sessionCookie(request,env,token,false,maxAge);
}
