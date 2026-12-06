import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {mkdirSync} from 'node:fs';
import {build} from 'esbuild';
import {generateKeyPair,exportJWK,SignJWT} from 'jose';
import {Miniflare} from 'miniflare';
const origin='https://proinspect-rebuild.delicate-dream-e4c9.workers.dev';
const issuer='https://delicate-dream-e4c9.cloudflareaccess.com';
const audience='51a53ffe08ac5e0e498e72d2a9d9fa908e0f824f41db96545b971112bbb92211';
const {publicKey,privateKey}=await generateKeyPair('RS256');
const key={...(await exportJWK(publicKey)),kid:'sandbox-test',alg:'RS256',use:'sig'};
mkdirSync('artifacts',{recursive:true});
await build({entryPoints:['tests/runtime/sandbox-role-entry.ts'],outfile:'artifacts/sandbox-role-worker.mjs',bundle:true,format:'esm',platform:'browser',target:'es2022',external:['cloudflare:workers','node:*']});
const runtime={modules:true,scriptPath:'artifacts/sandbox-role-worker.mjs',compatibilityDate:'2026-07-01',compatibilityFlags:['nodejs_compat'],d1Databases:{DB:'isolated-sandbox'},bindings:{APP_ENV:'staging',APP_ORIGIN:origin,EMAIL_PROVIDER:'local',SANDBOX_MODE:'true',STAGING_ACCESS_AUD:audience,SANDBOX_ENCRYPTION_KEY:randomBytes(32).toString('base64')},outboundService:request=>{assert.equal(request.url,issuer+'/cdn-cgi/access/certs');return Response.json({keys:[key]});}};
const mf=new Miniflare(runtime);
const ts=Math.floor(Date.now()/1000);
const signed=(claims={})=>new SignJWT({type:'app',sub:'synthetic-tester',iat:ts,exp:ts+600,iss:issuer,aud:[audience],email:'tester@example.test',...claims}).setProtectedHeader({alg:'RS256',kid:key.kid}).sign(privateKey);
const roles={landlord:'landlord',agency:'property-manager',tenant:'tenant',commercial:'commercial',strata:'strata-manager',resident:'building',council:'council',staff:'staff'};
const select=(role,token,cookie,from=origin,path='/auth/staging')=>mf.dispatchFetch(origin+path,{method:'POST',headers:{Origin:from,...(token?{'Cf-Access-Jwt-Assertion':token}:{}),...(cookie?{Cookie:cookie}:{})},body:new URLSearchParams({role})});
try{
 const db=await mf.getD1Database('DB');
 for(const stmt of JSON.parse(execFileSync('python3',['scripts/schema-statements.py'],{encoding:'utf8'})))await db.prepare(stmt).run();
 const token=await signed();
 assert.equal((await select('landlord',token)).status,503,'unseeded database must fail closed');
 for(const stmt of JSON.parse(execFileSync('python3',['scripts/sandbox/seed-statements.py'],{encoding:'utf8'})))await db.prepare(stmt).run();
 assert.equal((await select('staff')).status,403);
 assert.equal((await select('staff',await signed({aud:['other']}))).status,403);
 assert.equal((await select('staff',await signed({exp:ts-1}))).status,403);
 assert.equal((await select('staff',await signed({type:'service_token'}))).status,403);
 assert.equal((await select('staff',token,undefined,'https://untrusted.example')).status,403);
 assert.equal((await select('staff',token,undefined,origin,'/signin')).status,404);
 assert.equal((await select('arbitrary-user',token)).status,422);
 assert.equal((await db.prepare('SELECT COUNT(*) AS n FROM sessions').first()).n,0);
 let previous;
 for(const [role,kind] of Object.entries(roles)){
  const response=await select(role,token,previous);
  assert.equal(response.status,200,role);
  const result=await response.json();
  assert.match(result.target,new RegExp('^/w/'+kind+'/'));
  const cookie=response.headers.get('Set-Cookie');
  assert.match(cookie,/^__Host-proinspect-sandbox=/);
  for(const attr of ['HttpOnly','Secure','SameSite=Lax','Path=/'])assert.ok(cookie.includes(attr));
  const current=cookie.split(';')[0];
  const info=await(await mf.dispatchFetch(origin+'/session',{headers:{Cookie:current}})).json();
  assert.equal(info.workspaces.length,1,role);
  assert.equal(info.workspaces[0].kind,kind,role);
  assert.equal(info.user.staffRole,role==='staff'?'administrator':null);
  if(previous)assert.equal(await(await mf.dispatchFetch(origin+'/session',{headers:{Cookie:previous}})).json(),null);
  previous=current;
 }
 assert.equal((await mf.dispatchFetch(origin+'/logout',{method:'POST',headers:{Origin:origin,Cookie:previous}})).status,200);
 assert.equal(await(await mf.dispatchFetch(origin+'/session',{headers:{Cookie:previous}})).json(),null);
 assert.equal((await db.prepare("SELECT COUNT(*) AS n FROM users WHERE email='tester@example.test'").first()).n,0,'Access identity must not be inserted as a portal account');
 const prod=new Miniflare({...runtime,bindings:{...runtime.bindings,APP_ENV:'production'}});
 try {assert.equal((await prod.dispatchFetch(origin+'/auth/staging',{method:'POST',headers:{Origin:origin,'Cf-Access-Jwt-Assertion':token},body:new URLSearchParams({role:'staff'})})).status,503);}finally{await prod.dispose()}
 console.log('PASS: all eight synthetic roles, perimeter validation, wrong origin, prior-session revocation, production rejection and logout');
}finally{await mf.dispose();}
