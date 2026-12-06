import assert from 'node:assert/strict';
export const SANDBOX_PREFIX='proinspect-rebuild-sandbox';
const existingIds=new Set(['dd4f4bc7-cd24-433a-a9ee-d1ffbcc229ea','e66b8ebc-637d-4737-8d47-b0fbec3c082c','421f914b-06ad-473e-968c-33ce8bfa2b06','7ebd20a0-f320-468b-a60a-bb4aff8c1725','06d03083-257c-4187-ad88-f207dfd0c401','777186a0-e6ca-43f5-8f50-448bd4454046','29d715f5-0a9e-467c-9e6f-f53b989b00a8','9e9d4e61-eb82-456e-a031-d82c58aa5b39','5cb81004-070c-4ef8-af28-e09749c46494','66114e4f-797a-4fe4-9cfd-eb808279e6a3','7a5df543-ac2b-4301-a95b-2b713cf42b9a']);
export function validSandboxId(id) {
 assert.match(id??'',/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/);
 assert(!existingIds.has(id),'Sandbox may not bind any pre-existing account database.');
 return id;
}
export function sandboxConfig(config,id) {
 const copy=structuredClone(config);
 copy.vars={...copy.vars,SANDBOX_MODE:'true'};
 assert.equal(copy.vars.STAGING_ACCESS_AUD,'51a53ffe08ac5e0e498e72d2a9d9fa908e0f824f41db96545b971112bbb92211','Existing owner-nominated tester gate is required');
 copy.d1_databases=[{binding:'DB',database_name:SANDBOX_PREFIX+'-data',database_id:validSandboxId(id),migrations_dir:'../../database/migrations'}];
 copy.r2_buckets=[{binding:'DOCUMENTS',bucket_name:SANDBOX_PREFIX+'-documents'},{binding:'RESTRICTED_DOCUMENTS',bucket_name:SANDBOX_PREFIX+'-restricted'}];
 copy.services=[];
 copy.durable_objects={bindings:[{name:'SCHEDULER',class_name:'BookingScheduler'}]};
 copy.migrations=[{tag:'sandbox-v1',new_sqlite_classes:['BookingScheduler']}];
 copy.queues={producers:[{binding:'EVENTS',queue:SANDBOX_PREFIX+'-events'}],consumers:[{queue:SANDBOX_PREFIX+'-events',dead_letter_queue:SANDBOX_PREFIX+'-events-dlq',max_batch_size:10,max_retries:3}]};
 copy.triggers={crons:[]};
 return copy;
}
export function assertSandboxConfig(c,id) {
 assert.equal(c.name,'proinspect-rebuild');
 assert.equal(c.vars.APP_ENV,'staging');
 assert.equal(c.vars.SANDBOX_MODE,'true');
 assert.equal(c.vars.EMAIL_PROVIDER,'local');
 assert.equal(c.vars.STAGING_ACCESS_AUD,'51a53ffe08ac5e0e498e72d2a9d9fa908e0f824f41db96545b971112bbb92211');
 assert.equal(c.vars.APP_ORIGIN,'https://proinspect-rebuild.delicate-dream-e4c9.workers.dev');
 assert.deepEqual(c.d1_databases,[{binding:'DB',database_name:SANDBOX_PREFIX+'-data',database_id:validSandboxId(id),migrations_dir:'../../database/migrations'}]);
 assert.deepEqual(c.r2_buckets,[{binding:'DOCUMENTS',bucket_name:SANDBOX_PREFIX+'-documents'},{binding:'RESTRICTED_DOCUMENTS',bucket_name:SANDBOX_PREFIX+'-restricted'}]);
 assert.deepEqual(c.durable_objects?.bindings,[{name:'SCHEDULER',class_name:'BookingScheduler'}]);
 assert.deepEqual(c.migrations,[{tag:'sandbox-v1',new_sqlite_classes:['BookingScheduler']}]);
 assert.deepEqual(c.queues?.producers,[{binding:'EVENTS',queue:SANDBOX_PREFIX+'-events'}]);
 assert.equal(c.queues?.consumers?.length,1);
 assert.equal(c.queues.consumers[0].queue,SANDBOX_PREFIX+'-events');
 assert.equal(c.queues.consumers[0].dead_letter_queue,SANDBOX_PREFIX+'-events-dlq');
 assert.equal(c.services?.length??0,0);
 assert.equal(c.triggers?.crons?.length??0,0);
 assert.equal(c.routes?.length??0,0);
 assert.equal(c.preview_urls,false);
 assert.equal(c.keep_vars,true);
 for(const [key,val] of Object.entries(c.vars)) {
  if(key.endsWith('_ENABLED'))assert.notEqual(val,'true');
  assert(!/(SECRET|PRIVATE_KEY|API_KEY|ACCOUNT_ID|WEBHOOK_URL)$/.test(key));
 }
 for(const key of ['MARKETING_ORIGIN','PLATFORM_ORIGIN'])assert.equal(c.vars[key],c.vars.APP_ORIGIN);
 assert(!JSON.stringify(c).includes('proinspect-platform-data'));
 assert(!JSON.stringify(c).includes('proinspect-v3-staging'));
 return true;
}
