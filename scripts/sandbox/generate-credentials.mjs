// Generate distinct random test-only passwords. Do not run in CI or commit the outputs.
import { randomBytes, createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
assert(!process.env.CI,'Generate credentials on a trusted local machine only');
const roles=['landlord','agency','tenant','commercial','strata','resident','council','staff'];
const passwords=Object.fromEntries(roles.map(role=>[role,randomBytes(24).toString('hex')]));
const hashes=Object.fromEntries(roles.map(role=>[role,createHash('sha256').update('proinspect-sandbox-v1:'+role+':'+passwords[role]).digest('hex')]));
mkdirSync('artifacts/sandbox-private',{recursive:true,mode:0o700});
writeFileSync('artifacts/sandbox-private/accounts.json',JSON.stringify(passwords,null,2)+'\n',{mode:0o600,flag:'wx'});
writeFileSync('artifacts/sandbox-private/password-hashes.json',JSON.stringify(hashes),{mode:0o600,flag:'wx'});
console.log('Generated separate local credential and hash files. Never upload accounts.json or send it in logs.');
