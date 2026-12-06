import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sandboxConfig,assertSandboxConfig,validSandboxId} from '../scripts/deploy/sandbox-config.mjs';
const config=JSON.parse(readFileSync('apps/platform/wrangler.jsonc','utf8')).env.rebuild;
const id='b1234567-1111-2222-3333-abcdef123456';
test('sandbox uses only new resources and does not mutate shared configuration',()=>{
 const original=JSON.stringify(config);
 const s=sandboxConfig(config,id);
 assertSandboxConfig(s,id);
 assert.equal(JSON.stringify(config),original);
 assert.equal(s.vars.SANDBOX_MODE,'true');
 assert.equal(s.durable_objects.bindings[0].script_name,undefined);
});
test('reject shared and production resources',()=>{
 for(const id of ['dd4f4bc7-cd24-433a-a9ee-d1ffbcc229ea','e66b8ebc-637d-4737-8d47-b0fbec3c082c',''])assert.throws(()=>validSandboxId(id));
 const s=sandboxConfig(config,id);
 s.r2_buckets[0].bucket_name='proinspect-production-documents';
 assert.throws(()=>assertSandboxConfig(s,id));
});
