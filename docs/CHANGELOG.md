# Changelog

Project changes are recorded by phase. This file does not imply that approved scope is fully implemented.

## 2026-12-04 — Local administrator authentication

- Configured ignored `.env.local` with the Supabase project URL and public publishable key; no privileged key was used or committed.
- Added cookie-backed Supabase SSR session refresh, server-side claim and `admin_users` checks, admin login/logout actions, and admin route guarding.
- Verified anonymous `/admin` redirects to login and the login form loads. Typecheck, lint, unit tests, and production build pass.
- Direct Supabase REST access returned HTTP 503 `PGRST002`, so successful sign-in and API-level RLS permissions remain unverified. See `docs/TESTING.md` and `docs/SECURITY.md`.
- No deployment or paid service was used.

## 2026-12-04 — Replacement administrator mapping check

- The owner recreated the Supabase Auth administrator with a new UID. A read-only SQL Editor query confirmed that UID is already the sole row in `public.admin_users`; no additional access grant was made.
- The app reached its post-auth authorization check, but the UI showed the authorization error. Direct REST still returns HTTP 503 `PGRST002`, so the app cannot verify the mapping. API-level RLS and complete login remain unverified.
- A dashboard `NOTIFY pgrst, 'reload schema'` command completed successfully; the REST endpoint still returns `PGRST002` afterward.

## 2026-12-04 — Data API restored and anonymous permission checks

- The owner enabled the Data API. A direct REST request now returns HTTP 200.
- Anonymous public-field reads return HTTP 200 with an empty result. Anonymous reads of `admin_users`, reads of `publication_status`, and catalogue inserts return HTTP 401 / PostgreSQL code `42501`.
- The owner reports that administrator login now succeeds. Authenticated role tests and published/draft/archive visibility checks remain pending; no synthetic catalogue rows were added.

## 2026-12-03 — Phase 8 audit

- Added the Phase 8 test register in `docs/TESTING.md` with functional, security, UI/accessibility, and technical findings.
- Audited public/admin routes in the local browser at desktop, tablet, and mobile widths. Current shell layouts showed no horizontal overflow at the tested widths and the sign-in link had visible keyboard focus.
- Corrected setup messages that said authentication/search awaited approval after those requirements had already been approved; rendered quotation actions as native disabled buttons while inquiry handling is unavailable.
- Re-ran local unit, lint, type, build, formatting, and production-route smoke checks after the UI corrections. A parallel typecheck/build race was resolved by running typecheck after the build completed.
- Confirmed that approved product, publication, inquiry, and public content workflows are mostly unimplemented; administrator routes currently render without authentication, though they contain setup notices and no data operations.
- Verified local lint, type checking, unit tests, production build, formatting, and `git diff --check` pass for the current foundation.
- `npm audit` and `npm audit --omit=dev` reported zero known vulnerabilities. `npm outdated` found a Prettier patch release and a TypeScript major release; neither was applied during audit.
- No Supabase API, migration, Storage policy, real content, performance budget, or live plan/usage test could run because the separate Supabase Free project is not configured. No paid service or deployment was used.
