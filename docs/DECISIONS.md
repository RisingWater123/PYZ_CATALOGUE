# Decision Register — PYZ Enterprises Online Product Catalogue

**Status key:** Proposed = recommendation awaiting owner approval; Approved = explicitly accepted by owner; Rejected = explicitly declined; Superseded = replaced by a later decision.  
**Last updated:** 2026-12-03

Decisions are presented to the owner one at a time. A recommendation is not an approval. Record the owner's answer and date before treating a decision as approved.

## D-001 — Public listing content

**Status:** Partially superseded by D-011  
**Type:** Business requirement  
**Question:** What information should a public catalogue item show? This decision applies to both product and service listings where relevant; service-specific fields can be decided later.

### Option A — Basic listing (recommended)

Show an owner-provided title, category, short description, and an optional image. Keep technical specifications and brand/model out of the initial public listing until the business confirms which fields and values are useful and consistently available.

- **Advantages:** simple to maintain; less risk of inconsistent technical data; fits a first catalogue release with limited content.
- **Disadvantages:** visitors may need to inquire to compare technical details; fewer filter/search options.

### Option B — Technical listing

Show title, category, brand/model, image, description, and a structured technical-specification list, with the administrator entering the specifications.

- **Advantages:** gives technical buyers more information before contacting PYZ; can support more useful product comparison.
- **Disadvantages:** requires a specification schema and ongoing data accuracy; product families may need different fields; more admin effort and design decisions.

### Option C — Owner-configurable details

Show a basic listing, while allowing the administrator to add optional brand/model and named specification rows per item.

- **Advantages:** accommodates varied products without requiring one universal specification schema; can grow with the catalogue.
- **Disadvantages:** more complex entry and presentation; inconsistent labels/units can make comparison difficult; still requires rules for validation and display.

**Recommendation:** Option A for the initial release. It meets the confirmed catalogue goal with the least data and administration burden. Add structured or configurable technical details only after PYZ confirms what information it wants to maintain and publish.

**Owner decision:** Option A established the initial listing fields. D-011 later approves owner-provided brand labels and technical specifications for public display, superseding the earlier exclusion of those two fields. Product model remains excluded unless separately approved.  
**Decision date:** 2026-12-03 (Asia/Singapore).

## D-002 — Public rendering and frontend framework

**Status:** Approved — Option B  
**Type:** Architecture decision  
**Question:** How should public product pages be rendered so catalogue changes appear without manually redeploying the website, while balancing search visibility, free-tier usage, and implementation complexity?

### Option A — React + Vite single-page application

Serve a static React application from Netlify; it requests the current published catalogue from Supabase in the browser.

- **Advantages:** smallest runtime footprint; no per-page server rendering function; immediate database updates; simplest deployment and low ongoing compute use.
- **Disadvantages:** initial HTML contains little catalogue content; product-specific metadata and social previews are difficult; client-rendered pages are less reliable for search indexing.

### Option B — Next.js App Router with server-rendered public pages (recommended)

Render the published catalogue on the server for public requests, generate product-specific metadata, and use interactive client-rendered components for dashboard workflows. Netlify's Next.js adapter provisions a serverless function for SSR; public data still must be filtered by Supabase RLS.

- **Advantages:** product content and metadata are present in the initial HTML; published database changes can show without a site build/deploy; one React framework can host both public and admin routes.
- **Disadvantages:** more framework/runtime complexity; SSR consumes Netlify compute credits and produces Supabase reads/egress; free-tier headroom depends on actual visitor and cache behavior.

### Option C — Static pre-render with automated rebuilds

Generate public HTML from catalogue data during builds and trigger builds automatically when published content changes.

- **Advantages:** strong initial HTML and CDN performance; low request-time compute.
- **Disadvantages:** every published change needs a build/deploy cycle; adds a webhook/trigger path and consumes production-deploy credits; updates may be delayed or fail if the build pipeline fails.

**Recommendation:** Option B, with a deliberately small SSR surface limited to public catalogue routes and an interactive admin dashboard. It best balances indexable product detail with the confirmed no-manual-redeployment requirement. Confirm the hosting-credit budget with actual traffic before production; if zero request-time compute is the priority, Option A is the simpler fallback with an explicit SEO tradeoff.

**Owner decision:** Option B approved by the project owner. Use Next.js App Router with server-rendered public catalogue routes and interactive dashboard workflows.  
**Decision date:** 2026-12-03 (Asia/Singapore). Phase 2 was approved by the project owner on 2026-12-03.

## D-003 — Phase 3 visual direction and interface proposal

**Status:** Approved — Option A, revised design  
**Type:** UI/UX design decision  
**Question:** Which visual direction should the public catalogue and administrator dashboard use?

### Option A — Equipment-distributor catalogue (recommended)

Use a compact technical-blue masthead, category-led browsing, a clean light product grid, and a focused product detail/inquiry path. The admin uses a restrained left navigation and dedicated product entry form, with no commerce operations modules.

- **Advantages:** follows the supplied radio catalogue and product-management references; emphasizes product browsing and inquiry; avoids unsupported product claims or marketplace behavior; simple tokens remain easy to maintain.
- **Disadvantages:** no official logo, product photography, or brand palette was supplied; illustrative placeholders must be replaced only with owner-provided assets.

### Option B — Dark technical console

Charcoal surfaces, orange accents, and dense technical panels.

- **Advantages:** strong technical character; can work well for data-heavy admin tools.
- **Disadvantages:** risks making a public catalogue feel like monitoring software; long-form reading is less comfortable.

### Option C — Bright corporate blue

White surfaces, saturated blue actions, and cool gray separators.

- **Advantages:** familiar, clear, and easy to scan; broad professional appeal.
- **Disadvantages:** less distinctive for this supplier context; may feel generic without PYZ brand assets.

**Recommendation:** Option A. The revised prototype uses category navigation, product-first cards, light blue and light green decorative surfaces, an automatically advancing featured-product slider with manual controls, and a focused admin editor with approved site-identity and featured-product controls. Red is reserved for semantic error indicators. All sample records are marked as mock content.

**Owner decision:** The project owner approved the revised Phase 3 design on 2026-12-03. Accepted direction includes light blue and light green decorative surfaces, no invented logo mark, administrator-editable site identity, the “Request for quotation” label, no “Browse products” button, and an administrator-managed automatic product slider with circular selectors and no pause/play button or arrows. Red is reserved for semantic error indicators.  
**Decision date:** 2026-12-03 (Asia/Singapore).

## D-004 — Administrator customization of public site identity

**Status:** Approved  
**Type:** Business requirement / scope update  
**Owner decision:** The administrator can customize the public header identity: display name, catalogue descriptor/tagline, and optional logo. This is a narrow site-identity capability, not general company-content management. The prototype previews text and a selected logo locally; production file validation, storage, and permissions remain technical design requirements.  
**Decision date:** 2026-12-03 (Asia/Singapore).

## D-005 — Admin-managed homepage product slider

**Status:** Approved — Option B with administrator customization  
**Type:** Business requirement / scope update  
**Question:** How should the homepage introduce featured catalogue products?

### Option A — One replaceable landscape image

Show one static image selected by the administrator.

- **Advantages:** simple content workflow; no slide navigation or motion behavior to maintain.
- **Disadvantages:** does not showcase multiple catalogue listings; separate promotional image management would need definition.

### Option B — Product slider managed from the catalogue (approved)

Show selected published product listings in a public homepage slider. In the administrator dashboard, choose which published listings to feature and set their order.

- **Advantages:** reuses catalogue records; changes to publication status can flow into the public view; does not require a separate promotional content manager.
- **Disadvantages:** needs accessible slide controls and image/fallback behavior; adds a small homepage management workflow.

**Owner decision:** Option B approved. The administrator should customize the slider by selecting published product listings and arranging their order. The slider automatically advances; visitors select a slide using circular indicators. There are no previous/next arrows or pause/play button. Rotation pauses on hover or keyboard focus and starts paused when reduced motion is preferred. The prototype uses a six-second interval as a design default. Maximum slide count, product-image rules, and production storage remain unresolved.  
**Decision date:** 2026-12-03 (Asia/Singapore).

## Decision queue (not yet presented for approval)

- Category and brand management.
- Image quantity, formats, size limits, and accessibility text.
- Draft/preview/publish/archive behavior.
- Search, filters, sorting, and detail-page behavior.
- Inquiry/quotation channel, fields, delivery/storage, handling, spam protection, and retention.
- Company content ownership and dashboard editing.
- Brochures and analytics.
- Administrator account recovery and future account administration.
- Accessibility, language, brand assets/content, and browser support.
- Hosting/free-tier assumptions, backup/recovery, and capacity.
- Category handling, publication workflow details, security/RLS, image storage, inquiry path, and remaining architecture areas.
- Homepage slider maximum count and product-image/fallback behavior.

## D-008 — Product and service catalogue record model

**Status:** Approved — Option A  
**Type:** Business/data-model decision  
**Question:** Should catalogue services use the same record type as products, separate records, or remain outside the initial catalogue?

### Option A — Shared catalogue entries (recommended)

Use one table with an entry type (`product` or `service`) and the approved common fields: owner-provided title, category label, short description, publication status, and timestamps. Keep the approved JSONB specifications field product-only. Category values can remain owner-entered text; this does not approve category management.

- **Advantages:** supports the business catalogue context for products and services; avoids duplicating common publication and access rules; does not invent service-specific fields.
- **Disadvantages:** requires simple type-specific constraints; service images and further service details remain unresolved.

### Option B — Separate product and service tables

- **Advantages:** allows each record type to evolve independently and keeps product-only fields physically separate.
- **Disadvantages:** duplicates common fields and publication/security policies; requires service fields to be decided now or leaves a very small service table.

### Option C — Products only for the initial catalogue

- **Advantages:** simplest first database schema.
- **Disadvantages:** service offerings would not be manageable in the initial catalogue even though installation, repair, and maintenance are part of the business context.

**Recommendation:** Option A. It covers the shared catalogue context while keeping unspecified service details out of scope.  
**Owner decision:** Use one shared catalogue table with an entry type (`product` or `service`) and the approved shared fields. Product specifications use the approved JSONB model; service-specific fields remain undecided. No separate category manager or service-detail workflow is implied by this choice.  
**Decision date:** 2026-12-03 (Asia/Singapore).

## D-006 — Unit testing framework for Phase 4

**Status:** Approved — Option A  
**Type:** Technical implementation detail  
**Question:** Which unit-test runner should be configured for the initial test environment?

### Option A — Vitest (recommended)

- **Advantages:** lightweight setup for pure TypeScript utilities and synchronous React components; current Next.js documentation includes a Vitest setup guide; Vite is already a peer dependency of Vitest.
- **Disadvantages:** Next.js documents that Vitest does not currently support async Server Components; browser end-to-end coverage will still be needed for those routes.

### Option B — Jest

- **Advantages:** mature ecosystem with broad test and mocking examples.
- **Disadvantages:** requires a separate Next.js transformer/configuration path and more setup for this small foundation.

**Recommendation:** Option A for unit tests of setup utilities and synchronous components. A later end-to-end tool should be evaluated when real workflows are implemented.  
**Owner decision:** Option A approved by the project owner for the initial unit-test environment. Vitest covers pure utilities and synchronous components; async Server Component workflow coverage remains future end-to-end test scope.  
**Decision date:** 2026-12-03 (Asia/Singapore).

## D-007 — Product specification storage model

**Status:** Approved — JSONB  
**Type:** Database architecture decision  
**Question:** How should optional technical specifications be stored?

**Owner decision:** Use JSONB on the catalogue record for the simplest implementation and maintenance. The owner clarified that additional cost is the concern; this choice is within the approved Supabase Free database and does not require a Netlify add-on. D-011 later approved public display of owner-provided specifications on published records; unpublished/archived values must remain inaccessible publicly. Database access must enforce this publication boundary.  
**Decision date:** 2026-12-03 (Asia/Singapore).

## D-009 — Category value management

**Status:** Approved — Option A  
**Type:** Business/data-model decision  
**Question:** How should catalogue item categories be assigned?

### Option A — Owner-entered category label (recommended)

Store a category label as text on each catalogue item. No category manager or fixed taxonomy is added.

- **Advantages:** simplest schema and admin flow; avoids inventing a category list; new labels require no migration.
- **Disadvantages:** spelling and naming can vary; reliable category filtering is harder until labels are cleaned up.

### Option B — Fixed values in the database

Use a constrained set of owner-approved categories.

- **Advantages:** consistent labels and straightforward filtering.
- **Disadvantages:** the exact category list needs approval; adding or renaming values requires a controlled schema change.

### Option C — Administrator-managed category table

Create categories and maintain them through dashboard operations.

- **Advantages:** consistent labels with business-managed changes.
- **Disadvantages:** adds an unapproved category-management module, lifecycle decisions, and extra data operations.

**Recommendation:** Option A, keeping the existing category field useful without adding an unapproved management module.  
**Owner decision:** Use an owner-entered category label as text on each catalogue entry. Do not add fixed category values or a category-management module in the initial schema.  
**Decision date:** 2026-12-03 (Asia/Singapore).

## D-010 — Supabase API verification environment

**Status:** Approved — Option A, Free plan only  
**Type:** Technical implementation detail  
**Question:** How should database and security modules be verified against Supabase APIs?

**Owner decision:** Use a separate Supabase test project on the Free plan. No paid plan, add-on, upgrade, or fee is authorized. Keep the test project separate from production and configure credentials directly in ignored local environment files; do not share privileged credentials in chat.  
**Decision date:** 2026-12-03 (Asia/Singapore).

## D-011 — Phase 7 public catalogue scope update

**Status:** Approved by the project owner  
**Type:** Business requirement / scope update  
**Owner decision:** The public catalogue may include product/category pages, search, category and brand filters, sorting, featured and related products, technical specification display, product image galleries, company information, services, contact content, product inquiries, and quotation requests. Product information must be owner-provided and published. No prices, unpublished records, or fabricated claims may be exposed. This supersedes D-001's exclusion of brand labels and technical specifications from public listings. It does not approve brand/category management, general content management in the admin dashboard, inquiry administration, downloadable documents, or analytics. Inquiry handling, exact contact details, image rules, and spec content remain owner-data/decision requirements.
**Decision date:** 2026-12-03 (Asia/Singapore).
