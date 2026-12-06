import { assert, statement, now, type Env } from '../database/types';
import { digest, randomToken } from './crypto';
import { currentSessionHash, sessionCookie, rateLimit, requireOrigin } from './server';
import { assertSandboxDatabase, sandboxPage } from './sandbox-boundary';
import { verifySandboxTester } from './staging-access';
import { workspaces } from '../authorization/server';
import { workspaceEntryPath } from '../onboarding/entry';
import type { Principal } from '../domain/index';

export const SANDBOX_ROLES = {
  landlord: {id:'usr_pi_test_landlord', email:'landlord-testing@proinspect.test',kind:'landlord'},
  agency: {id:'usr_pi_test_property_manager',email:'property-manager-testing@proinspect.test',kind:'property-manager'},
  tenant: {id:'usr_pi_test_tenant',email:'tenant-testing@proinspect.test',kind:'tenant'},
  commercial: {id:'usr_pi_test_commercial',email:'commercial-testing@proinspect.test',kind:'commercial'},
  strata: {id:'usr_pi_test_strata_manager',email:'strata-manager-testing@proinspect.test',kind:'strata-manager'},
  resident: {id:'usr_pi_test_resident',email:'building-resident-testing@proinspect.test',kind:'building'},
  council: {id:'usr_pi_test_council',email:'building-council-testing@proinspect.test',kind:'council'},
  staff: {id:'usr_pi_test_staff',email:'staff-testing@proinspect.test',kind:'staff'},
} as const;

export async function sandboxRoleSelection(request: Request, env: Env, selected: unknown) {
  assert(sandboxPage(request,env),404,'NOT_FOUND','Page unavailable.');
  requireOrigin(request,env);
  await assertSandboxDatabase(env);
  // A tester is admitted once by the existing restricted Access policy; each
  // subsequent role selection uses its signed assertion, not a portal password.
  const tester=await verifySandboxTester(request,env);
  await rateLimit(env,'sandbox:tester:'+tester.email,60);
  assert(typeof selected==='string'&&Object.hasOwn(SANDBOX_ROLES,selected),422,'INVALID_TEST_ROLE','Select a test workspace.');
  const role=SANDBOX_ROLES[selected as keyof typeof SANDBOX_ROLES];
  const user=await statement(env.DB,`SELECT u.id,u.email,u.display_name,sp.role AS staffRole FROM users u LEFT JOIN staff_profiles sp ON sp.user_id=u.id AND sp.active=1 WHERE u.id=? AND u.email=? AND u.active=1 AND u.verified_at IS NOT NULL`,role.id,role.email).first<Principal>();
  assert(user,503,'SANDBOX_FIXTURE_MISSING','The selected synthetic account is not ready.');
  assert(selected==='staff'?user.staffRole==='administrator':!user.staffRole,403,'SANDBOX_ROLE_MISMATCH','Test account role mismatch.');
  const available=(await workspaces(env,user)).filter(w=>w.kind===role.kind);
  assert(available.length>0,503,'SANDBOX_FIXTURE_MISSING','The selected synthetic workspace is not ready.');
  const target=available.length===1?workspaceEntryPath(available[0]):'/workspaces';
  const token=randomToken();
  const maxAge=Math.min(8*60*60,Math.floor((tester.expires-Date.now())/1000));
  assert(maxAge>0,403,'ACCESS_REQUIRED','Tester access expired.');
  const old=await currentSessionHash(request,env);
  await env.DB.batch([
    ...(old?[statement(env.DB,'UPDATE sessions SET revoked_at=? WHERE token_hash=? AND revoked_at IS NULL',now(),old)]:[]),
    statement(env.DB,'INSERT INTO sessions(token_hash,user_id,expires_at,created_at) VALUES(?,?,?,?)',await digest(token),user.id,new Date(Date.now()+maxAge*1000).toISOString(),now()),
  ]);
  return {cookie:sessionCookie(request,env,token,false,maxAge),target};
}
