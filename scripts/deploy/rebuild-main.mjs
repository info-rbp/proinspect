import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { sandboxConfig, assertSandboxConfig } from './sandbox-config.mjs';

const root = new URL('../../', import.meta.url);
const name = 'proinspect-rebuild';
const origin = 'https://proinspect-rebuild.delicate-dream-e4c9.workers.dev';
const dbId = 'e66b8ebc-637d-4737-8d47-b0fbec3c082c';
const aud = '51a53ffe08ac5e0e498e72d2a9d9fa908e0f824f41db96545b971112bbb92211';
const sandboxId=process.env.REBUILD_SANDBOX_DB_ID;
function check(c) {
  if(sandboxId)return assertSandboxConfig(c,sandboxId);
  assert.notEqual(c.vars?.SANDBOX_MODE,'true');
  assert.equal(c.name, name);
  assert.equal(c.vars.APP_ENV, 'staging');
  for (const v of ['APP_ORIGIN','MARKETING_ORIGIN','PLATFORM_ORIGIN']) assert.equal(c.vars[v], origin);
  assert.equal(c.vars.STAGING_ACCESS_AUD, aud);
  assert.equal(c.vars.EMAIL_PROVIDER, 'local');
  for (const [key,value] of Object.entries(c.vars)) {
    if (key.endsWith('_ENABLED')) assert.equal(value,'false',key + ' must be explicitly reviewed before activation');
    assert.ok(!/(SECRET|PRIVATE_KEY|API_KEY|ACCOUNT_ID|WEBHOOK_URL)$/.test(key), 'External provider credential or endpoint is not permitted in the rebuild manifest');
  }
  assert.equal(c.d1_databases?.length, 1);
  assert.equal(c.d1_databases[0].binding, 'DB');
  assert.equal(c.d1_databases[0].database_name, 'proinspect-v3-staging-data');
  assert.equal(c.d1_databases[0].database_id, dbId);
  assert.deepEqual(c.r2_buckets?.map(x=>[x.binding,x.bucket_name]), [['DOCUMENTS','proinspect-v3-staging-documents'],['RESTRICTED_DOCUMENTS','proinspect-v3-staging-restricted']]);
  assert.deepEqual(c.services, [{binding:'PRIVATE_DOCUMENT_SCANNER',service:'proinspect-private-document-scanner-staging'}]);
  assert.deepEqual(c.durable_objects?.bindings, [{name:'SCHEDULER',class_name:'BookingScheduler',script_name:'proinspect-v3-staging'}]);
  assert.equal(c.migrations?.length ?? 0,0,'Shared scheduler must not have any local migration');
  assert.deepEqual(c.queues?.producers,[{binding:'EVENTS',queue:'proinspect-rebuild-events'}]);
  assert.equal(c.queues?.consumers?.length,1);
  assert.equal(c.queues.consumers[0].queue,'proinspect-rebuild-events');
  assert.equal(c.queues.consumers[0].dead_letter_queue,'proinspect-rebuild-events-dlq');
  assert.equal(c.triggers?.crons?.length ?? 0,0);
  assert.equal(c.routes?.length ?? 0,0);
  assert.equal(c.preview_urls,false);
  assert.equal(c.keep_vars,true,'Preserve existing runtime secret bindings');
  for(const s of ['dd4f4bc7-cd24-433a-a9ee-d1ffbcc229ea','proinspect-platform-data','proinspect-production-documents','proinspect-platform-restricted-documents','proinspect-platform-events','https://proinspect.systems']) assert.ok(!JSON.stringify(c).includes(s),'Production resource: '+s);
}
// Only the main-branch Workers Builds trigger for this existing Worker may deploy.
assert.equal(process.env.WORKERS_CI,'1');
assert.equal(process.env.WORKERS_CI_BRANCH,'main');
assert.equal(process.env.WRANGLER_CI_OVERRIDE_NAME ?? name,name);
assert.equal(process.env.WRANGLER_CI_MATCH_TAG ?? '2ea601b5e6064f6caf61549d64456e93','2ea601b5e6064f6caf61549d64456e93');
const sha=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
assert.equal(sha,process.env.WORKERS_CI_COMMIT_SHA);
assert.match(sha,/^[a-f0-9]{40}$/);
const sourcePath=new URL('apps/platform/wrangler.jsonc',root);
const sourceText=readFileSync(sourcePath,'utf8');
const source=JSON.parse(sourceText);
const target=sandboxId?sandboxConfig(source.env.rebuild,sandboxId):source.env.rebuild;
check(target);
const action=process.argv[2];
assert.ok(['build','dry-run','deploy'].includes(action));
const env={...process.env,WORKERS_CI:'0',CLOUDFLARE_ENV:''};
if(action==='build') {
  // The staging scheduler is owned by its existing Worker. Do not inherit
  // the local or production Durable Object migration in the Vite output.
  const buildConfig={...source,...target,migrations:target.migrations??[]};
  delete buildConfig.env;
  check(buildConfig);
  try {
    writeFileSync(sourcePath,JSON.stringify(buildConfig,null,2)+'\n');
    execFileSync('pnpm',['--dir','apps/platform','build'],{cwd:root,env,stdio:'inherit'});
  } finally {
    writeFileSync(sourcePath,sourceText);
  }
}
const pointerPath=new URL('apps/platform/.wrangler/deploy/config.json',root);
const pointer=JSON.parse(readFileSync(pointerPath,'utf8'));
const path=new URL(pointer.configPath,pointerPath);
const compiled=JSON.parse(readFileSync(path,'utf8'));
check(compiled);
if(action!=='build'){
  const args=['--dir','apps/platform','exec','wrangler','deploy','--config',path.pathname,'--var','BUILD_SHA:'+sha];
  if(action==='dry-run')args.push('--dry-run');
  execFileSync('pnpm',args,{cwd:root,env:{...env,CLOUDFLARE_ENV:''},stdio:'inherit'});
}
console.log('Verified rebuild-only target ('+(sandboxId?'dedicated sandbox':'shared staging')+') for '+sha);
