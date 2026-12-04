# Security Design and Verification

**Status:** Initial database policies are applied; local cookie-based administrator sign-in and route checks are implemented. Anonymous API boundaries are partially verified; authenticated role tests are pending.  
**Cost boundary:** Security verification uses only the owner's separate Supabase Free test project. No paid service is required or approved.

## Trust boundaries

- Public visitors are anonymous and receive read-only published catalogue data.
- Supabase Auth identifies an administrator. The application UI is not an authorization boundary.
- PostgreSQL grants and row-level security are the authoritative data boundary.
- Supabase project owner credentials and service-role keys remain out of the application, browser, repository, and chat.
- Inquiry data and media uploads are not implemented: retention/delivery and file rules remain unresolved.

## Database authorization

The migration enables RLS on `catalogue_entries` and `admin_users`.

| Caller                     | Catalogue read                   | Draft/archive read | Catalogue writes | Admin mapping read                         |
| -------------------------- | -------------------------------- | ------------------ | ---------------- | ------------------------------------------ |
| `anon`                     | Published rows, approved columns | Denied             | Denied           | Denied                                     |
| Authenticated non-admin    | Published rows, approved columns | Denied             | Denied           | Denied                                     |
| Authenticated mapped admin | All catalogue rows               | Allowed            | Allowed          | Own admin mapping table, admin-only policy |

The `private.is_admin()` security-definer function uses a fixed empty search path and is not executable by `anon`. Its query runs with row security disabled to avoid policy recursion. Only one admin mapping can exist due to a unique index. No public role has write access to that mapping table.

No price field exists. The anonymous grant is column-limited to catalogue fields plus a generated search vector derived from those same public fields. Authenticated callers can also read `publication_status`; RLS still limits non-admins to published rows. UI hiding alone is never relied on for privacy.

## Auth setup

- Disable sign-ups in Supabase Auth settings.
- Create the initial administrator account manually in the dashboard; seed its user UUID into `admin_users` through the SQL Editor.
- The local app uses `@supabase/ssr` cookie sessions. `src/proxy.ts` refreshes claims only on `/admin` routes; server components and actions independently verify JWT claims and the `admin_users` mapping. Non-admin sign-ins are signed out. The public publishable key is used; no service-role key is present in the app.
- Protect admin routes for usability, but repeat authorization in server actions/API operations and keep RLS active as the final enforcement layer.
- Use the public anon/publishable key only in public client contexts. Do not use the service-role key in client code.
- Account recovery and MFA behavior must use the approved Supabase Auth controls and be tested before production. SMTP constraints and recovery operations are not yet configured or verified.

## File security

No image or document bucket/policy is created yet. Product galleries are an approved feature, but quantity, format, size, alt-text, and public/private serving rules remain unresolved. Do not create a public bucket or allow uploads until those rules are approved. Unpublished media must not be retrievable by anonymous callers.

## Required API-level verification

Run against the separate Free test project after applying the migration. Use the project's publishable/anon key for anonymous tests and non-privileged test credentials for the other roles. Never use or print the service-role key in the application/test output.

1. Seed one published, one draft, and one archived test entry with clearly synthetic test values.
2. As `anon`, query published rows and verify only approved columns are returned; direct attempts to select `publication_status` and write rows must fail; draft and archived records must not be returned by slug or list filters. Initial checks now confirm public-field reads work, while `admin_users`, `publication_status`, and catalogue writes are denied. The publication filter still needs fixture rows.
3. Authenticate a non-admin test user. Verify published rows are readable; draft/archive and `admin_users` remain inaccessible; insert/update/delete attempts fail.
4. Authenticate the mapped administrator. Verify drafts and archives can be read and catalogue create/update/publish/unpublish/archive operations succeed.
5. Verify a second admin mapping fails and that non-admin users cannot add themselves to `admin_users`.
6. Remove synthetic records and revoke test credentials after test completion.

**Verification status (2026-12-04):** The migration ran successfully, both expected tables are visible in the Supabase Table Editor, and a read-only SQL Editor query confirms the replacement owner-created Auth user is mapped in `admin_users`. After the owner enabled the Data API, REST returned HTTP 200. Anonymous public-field reads returned HTTP 200 with zero rows; attempts to read `admin_users`, select `publication_status`, or insert catalogue rows returned HTTP 401 / code `42501`. The owner reports successful app login. Published-versus-unpublished filtering, authenticated non-admin denial, mapped-admin API operations, logout/expiry/recovery, and catalogue workflows have not been independently verified. Security remains incomplete until those checks pass.

## Official implementation references

- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) — grants, policies, and policy tests.
- [Supabase Column Level Security](https://supabase.com/docs/guides/database/postgres/column-level-security) — column grants and revoking broad default grants.
- [Supabase Database Functions](https://supabase.com/docs/guides/database/functions) — safe `SECURITY DEFINER` functions, fixed search paths, and explicit execution grants.
