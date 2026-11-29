# ProInspect public website design guide

**Version:** 1.1 — 29 November 2026  
**Status:** Owner-authorised application design reference. The refactor is subject to repository review and release acceptance.  
**Frozen reference:** `main` at `bfcf1969e639aea0a69978781ce83ffa9dc2db9f`.  
**Scope:** Governing public website presentation and review standard. The implementation applies this guide to existing public pages while preserving catalogue identities, availability, pricing, legal duties, workflow permissions and operational release controls. This guide does not approve production activation.

## 1. Governing design approach

Use the Home page as the master visual framework for all primary menu landing pages. Retain the common header and compact footer, professional property photography, existing brand colours and typography, content width and spacing, editorial heading hierarchy, card treatments, alternating white/neutral/deep-green backgrounds, split image/text features, icon-based commitment panels and clear customer actions.

Each page tells a story suited to its subject, not an identical sequence imposed on every page. Use the existing application components and styles first. Treat earlier implementation notes as historical snapshots, not competing authorities for current prices or service availability. Current catalogue, approved public facts, actual route and permission gates, published legal/approval state, and the controlled release policy govern what can be represented.

### Home reference

The nine content banners include the hero: (1) hero, (2) Residential and Co-Living cards, (3) Commercial and Co-Working cards, (4) Construction, Modular and Maintenance cards, (5) Properties Available, (6) Innovation, (7) Subscriptions, (8) Customer Commitment, (9) Registration. Global header and footer sit outside the nine. See [home.tsx](../apps/marketing/app/routes/home.tsx).

### Reusable banner vocabulary

| Pattern | Required elements and use |
| --- | --- |
| Hero | Breadcrumb on non-home marketing pages; eyebrow, one H1, succinct service-specific lead, appropriate photo and clear primary/secondary action. |
| Introduction | H2 and short audience-relevant copy; optional at-a-glance panel. |
| Solution cards | Consistent image crop, H3, short description and meaningful destination link. Use two/three-column grids or responsive lists as appropriate. |
| Split feature | Substantial image or genuine approved/synthetic labelled deliverable preview, H2, evidence-led copy and contextual action. Alternate media position only when it preserves reading order. |
| Process | Ordered, numbered steps with concrete customer and ProInspect responsibilities; no implied automatic approvals. |
| Commitment | Icon/heading/copy columns; no invented testimonials, accreditations, guarantees or statistics. |
| FAQ | Accessible disclosures with real questions; distinguish services, eligibility and scope. |
| Conversion | Clear final action matched to the active service's real destination, with material terms and limitations visible at the point of decision. |

Reuse `MarketingHeader`, `MarketingFooter`, `EditorialHero`, `BrandImage`, `ServiceSection`, `ServiceTiles`, `ServiceFeature`, `ServiceFaq`, `ServiceCta`, `MarketingFaq` and the existing editorial CSS as suitable. Existing functional booking, applicant and portal components are not to be replaced by marketing patterns. New components or image assets require their own review.

## 2. Primary landing page architecture (endorsed direction)

Standard 7–9 principal bands: hero; introduction; solutions; customer groups; process; distinctive feature; ongoing support; commitment/FAQ; conversion. Combine or omit irrelevant bands rather than inventing content. Primary header routes and secondary navigation remain the existing source of truth until a specific change is authorised.

| Primary page | Planned narrative following the hero (adapt as needed) | Main action |
| --- | --- | --- |
| Residential (/residential) | Property needs; eight residential solution categories; private landlords and agencies; instruct/arrange/deliver/report; connected property records; existing residential subscription; commitment/FAQ; next step. | Explore residential solutions; authorised account/quote. |
| Commercial (/commercial) | Proposed solutions; office/retail/industrial/mixed use; discuss/assess/agree; tailored property scope; proposed commercial subscription; approach; enquiry. | Discuss requirements, editorial/enquiry only. |
| Co-Spaces (/co-spaces) | Shared property potential; Co-Living and Co-Working; property setup; assessment-to-operation overview; advertised spaces; ongoing support concepts; privacy/comfort; enquiry. | Explore Co-Living/Co-Working. |
| Maintenance (/maintenance) | Property care; attendance/preventative care/coordination/completed works; property settings; report/assess/approve/complete; documented outcomes; subscription context; approval/accountability; next step. | Explore support or discuss requirements. |
| Modular (/modular) | Modular possibilities; potential applications; concept/site considerations; discuss/assess/review; related property services; defined scope; enquiry. | Discuss a project, without creating an unapproved offering. |
| Construction (/construction) | Proposed project support; possible coordination/attendance/progress/handover; project types; discussion/planning/review; visibility; related services; boundaries; enquiry. | Discuss a project, editorial/enquiry only. |
| Tenants (/tenants) | Assistance cards; browse/inspect/apply; inspection guidance; existing tenancy guidance; maintenance and urgent routing; authorised workspace; FAQ; next step. | Find assistance; access workspace or recover application. |
| Leasing (/leasing) | Actual listing search/filter results should take priority; property cards; published sessions; search/inspect/register/apply; application recovery; tenant guidance. No fictitious live listings or disabled-market applications. | Search/browse properties. |
| Subscriptions (/subscriptions) | Ongoing support overview; five proposed concept tiles; existing Residential details; register/review/agree; defined scope; individual service alternatives; agreement FAQs; next step. | Explore information and approved terms; no automatic subscription. |
| Information (/information) | About/company information; resources and service finder; approach; assistance; legal/policy links; next step. | Find information or contact ProInspect. |

Commercial and Construction editorial routes must remain subject to existing retired acquisition restrictions. Modular, Co-Working and new subscription concepts must not be represented as activated services. Existing legal, pricing and activation restrictions take precedence over illustrative design content.

## 3. Page types below the primary level

| Page type | Structure and design emphasis |
| --- | --- |
| Secondary service category | 5–7 major bands: breadcrumb/hero, category purpose, featured solutions using alternating split features or photo cards, additional options, preparation/authority context, related categories/FAQ, appropriate CTA. Example: /residential/services/property-inspections. |
| Individual service detail | 4–6 major bands containing service-specific introduction, scope, deliverable, process, guidance and booking. Use a consistent layout template with service-specific data, not repeated generic claims. |
| Audience or engagement page | Audience-specific hero, their needs, relevant solutions, agreed delivery and role boundaries, related resources/CTA. |
| Resource or comparison article | Restrained editorial header, readable single main text column, meaningful H2/H3, comparison table when useful, related service links, source/review information as applicable. Avoid duplicative sales banners. |
| Help Centre / FAQ | Search or grouped questions when supported; accessible disclosure, task links, escalation to proper contact. |
| Example reports | Labelled synthetic or explicitly authorised redacted demonstration; annotated explanation, link to related service. No issued report, tenant identifier, private photo, statutory approval or fixed-format claim without evidence. |
| Listing catalogue | Search and filters, true published results, meaningful empty state, responsive photo cards. Do not substitute promotional banners for search results. |
| Listing detail | Actual published gallery, property facts and representative, available inspection sessions, conditional registration/application/interest actions, notices and related guidance. |
| Legal/policy | Document-style reading layout, stable section anchors where appropriate, current version/effective date and approval state where available. Do not present drafts as operative terms or index restricted pages. |
| Transactional and authentication | One task, clear stage indicator when multi-step, explicit required fields, validation, recovery/error states, privacy and authorisation cues; retain existing security gates. |
| Authenticated workspace | Existing role-based navigation and functional layouts, scoped records, status and safe actions; not a marketing banner page. |

## 4. Individual service page pattern

The H1 must be the exact catalogue service name; an editorial benefit line is subordinate. The page answers what the service is, for whom and when, what is included/excluded, what it produces, what the customer must provide, how delivery works, and how to proceed. Six major bands are recommended for complex inspection services; merge minor sections for simpler services without removing material disclosures.

| Band | Design and content |
| --- | --- |
| 1. Service hero | Breadcrumbs, catalogue name H1, concise purpose and audience/timing, appropriate photograph, primary account/booking intent and secondary quote/enquiry. Place pricing/appointment qualification adjacent to the CTA. |
| 2. Purpose and scope | Explanation and at-a-glance preparation. Three cards or accessible groups for typical activities, exclusions, intended deliverables. State authority, coverage and scope limitations. |
| 3. Documented outcome | Split feature showing an explanatory, synthetic or authorised redacted result with clear label, typical evidence fields and connection to authorised records. Link to example reports or comparison guide. Non-report services may show a suitable work record instead. |
| 4. Delivery and preparation | Numbered process from instruction, scope/access confirmation, attendance and issued result; preparation checklist, before/after responsibilities and limitations. |
| 5. Guidance and related services | Service-specific FAQ, suitable use cases and context-driven related service links. Compare different service purposes without suggesting equivalence. |
| 6. Booking and conversion | One-off service vs existing approved entitlement; individual prices available through sign-in or quote; travel, urgency and specialist extras agreed; no appointment until confirmation; free account does not activate a paid subscription. Appropriate primary booking-intent CTA and secondary enquiry. |

Keep primary actions consistent through hero and closing band. Use correct service IDs and route builders. Do not create a separate public booking form, guest bypass, direct checkout or new entitlement as a design change.

## 5. Worked example — Property Condition Report (PCR)

**Existing canonical URL:** `/services/property-condition-report`  
**Discovery:** Home → Residential → Property Inspections → PCR (existing catalogue link). Maintain actual catalogue/family breadcrumb links Home → Services → Inspections → Property Condition Report (PCR) unless separately approved.  
**Audience:** Residential landlords and authorised property managers preparing an incoming tenancy condition record.  
**Design status:** Reference implementation in the common individual service route. The PCR example uses existing approved imagery and a synthetic room-entry preview; dedicated photographic assets require separate review.

### Banner 01 — Hero (white/neutral, two columns)
- Eyebrow: Residential property inspections.
- H1: Property Condition Report (PCR).
- Benefit message: Start the tenancy with a clear record of your property's condition.
- Lead: Establish a room-by-room record of visible condition at the beginning of a residential tenancy. A structured record and relevant photographs provide a reference for later discussions.
- Photo direction: professional residential interior being documented, without visible identifying records or staged claims of actual attendance; use a suitable existing approved image, otherwise specify a new approved asset.
- Primary CTA: **Sign in to view pricing** → `/book/property-condition-report`. Secondary CTA: **Request a quote** → `/contact?service=property-condition-report`. Keep actual scope, timing and fee confirmation note.

### Banner 02 — What a PCR records (neutral, explanatory content + three scope cards)
- Purpose: establish incoming visible condition, not a routine or final inspection.
- Audience and preparation: property/tenancy details, available inventory, authorised access.
- Typical activities: record agreed premises and nominated fixtures; room-by-room observations and relevant supplied inventory; appropriate photographic evidence.
- Not included: hidden-defect/building compliance expert assessment; legal responsibility determination; automatic statutory service.
- Intended output: structured incoming-condition report using the applicable approved template, with supporting observations and photographs where relevant.
- The existing project comparison guide refers to prescribed WA Form 1; retain applicable-template/approval controls and verify current requirements before publication. This design guide is not a legal determination.

### Banner 03 — What you receive (deep-green or contrasting split feature)
- Heading direction: A useful starting point for the life of the tenancy.
- Illustration: mock room entry (e.g. Kitchen / walls / visible scuff marks / sample photo placeholder); no actual customer information, signature, live record, approved statutory-form claim or simulated official form.
- Show location/item, observation, relevant photographs, dates/record context and issued report availability in the authorised account.
- Prominent label: ILLUSTRATIVE EXAMPLE — not an issued PCR or approved statutory form.
- Link to `/example-reports` and `/resources/routine-inspection-vs-pcr`.

### Banner 04 — How it works (white, numbered sequence)
1. Provide property, tenancy and relevant inventory details.
2. Agree instructions, lawful access, timing, scope and applicable fees.
3. Attend the property and document agreed accessible areas and visible condition.
4. Review/issue the appropriate record through the authorised process; the responsible party manages the applicable tenancy issue/response process.
Show a compact preparation checklist. Do not promise a fixed duration, turnaround, notice period or a confirmed appointment. Tenant review/response remains a separate recorded step.

### Banner 05 — Questions and related services (neutral)
- What is the difference between a PCR and a routine inspection?
- Can a tenant review and comment on the report?
- Does a PCR establish fault, repair liability or a bond deduction? No automatic decision.
- Does requesting a service confirm the appointment? No.
- Use-case cards: new tenancy incoming record; inventory and fixture photography where commissioned.
- Related catalogue links: Routine Inspection (`/services/routine-inspection`), Final / Exit Inspection (`/services/final-exit-inspection`), Key Handover and Collection (`/services/key-handover-collection`).

### Banner 06 — Arrange a Property Condition Report (deep-green conversion)
- Primary: Sign in to view pricing / see booking options (`/book/property-condition-report`).
- Secondary: Request a quote (`/contact?service=property-condition-report`).
- One-off instruction without subscription; existing approved entitlements subject to scope and availability; free account does not start paid subscription.
- Coverage: existing approved Perth and Peel service reference, other locations by request; quote and access/availability confirmation.
- No public fixed individual-service rates, fabricated report, promise of statutory issuance or automated booking.

### Map from existing implementation

The shared service detail route reuses EditorialHero, ServiceSection, ServiceFeature, ServiceProcess, ServiceTiles, MarketingFaq and ServiceCta. The six bands are marked by data-public-band and retain source catalogue, scope, editorial, examples, booking and related-service definitions. PCR-specific steps and a labelled synthetic room record illustrate the intended outcome; no actual reporting or tenancy workflow changes.

## 6. Design acceptance checklist

- One H1; logical H2/H3 hierarchy and semantic landmarks; global header/footer and contextual breadcrumbs; real links with clear names.
- Readable mobile stacking, consistent image aspect ratio/crop, no horizontal overflow at 320px/390px/tablet/desktop, visible keyboard focus, dropdown/FAQ operation and accessible colour contrast. No essential information dependent on colour or decorative imagery.
- Reuse existing optimised image pipeline, descriptive alt text for meaningful imagery, decorative empty alt text where appropriate, stable dimensions and appropriate lazy loading. No customer data in public assets.
- Match intended catalogue service, scope, related services and route targets; check role boundaries, private prices, no false reservation, account/subscription separation, disabled routes and noindex restrictions.
- Preserve real legal and approval states; verify statutory references and marketing claims before public use. Do not substitute this guide for operational requirements.
- Capture actual desktop/mobile browser evidence and compare against the approved Home visual baseline; run applicable accessibility, navigation, integration and performance acceptance tests, then follow [PRODUCTION_RELEASE_POLICY.md](PRODUCTION_RELEASE_POLICY.md). Review at component/page level before requesting release.
- Distinguish proposed design, implemented code, verified build and live production evidence. Never claim a future layout is already live.

## Reference implementation and content contracts

- [Home](../apps/marketing/app/routes/home.tsx), [global chrome](../apps/marketing/app/components/site-chrome.tsx), [public navigation](../packages/marketing/public-navigation.ts), [editorial hero](../apps/marketing/app/components/editorial.tsx), [service components](../apps/marketing/app/components/service-page.tsx).
- [Residential categories](../packages/marketing/residential-categories.ts), [category route](../apps/marketing/app/routes/residential-service-category.tsx), [individual service route](../apps/marketing/app/routes/service.tsx), [catalogue](../packages/service-catalogue/index.ts).
- [Service editorial](../packages/marketing/service-editorial.ts), [service scopes](../packages/marketing/service-scopes.ts), [service focus and guides](../packages/marketing/content.ts), [related services](../packages/marketing/related-services.ts), [public facts](../packages/marketing/public-facts.ts).
- [Example reports](../apps/marketing/app/routes/example-reports.tsx), [booking intent](../apps/platform/app/routes/booking-intent.tsx), [residential policy](../packages/domain/residential-policy.ts).
- [Controlled production release](PRODUCTION_RELEASE_POLICY.md).

The owner has authorised applying this presentation guide to public pages. Operational workflow, permission, database, payment, deployment and configuration changes require separate approval. Main and production activation remain subject to review and release acceptance.

## 7. Application implementation scope

The public presentation refactor uses the existing Home page as the unchanged visual reference. All ten primary header pages apply the framework, with listings retaining search/results priority and tenant assistance retaining task-oriented icon links. Existing longer Co-Living pages remain in place where already aligned. The Residential service directory and eight category pages use contextual breadcrumbs, featured options, process and final action; all eligible individual catalogue services use the common six-band template. Co-Working remains introductory and enquiry-only. Guide articles and legal information now use a readable document column; legal content, approval state and indexing remain sourced from the existing loader. The Help Centre retains grouped disclosures. Existing property listing detail, service finder, booking, authentication, applications, and private workspaces retain their functional templates and controls; they are not rebuilt as marketing pages.

Use existing image assets for illustrative sector photography. The PCR preview is a synthetic room entry with a labelled photo placeholder, not an approved form or actual evidence. Dedicated new images or report templates require further review. All individual-service prices, booking identities, service scopes and legal approval states are unchanged.

The public acceptance suite covers the ten header routes, representative secondary routes and PCR/routine detail layouts at mobile and desktop sizes, axe, Chromium/Firefox/WebKit, six-band contract and all eligible service IDs, pricing/booking/retired route boundaries, document reading layout and lab performance. The full operational suite continues using its isolated dev fixture, including dev-only offline module imports; compiled-preview public acceptance is separate and remains required. The previous merged baseline had operational test failures when the full suite was switched to preview; restoring the local test harness does not change production authentication or relax acceptance. Actual results and visual review must be recorded before merge or activation.
