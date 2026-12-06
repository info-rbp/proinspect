import {test} from 'node:test';
import assert from 'node:assert/strict';
import { sandboxEnvironment, sandboxPage, assertSandboxDatabase, SANDBOX_ORIGIN, SANDBOX_MARKER } from '../packages/auth/sandbox-boundary.ts';
import type { Env } from '../packages/database/types.ts';
const env = (overrides:Partial<Env>={}) => ({APP_ENV:'staging',APP_ORIGIN:SANDBOX_ORIGIN,EMAIL_PROVIDER:'local',SANDBOX_MODE:'true',DB:{prepare:()=>({first:async()=>({marker:SANDBOX_MARKER})})},...overrides}) as Env;
test('sandbox only on its configured staging origin',()=>{
 assert.equal(sandboxPage(new Request(SANDBOX_ORIGIN+'/signin'),env()),true);
 assert.equal(sandboxPage(new Request('https://proinspect.systems/signin'),env()),false);
 assert.equal(sandboxEnvironment(env({APP_ENV:'production'})),false);
 assert.equal(sandboxEnvironment(env({SANDBOX_MODE:'false'})),false);
 assert.equal(sandboxEnvironment(env({EMAIL_PROVIDER:'resend'})),false);
});
test('missing database marker and external credentials fail closed',async()=>{
 await assertSandboxDatabase(env());
 await assert.rejects(assertSandboxDatabase(env({DB:{prepare:()=>({first:async()=>null})} as unknown as D1Database})));
 await assert.rejects(assertSandboxDatabase(env({STRIPE_SECRET_KEY:'not-a-real-key'})));
 await assert.rejects(assertSandboxDatabase(env({GOOGLE_CALENDAR_BOOKINGS_ENABLED:'true'})));
 await assert.rejects(assertSandboxDatabase(env({APP_ENV:'production'})));
});
