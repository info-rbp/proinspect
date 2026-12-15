import { defineConfig, devices } from '@playwright/test';
const hosted=process.env.MARKETING_V2_HOSTED==='1';
const preview='https://proinspect-website.delicate-dream-e4c9.workers.dev';
export default defineConfig({
 testDir:'tests/marketing-v2-browser',
 fullyParallel:false,
 workers:1,
 timeout:120000,
 expect:{timeout:15000},
 reporter:[['list'],['json',{outputFile:hosted?'artifacts/marketing-v2-hosted-results.json':'artifacts/marketing-v2-results.json'}]],
 use:{baseURL:hosted?preview:'http://127.0.0.1:5174',trace:'retain-on-failure',screenshot:'only-on-failure'},
 projects:[{name:'chromium',use:{...devices['Desktop Chrome']}}],
 webServer:hosted?undefined:{command:process.env.MARKETING_V2_BUILT==='1'?'pnpm --dir apps/marketing preview --host 127.0.0.1 --port 5174 --strictPort':'pnpm --dir apps/marketing dev',url:'http://127.0.0.1:5174/api/health',reuseExistingServer:!process.env.CI,timeout:120000},
});
