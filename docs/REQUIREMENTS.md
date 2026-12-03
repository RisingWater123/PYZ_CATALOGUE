# Requirements — PYZ Enterprises Online Product Catalogue

**Status:** Phases 1–7 are approved; Phase 8 System Integration and Quality Assurance is in progress. The Phase 8 audit found major implementation gaps despite phase approvals. Only items labeled Confirmed or Approved are approved. Other proposed and unresolved features require owner review.  
**Last updated:** 2026-12-03

## 1. Purpose and scope

Create a professional, secure, responsive, maintainable online catalogue for PYZ Enterprises, a Philippine-based supplier of communication equipment, related products, and services. This is a catalogue and inquiry channel, not an e-commerce system. The target hosting plan is free Netlify and Supabase tiers, subject to technical validation and the owner's approval of any limits or tradeoffs.

## 2. Confirmed requirements

- **CR-01 — Two interfaces:** provide a public catalogue and an administrator dashboard.
- **CR-02 — Public access:** public visitors can use the catalogue without accounts.
- **CR-03 — Initial administration:** one administrator account is initially required.
- **CR-04 — Catalogue maintenance:** the administrator can manage catalogue products without editing source code.
- **CR-05 — Publishing:** published product changes appear automatically on the public website.
- **CR-06 — Price privacy:** product prices are not displayed publicly.
- **CR-07 — Customer contact:** customers can inquire about products or request quotations.
- **CR-08 — Responsive support:** the site supports desktop, tablet, and mobile devices.
- **CR-09 — Cost constraint:** no paid services without explicit approval.
- **CR-10 — Business scope:** the supplier's catalogue domain includes two-way radios, accessories, antennas, solar products and accessories, safety equipment, public address systems, and installation, repair, and maintenance services. This list describes the business background; it does not authorize fabricated product entries or imply that every category must launch populated.
- **CR-11 — Approved architecture stack (D-002):** Next.js App Router, TypeScript, Supabase PostgreSQL/Auth/Storage, and Netlify are approved as the architecture baseline. React with Vite was evaluated and not selected. Styling/routing libraries and detailed application boundaries remain implementation design details.
- **CR-12 — Public listing fields (D-001, amended by D-011):** show owner-provided title, category label, short description, optional image gallery, brand label, and owner-provided specifications. Product model remains excluded unless separately approved. Do not fabricate values. Prices remain private.
- **CR-13 — Editable site identity (approved during Phase 3):** the administrator can customize the public header identity, including the displayed company name, catalogue descriptor/tagline, and optional logo. This is limited to the site identity; general company-content management remains unapproved. Image upload validation and storage behavior must be decided before production implementation.
- **CR-14 — Admin-managed homepage product slider (approved during Phase 3):** the public homepage showcases published catalogue products in an automatically advancing slider. The administrator can choose published product listings and set their display order. Visitors can select slides using circular indicators; rotation pauses on hover or keyboard focus and is disabled by default when reduced motion is preferred. This does not authorize unpublished product exposure, prices, inventory data, or separate promotional content management. Product image handling and slider limits must be decided before production implementation.
- **CR-15 — Product specification storage (approved during Phase 5 and public display by D-011):** store product specifications in a JSONB field and display owner-provided values for published records. Unpublished/archived values remain inaccessible publicly.
- **CR-16 — Shared product/service catalogue records (approved during Phase 5):** products and services use one shared catalogue record structure with a `product` or `service` type. Shared approved fields are title, category label, and short description. Product-specific fields and service-specific details remain limited to separately approved scope; no category manager is approved by this decision.
- **CR-17 — Category assignment (approved during Phase 5):** an administrator enters the category label as text on a catalogue entry. The initial system does not use a fixed category list or category-management module.
- **CR-18 — Public catalogue capabilities (approved during Phase 7):** implement published product/category pages, search, category and brand filters, product sorting, featured and related products, product-specific details and specification display, image galleries, company information, services, contact content, product inquiries, and quotation requests. Downloadable documents remain conditional on separate approval. Inquiry delivery/storage, product-image file rules, and actual company contact details remain unresolved and must not be invented.

## 3. Proposed features — not approved

These are candidates explicitly raised for review, not commitments:

- Brand-management and category-management modules.
- Company-content management in the administrator dashboard.
- Inquiry administration in the administrator dashboard.
- Downloadable brochures.
- Website analytics.

## 4. Unresolved requirements and decisions

Phase 1 is approved. Remaining business decisions are queued in [DECISIONS.md](DECISIONS.md); architecture decisions are presented separately, one at a time. Listing a topic does not approve a feature or implementation.

- Product image rules: quantity, formats, size limits, ordering, and alt text.
- Brand value entry/management remains distinct from the approved public brand filter; no brand-management module is approved.
- Homepage slider details: maximum featured products and product-image fallback behavior.
- Inquiry/quotation channel and required form fields; whether submissions are emailed, stored, or both; spam prevention and retention.
- Whether the administrator handles inquiries in this system or through an external channel.
- Exact contact details and additional company claims beyond the supplied business background.
- Brochures: whether downloads are needed and supported formats.
- Analytics: whether needed and privacy/cost constraints.
- Administrator authentication lifecycle, recovery, and account changes beyond the initial single account.
- Accessibility, languages, exact brand identity/content, and browser support expectations.
- Hosting limits, backups, recovery expectations, data retention, and free-tier capacity assumptions.
- Architecture implementation details and inquiry handling remain to be specified without expanding the approved feature scope.

## 5. Workflow review (initial)

### Public visitor — approved capabilities; inquiry handling unresolved

1. Open the public catalogue without signing in.
2. Search, filter, sort, and browse published products/services; view owner-provided details, specifications, and available images.
3. View owner-provided company, services, and contact information.
4. Request product information or a quotation; exact fields, delivery/storage, spam handling, and retention remain unresolved.

### Administrator — confirmed goal, proposed flow details

1. Sign in using the administrator account.
2. Create/edit product and service entries, with owner-entered category/brand labels and approved specifications; image workflow and detailed validation limits remain unresolved.
3. Save drafts, publish/unpublish, archive/restore, and manage approved featured-product order and site identity.
4. Add other administrator modules only after separate approval.

## 6. Business and technical risks to resolve or mitigate

- **Unclear catalogue content:** missing field and service/product decisions can cause inconsistent entries or a misleading public catalogue.
- **Unverified company data:** placeholder or invented specifications, availability, contact details, imagery, or claims could mislead customers. Populate only owner-provided/approved content.
- **Inquiry loss or exposure:** the inquiry channel, delivery, storage, access control, spam defenses, and retention are undecided; mishandling customer contact data creates operational and privacy risk.
- **Administrator compromise:** a single account is a single point of failure. Require server-side authorization, safe credential handling, and an approved recovery process before launch.
- **Public/private data boundary:** hiding prices in the UI is insufficient if price data is exposed through public database/API access. Public access policies and data shape must prevent disclosure.
- **Unsafe uploads:** if product images or brochures are approved, validate type/size, restrict writes to the administrator, and prevent unsafe public file handling.
- **Free-tier constraints:** quotas, sleep/availability behavior, storage, bandwidth, email, and backups may constrain reliability; validate actual current limits and avoid promising service levels until assessed.
- **Configuration/secrets:** deployment configuration can expose privileged keys. Keep service-role secrets server-side and out of source control/client bundles.
- **Publication consistency:** public content, including homepage slider entries, should only expose intentionally published records; define expected behavior for edits, unpublishing, and cached pages.
- **Accessibility and responsive usability:** verify keyboard access, readable contrast, form feedback, and layout at target breakpoints before release.
- **Vendor/architecture fit:** React/Supabase/Netlify is a candidate stack. Validate security boundaries, inquiry delivery, operational burden, and free-tier fit before approval.

## 7. Project boundaries and exclusions

### In scope (confirmed or necessary to meet confirmed goals)

- Public catalogue interface and administrator dashboard.
- Public browsing without customer accounts.
- One initial administrator account.
- Admin-managed catalogue entries and public publication of approved/published changes.
- An administrator-managed homepage slider that features selected published products in an adjustable order.
- No public prices.
- A customer inquiry or quotation path, once its handling is decided.
- Responsive desktop/tablet/mobile experience.
- Local development and verification before any production deployment.

### Explicitly excluded unless separately approved

- Shopping cart, checkout, online payments, and e-commerce order processing.
- Inventory/stock management, POS, and accounting.
- Warranty management.
- Customer accounts.
- Any paid service activation.
- Production deployment without explicit approval.
- Product/company information not provided or approved by PYZ Enterprises.

### Unapproved candidate scope

Category management, brand management, product image uploads, general content management, inquiry administration, brochures, and analytics remain proposed pending decisions. Public brand labels and specifications are approved for display by CR-18, but a brand-management module is not approved. The limited public site identity editor in CR-13 and homepage product slider in CR-14 are approved. The architecture stack is recorded in the approved Phase 2 baseline.

## 8. Initial architecture review

The project owner approved Phase 2 on 2026-12-03, including Next.js App Router with server-rendered public catalogue routes (D-002), Supabase, and Netlify as the target platform. Current free-tier constraints and architecture tradeoffs are recorded in `ARCHITECTURE.md`. Detailed security policies, database schema, inquiry handling, and image-storage behavior must be finalized before production implementation; this does not expand the approved Phase 1 feature scope.

## 9. Phase gates

Phases 1–7 were approved by the project owner. Phase 8 System Integration and Quality Assurance is authorized. The phase approvals do not establish that database/authentication/public catalogue implementation is complete. The initial migration and security documents are prepared but not applied; a Supabase Free test project is not configured. Paid services and production deployment are not authorized.
