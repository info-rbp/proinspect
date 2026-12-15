import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const root=new URL('../../',import.meta.url);
const worker='proinspect-website';
const origin='https://proinspect-website.delicate-dream-e4c9.workers.dev';
const branch='refs/heads/main';
const sandboxOrigin='https://proinspect-v3-staging.delicate-dream-e4c9.workers.dev';
const productionOrigin='https://proinspect.systems';
const action=process.argv[2];
assert.ok(['build','deploy'].includes(action));
assert.equal(process.env.GITHUB_REPOSITORY,'info-rbp/proinspect');
assert.equal(process.env.GITHUB_REF,branch);
assert.ok(['push','workflow_dispatch'].includes(process.env.GITHUB_EVENT_NAME),'Only trusted main pushes or manual releases');
assert.ok(!process.env.WRANGLER_CI_OVERRIDE_NAME&&!process.env.WRANGLER_CI_MATCH_TAG,'No inherited Worker build override');
const sha=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
assert.equal(sha,process.env.GITHUB_SHA);
assert.match(sha,/^[a-f0-9]{40}$/);
const vars={APP_ENV:'staging',APP_ORIGIN:origin,MARKETING_ORIGIN:origin,PLATFORM_ORIGIN:sandboxOrigin,BUILD_SHA:'development',PCR_LAUNCH_ENABLED:'false',PCR_DISCOUNT_REDEMPTION_ENABLED:'false',PCR_SAMPLE_PUBLICATION_ENABLED:'false'};
function assertPreview(c){
 assert.equal(c.name,worker);
 assert.equal(c.workers_dev,true);
 assert.ok(!c.route&&!(c.routes?.length),'No custom domain or production route');
 assert.deepEqual(c.vars,vars);
 for(const k of ['d1_databases','r2_buckets','kv_namespaces','services','hyperdrive','vectorize','workflows','analytics_engine_datasets','pipelines','dispatch_namespaces','migrations','send_email','secret_store_secrets','mtls_certificates','containers','browser','ai','images','ratelimits','vpc_services','unsafe']){
  const val=c[k];assert.ok(!val||(Array.isArray(val)&&val.length===0)||(typeof val==='object'&&Object.keys(val).length===0),'Forbidden preview binding '+k);
 }
 assert.equal(c.durable_objects?.bindings?.length??0,0);
 assert.equal(c.queues?.producers?.length??0,0);
 assert.equal(c.queues?.consumers?.length??0,0);
 assert.equal(c.triggers?.crons?.length??0,0);
 assert.ok(!c.assets?.binding||c.assets.binding==='ASSETS');
}
const source=JSON.parse(readFileSync(new URL('apps/marketing/wrangler.jsonc',root),'utf8'));
assertPreview(source.env['website-preview']);
const pointerPath=new URL('apps/marketing/.wrangler/deploy/config.json',root);
const env={...process.env,WORKERS_CI:'0',CLOUDFLARE_ENV:'website-preview',CLOUDFLARE_ACCOUNT_ID:'8ca23ac6d2cc906d4dd13b8da5ea2b25'};
const run=(args,override={})=>execFileSync('pnpm',args,{cwd:root,env:{...env,...override},stdio:'inherit'});
function compiled(){
 const p=JSON.parse(readFileSync(pointerPath,'utf8'));
 const path=new URL(p.configPath,pointerPath);
 const c=JSON.parse(readFileSync(path,'utf8'));
 assertPreview(c);
 return path;
}
if(action==='build'){
 run(['--dir','apps/marketing','build']);
 const path=compiled();
 run(['--dir','apps/marketing','exec','wrangler','deploy','--config',path.pathname,'--dry-run','--var','BUILD_SHA:'+sha],{CLOUDFLARE_ENV:''});
}else{
 const path=compiled();
 // Read-only identity checks before deployment; never send customer data or provider requests.
 const healthOf=async origin=>{const response=await fetch(origin+'/api/health',{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});assert.ok(response.ok);return response.json();};
 const prodBefore=await healthOf(productionOrigin);
 const sandboxBefore=await healthOf(sandboxOrigin);
 assert.equal(prodBefore.application,'platform');
 assert.equal(prodBefore.environment,'production');
 assert.match(prodBefore.source,/^[a-f0-9]{40}$/);
 assert.equal(sandboxBefore.application,'platform');
 assert.equal(sandboxBefore.environment,'staging');
 assert.equal(sandboxBefore.bindings?.database,true);
 // The only remote mutation is deployment of the specifically named independent marketing Worker.
 // It has no operational data bindings, no secrets in its configuration, no DNS or custom route.
 assert.ok(process.env.CLOUDFLARE_API_TOKEN,'Preview deployment credential not configured');
 run(['--dir','apps/marketing','exec','wrangler','deploy','--config',path.pathname,'--var','BUILD_SHA:'+sha],{CLOUDFLARE_ENV:''});
 let health;
 for(let i=0;i<12;i++){
  try{const r=await fetch(origin+'/api/health',{cache:'no-store'});if(r.ok){health=await r.json();if(health.source===sha)break;}}catch{}
  await new Promise(resolve=>setTimeout(resolve,2500));
 }
 assert.equal(health?.application,'marketing');
 assert.equal(health?.environment,'staging');
 assert.equal(health?.source,sha);
 assert.equal(health?.platformOrigin,sandboxOrigin);
 const prodAfter=await healthOf(productionOrigin);
 assert.equal(prodAfter.source,prodBefore.source,'Production must remain on its prior source');
 assert.equal(prodAfter.environment,'production');
 mkdirSync(new URL('artifacts/',root),{recursive:true});
 writeFileSync(new URL('artifacts/marketing-v2-preview-deployment.json',root),JSON.stringify({worker,origin,source:sha,health,sandboxOrigin,productionSource:prodAfter.source,productionDomainUnchanged:true},null,2));
 console.log('Exact-source preview deployed and responding: '+origin);
}
