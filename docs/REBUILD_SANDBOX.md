# ProInspect Rebuild development sandbox

The sandbox is deliberately isolated. It is active only with APP_ENV=staging, the exact Rebuild hostname, SANDBOX_MODE=true, EMAIL_PROVIDER=local, the dedicated synthetic database marker, and an independent encryption key. Production and shared staging never support role selection.

## Portal selection

Open /signin or /client on the Rebuild domain. The application directs you to /auth/staging. The existing owner-nominated Cloudflare Access policy admits testers once per Access session; it is a perimeter protection, not the identity used by ProInspect portals. The role selection screen then offers eight provisioned synthetic identities: landlord, agency, tenant, commercial, strata, resident, council and staff. No portal passwords, magic links, or separate role-by-role email verification are required. The development banner includes a Switch test portal link. Each role switch checks the signed tester assertion, uses the fixed synthetic account and the actual application membership checks, revokes the previous session and issues the normal host-only session for up to eight hours (bounded by tester access expiry). Staff is synthetic only. Normal sign-in and session creation routes are disabled in sandbox mode; production authentication is unchanged.

Do not remove the tester perimeter or allow an unrestricted public role selector. Never use real customer records, credentials or payment information. The current shared staging deployment must remain unchanged until the dedicated sandbox build is verified.

## Deployment prerequisites

The isolated D1 database, document and restricted R2 buckets, separate queue and dead-letter queue, and local scheduler are required. The provisioning script applies migrations and verifies the seed in the dedicated database. REBUILD_SANDBOX_DB_ID selects that database; the build helper derives SANDBOX_MODE=true and preserves the existing restricted Rebuild Access audience. SANDBOX_ENCRYPTION_KEY is the one required sandbox-only secret, separate from the production and shared-staging key. Generate a fresh random 32-byte base64 key using the standard secure credential management workflow and save it only as a Worker secret. The previous per-role password hashes and password generator are no longer required. Never commit secret values.

Normal staging and production configuration checks reject the sandbox settings. External provider credentials and live feature flags remain prohibited. Simulated email records SANDBOX_SIMULATED and does not send external email. Real Stripe payment, scanner, external reporting and signing are unavailable until sandbox adapters are added. No cron triggers. Retain existing release restrictions. Hosted acceptance must verify all eight roles, rejected unauthorised role selection, old-session revocation, logout, and isolated data bindings.
