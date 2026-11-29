# ONB-001 - Onboarding Worker foundation (staging)

Status: proposed architecture, implemented read-only development shell. This is not a production release or a complete onboarding engine.

## Decision
Create separate application deployment boundaries within the existing monorepo. Retain one D1 database per environment. Keep existing platform as operational backend until an explicit approved migration. The new Worker is staging-only; no production routing, schema migration, queue consumption, payment, email, document or identity mutation is authorised by this change.

## Resources
- Worker: proinspect-onboarding-staging
- Branch: feature/onboarding-portal
- Backend binding PLATFORM_API -> proinspect-v3-staging.
- DB -> existing proinspect-v3-staging-data. In this shell, only fixed SELECT 1 is executed; the binding itself is not a read-only permission. Remove direct DB binding when readiness can be entirely provided by the backend.
- Existing DOCUMENTS, RESTRICTED_DOCUMENTS, EVENTS, BookingScheduler, PRIVATE_DOCUMENT_SCANNER and integration secrets remain owned by the backend. Do not create duplicate consumers or schedulers.
- Existing platform /api/health is called server-side. Only boolean checks returned. Do not implement a generic forwarding proxy.
- Public staging URL is a non-indexed, static design preview. No real data, uploads, forms or mutations. Protect with approved Access policy before accepting private information.
- Existing staging entry links are navigation only, not SSO. Existing host-only session cookies, origin validation and scoped permissions are unchanged.

## Integration work
1. Approve multi-application ADR replacing docs/ARCHITECTURE.md's single-Worker decision.
2. Extract React Router onboarding components and extend existing packages/onboarding registry with six categories; retain Strata, resident and Staff policies.
3. Add scoped backend operations (identity, eligibility, drafts, document grants, proposal, checkout, activation). Do not bypass server authorisation.
4. Implement short-lived destination-bound single-use auth handoffs; validate origin and return destinations, preserve revocation.
5. Design additive migration after reviewing current migration ledger, with typed links to existing tables and idempotent activation. No new production database.
6. Reuse existing specialist workflows: residential account-first property setup, reviewed commercial applications, co_living_onboarding_projects, capital projects, subscription contracts. Co-working intake and construction intake remain to be designed.
7. Keep Stripe webhooks, queue consumers, scheduler, restricted storage, scanner, mail and report handoffs with existing backend. Verify approvals and feature gates.
8. Run existing verification and isolated end-to-end tests before customer writes or production domain changes.

## Development
From repository root, using pinned Node/pnpm/Wrangler:
- node --test apps/onboarding/worker/app.test.mjs
- pnpm exec wrangler deploy --dry-run --config apps/onboarding/wrangler.jsonc
- pnpm exec wrangler deploy --config apps/onboarding/wrangler.jsonc (staging only, authorised operator)
The only deployed target in this configuration is proinspect-onboarding-staging. Never pass production resource IDs or credentials. Do not attach a production hostname.
