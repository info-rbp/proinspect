/** Explicit, sandbox-only provisioning. No delete, copy, or live deployment commands. */
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { validSandboxId, SANDBOX_PREFIX } from '../deploy/sandbox-config.mjs';
const root=new URL('../../',import.meta.url);
const account=process.env.CLOUDFLARE_ACCOUNT_ID, token=process.env.CLOUDFLARE_API_TOKEN;
assert.equal(process.env.REBUILD_SANDBOX_PROVISION,'1','Explicit sandbox provisioning intent required.');
assert.match(account??'',/^[a-f0-9]{32}$/);assert(token,'Scoped Cloudflare API token required.');
async function cf(path,method='GET',body) {
 const r=await fetch('https://api.cloudflare.com/client/v4/accounts/'+account+path,{method,headers:{Authorization:'Bearer '+token,Accept:'application/json',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(30000)});
 const j=await r.json();
 if(!r.ok||j.success!==true)throw Error('Sandbox resource operation rejected: '+method+' '+path.split('?')[0]+' HTTP '+r.status+' codes '+(j.errors??[]).map(x=>x.code).join(','));
 return j.result;
}
const dbName=SANDBOX_PREFIX+'-data';
const list=await cf('/d1/database?name='+encodeURIComponent(dbName)+'&per_page=100');
const matches=list.filter(x=>x.name===dbName);
assert(matches.length<=1);
const db=matches[0]??await cf('/d1/database','POST',{name:dbName,primary_location_hint:'oc'});
assert.equal(db.name,dbName);
const id=validSandboxId(db.uuid);
const dbPath='/d1/database/'+id;
const meta=await cf(dbPath);assert.equal(meta.name,dbName);assert.equal(meta.uuid,id);
async function query(sql) {
 const rows=await cf(dbPath+'/query','POST',{sql});
 assert.equal(rows[0].success,true);
 return rows[0].results;
}
const tables=(await query("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%'")).map(x=>x.name);
let seeded=false;
if(tables.includes('sandbox_environment')) {
 const marker=await query('SELECT marker FROM sandbox_environment WHERE id=1');
 assert.equal(marker[0]?.marker,'proinspect-rebuild-synthetic-only-v1');seeded=true;
} else {
 assert.equal(tables.length,0,'Existing database is not a verified sandbox; refusing migration or seed.');
}
for(const name of [SANDBOX_PREFIX+'-documents',SANDBOX_PREFIX+'-restricted']) {
 const v=await cf('/r2/buckets?name_contains='+encodeURIComponent(name));
 if(!(v.buckets??v).some(x=>x.name===name))assert.equal((await cf('/r2/buckets','POST',{name,locationHint:'oc'})).name,name);
}
for(const name of [SANDBOX_PREFIX+'-events-dlq',SANDBOX_PREFIX+'-events']) {
 const v=await cf('/queues?name='+encodeURIComponent(name));
 if(!v.some(x=>x.queue_name===name))assert.equal((await cf('/queues','POST',{queue_name:name})).queue_name,name);
}
mkdirSync(new URL('artifacts/',root),{recursive:true});
const configPath=new URL('artifacts/sandbox-migration.json',root);
writeFileSync(configPath,JSON.stringify({name:'proinspect-rebuild-sandbox-migrations',compatibility_date:'2026-07-01',d1_databases:[{binding:'DB',database_name:dbName,database_id:id,migrations_dir:'../database/migrations'}]},null,2)+'\n',{mode:0o600});
const wrangler=args=>execFileSync('pnpm',['exec','wrangler','d1',...args,'--remote','--config',configPath.pathname],{cwd:root,env:{...process.env,CI:'true'},stdio:'inherit'});
wrangler(['migrations','apply','DB']);
if(!seeded) {
 const users=await query("SELECT COUNT(*) AS count FROM users WHERE NOT (id='usr_guest_booking_system' AND email='guest-bookings@proinspect.invalid' AND active=0)");
 assert.equal(users[0].count,0,'Refusing to seed database containing users.');
 wrangler(['execute','DB','--file',new URL('scripts/sandbox/seed.sql',root).pathname]);
}
assert.equal((await query('SELECT marker FROM sandbox_environment WHERE id=1'))[0]?.marker,'proinspect-rebuild-synthetic-only-v1');
assert.equal((await query("SELECT COUNT(*) AS n FROM users WHERE id LIKE 'usr_pi_test_%' AND email LIKE '%@proinspect.test' AND verified_at IS NOT NULL"))[0].n,8);
assert.equal((await query('PRAGMA foreign_key_check')).length,0);
console.log('Verified dedicated sandbox DB. Set rebuild build variable REBUILD_SANDBOX_DB_ID='+id+' after separately provisioning the two sandbox Worker secrets.');
