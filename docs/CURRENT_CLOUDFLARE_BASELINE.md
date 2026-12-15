# Current Cloudflare baseline — 15 December 2026

## Preserved sources

- Protected main: 7f43970a968dd1fbd234f2e733d06d016f352eb1 (historical Modular catalogue and platform source).
- Independent marketing: b9aecc88e5b2995af0f9e5fa14840017fc93bc9c, branch fix/marketing-v2-acceptance, Worker proinspect-website, staging, https://proinspect-website.delicate-dream-e4c9.workers.dev/.
- Production: ca6c31b0e1c661698e5fe1b29cbd2c0ea4f2eafe, branch landing-page, Worker proinspect-platform, https://proinspect.systems. January prelaunch, existing accounts and private workflows retained.

The reconciliation commit uses the production commit and independent marketing commit as parents. Main history is an ancestor of production. Retain historical Modular components and catalogue while the independent marketing archive gate rejects retired categories. Shared informational RoomShare and subscription routes can render locally; production prelaunch redirects them and they remain noindex. No billing, database migrations, payment activation, credentials, DNS, Worker bindings or deployment branch changes are authorised by this integration.

## Releases

The existing preview workflow still deploys only from fix/marketing-v2-acceptance, using the isolated marketing configuration, exact-source checks and no operational resource bindings. The production build guard still accepts main or landing-page; production release automation may be triggered by main verification. Before merging any integration PR, verify the actual Cloudflare build connection and the production activation policy; do not treat a PR as authorisation to release production. The new reconciliation workflow performs local checks only and does not use deployment credentials.

Public marketing pricing remains informational: Residential Outsourced $250/property/month, Co-Living $250/property + $50/room/month, RoomShare $100/room/month, excluding GST. Existing operational policy and accepted agreements remain unchanged. Terms, service allowances, RoomShare listings and checkout remain unapproved.
