# Current Cloudflare baseline — 15 December 2026

## Preserved sources

- Protected main: 7f43970a968dd1fbd234f2e733d06d016f352eb1 (historical Modular catalogue and platform source).
- Independent marketing: b9aecc88e5b2995af0f9e5fa14840017fc93bc9c, branch fix/marketing-v2-acceptance, Worker proinspect-website, staging, https://proinspect-website.delicate-dream-e4c9.workers.dev/.
- Production: ca6c31b0e1c661698e5fe1b29cbd2c0ea4f2eafe, branch landing-page, Worker proinspect-platform, https://proinspect.systems. January prelaunch, existing accounts and private workflows retained.

The reconciliation commit uses the production commit and independent marketing commit as parents. Main history is an ancestor of production. Retain historical Modular components and catalogue while the independent marketing archive gate rejects retired categories. Shared informational RoomShare and subscription routes can render locally; production prelaunch redirects them and they remain noindex. No billing, database migrations, payment activation, credentials, DNS, Worker bindings or deployment branch changes are authorised by this integration.

## Releases

Owner decision: main deploys only to the existing independent marketing Worker proinspect-website. The previous fix/marketing-v2-acceptance branch is historical. The main-only marketing push/manual workflow builds, tests, dry-runs, deploys and verifies the exact source. Automatic production activation is suspended in this repository baseline. Production remains on landing-page / proinspect-platform / proinspect.systems, unchanged. The reconciliation workflow performs local checks only.

Public marketing pricing remains informational: Residential Outsourced $250/property/month, Co-Living $250/property + $50/room/month, RoomShare $100/room/month, excluding GST. Existing operational policy and accepted agreements remain unchanged. Terms, service allowances, RoomShare listings and checkout remain unapproved.

## UX direction

Preserve the established deep teal, gold and white brand, existing typography, direct header links and banner-led homepage. Improve decision-making with three audience pathways after the homepage introduction; keep each service banner intact. Organise RoomShare guidance by decision stage instead of repeating generic images. Provide breadcrumbs, consistent plan navigation, explicit per-plan links and a preselected calculator. Make monthly GST-inclusive pricing dominant, retain weekly and annual equivalents and GST-exclusive values, improve comparison table structure and horizontal scrolling, and show useful contact guidance when the preview gateway is unavailable. No new service promises or imagery are invented. Browser acceptance covers these navigation journeys at 390 and 1280 pixels; visual owner acceptance is a separate review.

## Verified deployment connection

Cloudflare API read on 15 December: the production Worker has a Workers Builds trigger including only the `landing-page` branch, with a version-upload command. The independent marketing Worker has no Workers Builds trigger; its GitHub Actions deployment is separate. The historical main-only production activation workflow is superseded by the suspended, credential-free workflow. No change to the existing landing-page build trigger or production bindings is part of the cutover.

Initial reconciliation checks: TypeScript, navigation/pricing/prelaunch/Modular boundary tests, the standalone build and the local marketing browser suite passed. Full local regression surfaced seven legacy assertions. The follow-up commit updates those assertions to verify the actual revised public behaviour, preserved operational price and prelaunch routing instead of relaxing acceptance. Full suites must be rerun on the new exact head.

## Sandbox operational connection and review items

The hosted marketing Worker now targets https://proinspect-v3-staging.delicate-dream-e4c9.workers.dev for account access, public leasing feed/photos and explicitly supported operational handoffs. Hosted marketing rejects any other platform origin. Local test connections stay local. The existing sandbox platform has isolated data/storage/queues and authentication; it is not being redeployed or migrated by the marketing workflow. Use synthetic records only. The standalone marketing form stays disabled until a sandbox-only signed enquiry receiver and Turnstile configuration are approved and verified. Do not copy production secrets into sandbox. Payment, guest checkout, invoicing and Connect remain disabled until the existing sandbox-only credentials and exact account are verified; no live charge or customer communication is authorised.

Historical percentage-based Co-Living utility/fee calculations and weekly Residential prices remain source records for review, not the current public offer. New browser tests verify fixed monthly fees, entered household costs, audience pathways and revised agreement disclosures. Historical Modular supplier content remains archived from the public website; the supplier link receives the existing high-contrast dark-band link style. Review legacy operational entitlements, agreements, remaining historic routes and payment activation separately.
