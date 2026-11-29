import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
 testDir:'tests/marketing-v2-browser',
 fullyParallel:false,
 workers:1,
 timeout:120000,
 expect:{timeout:15000},
 reporter:[['list'],['json',{outputFile:'artifacts/marketing-v2-results.json'}]],
 use:{baseURL:'http://127.0.0.1:5174',trace:'retain-on-failure',screenshot:'only-on-failure'},
 projects:[{name:'chromium',use:{...devices['Desktop Chrome']}}],
 webServer:{command:'pnpm --dir apps/marketing dev',url:'http://127.0.0.1:5174/api/health',reuseExistingServer:!process.env.CI,timeout:120000},
});
