# Phase 7 — Public Catalogue Development

**Status:** Database and security foundations prepared, but the hosted Free test project is not connected; one SEO safeguard is implemented and verified.  
**Scope:** Public pages must use actual published Supabase records. No mock catalogue content is used in the application.

## Implemented module — Search engine indexing safeguards

- Added the Next.js `robots.txt` route. It allows public paths and disallows `/admin` paths.
- Added `noindex,nofollow` metadata to the administrator layout and sign-in page.
- Added a unit test for the robots route policy.

## Verification

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — passed (5 tests across 2 files, including the robots route policy).
- `npm run build` — passed; Next.js generated `/robots.txt` and compiled the current route shells.
- `npm run format:check` — passed.
- Local HTTP check at port 3100 — `/robots.txt` returned HTTP 200 with `Allow: /` and `Disallow: /admin`; `/admin/products` returned HTTP 200 with `noindex, nofollow` metadata.
- Database operations and public/private data access: not implemented and not verified.

## Blocking prerequisites

The Phase 7 scope requires live published product and service records. The initial schema and policies are prepared in `supabase/migrations/202612030001_catalogue.sql`, with design and verification instructions in `docs/DATABASE.md` and `docs/SECURITY.md`. D-010 approves a separate Supabase Free test project only; no paid plan, add-on, upgrade, or fee is authorized. The project has not yet been created/configured, the migration has not been applied, and direct API security tests have not run.

Phase 6 approval also does not equal completion: `docs/PHASE6_PROGRESS.md` records only the administrator layout/navigation module as implemented. Do not substitute fabricated/mock product data or claim public access restrictions without database and API verification.

## Remaining Phase 7 work

After the Free test project is configured and the migration plus API security tests pass, implement and verify published content reads; homepage and catalogue listing; product detail/specification/gallery; search/filter/sort; company/service/contact content; inquiry and quotation submission; metadata and sitemap based on the configured site origin; and responsive, keyboard, and accessibility behavior. Inquiry delivery/retention and contact values remain unresolved, and must be handled according to approved decisions and owner-provided data.
