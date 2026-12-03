# Database Design and Migration Guide

**Status:** Initial approved catalogue foundation applied to the Supabase Free test project; API-level access is not yet verified.  
**Cost boundary:** Supabase Free test project only. No paid plan, add-on, or upgrade is approved.  
**Migration:** `supabase/migrations/202612030001_catalogue.sql`

## Data model

`catalogue_entries` is the single approved product/service record, with `entry_type` (`product` or `service`). It stores the owner-entered title, unique search-friendly slug, category label, optional brand label, short description, JSONB specifications, draft/published/archived status, optional homepage featured position, and timestamps. No price field is present. Specifications are a JSON object; values must come from PYZ Enterprises.

`admin_users` maps authenticated Supabase Auth users to administrator authorization. A unique expression index allows only one initial administrator. The project owner seeds this table through the Supabase Dashboard SQL Editor; the application never receives a service-role key.

### Entity relationship

```mermaid
erDiagram
  AUTH_USERS ||--o| ADMIN_USERS : "may be assigned as the single admin"
  CATALOGUE_ENTRIES {
    uuid id PK
    text entry_type
    text title
    text slug UK
    text category_label
    text brand_label
    text short_description
    jsonb specifications
    tsvector search_document
    text publication_status
    int featured_position UK
    timestamptz published_at
    timestamptz created_at
    timestamptz updated_at
  }
```

There is no inquiry table, image table/bucket, document table, category table, or brand table in this migration. Inquiry delivery/retention, media file rules, documents, and category/brand administration require their own approved decisions and safe implementation. Public brand filtering uses the owner-entered `brand_label`.

## Integrity and query support

- Database checks constrain entry type, publication status, title/category/brand/description lengths, slug format, JSON object shape, and valid featured positions.
- Case-insensitive unique slugs and unique featured positions prevent collisions.
- Partial indexes support published category, brand, type, featured, and full-text search queries.
- The generated `search_document` contains tokens derived only from title, category, brand, and short description. It contains no additional owner data.
- A trigger updates `updated_at` and sets/clears `published_at` during publication transitions.
- A featured entry must be a published product. Unpublish/archive operations must clear its featured position in the same update.
- Use keyset or bounded pagination for catalogue queries; do not create unbounded result lists.

## Migration procedure

1. Create a separate Supabase project and keep it on the Free plan. Do not import production or personal data.
2. In the Supabase Dashboard SQL Editor, review and apply the numbered migration. The migration creates schema, table, indexes, trigger, grants, and RLS policies; it is idempotent only where safe (`if not exists`), so review Supabase's migration history before reapplying.
3. Disable public Auth sign-ups in the dashboard. Create the one administrator through the dashboard, then insert that Auth user's UUID into `public.admin_users` using the SQL Editor. Never seed an arbitrary email or credential into application code.
4. Run API-level tests for anonymous, authenticated non-admin, and mapped administrator roles before connecting application operations.
5. Set only the Supabase project URL and publishable/anon key in ignored local `.env.local`. Never expose the service-role key to Next.js client components or commit it. If administrative operations require a privileged server credential, design and verify that boundary separately before implementation.

## Application status

On 2026-12-04, the migration completed successfully in Supabase project `Project_Test` while the dashboard showed the Free plan. The Table Editor listed both `admin_users` and `catalogue_entries` afterward. After the owner recreated the Auth account, a read-only SQL Editor query confirmed the replacement administrator UID is present in `admin_users`. This confirms migration execution, table creation, and the current mapping only; direct API authorization tests and storage policies remain pending. No paid plan or add-on was activated.

SQL behavior beyond successful execution, RLS behavior, and Supabase API access are not claimed as verified.

The local application is configured with the project URL and publishable key in ignored `.env.local`. A direct REST request using that key returned HTTP 503 `PGRST002` (could not query the database for the schema cache). A dashboard SQL Editor `NOTIFY pgrst, 'reload schema'` command completed successfully, but the REST request still returned `PGRST002`. Do not treat the table editor or successful migration as proof that Data API/RLS policies work; repeat direct role-based API tests after the project API is healthy.

## Public query shape

Public access is row-limited by RLS to `publication_status = 'published'`; the public roles receive column-level select on approved catalogue fields only. Archived/draft rows remain unavailable to anon and non-admin authenticated callers. Administrators can read all rows and mutate rows only when `private.is_admin()` confirms their mapped `auth.uid()`.

Typical public queries filter by `entry_type`, category, optional brand, and published status; use full-text search on title/category/brand/short description; sort by title or publication date; and apply a bounded page size. Product detail queries use a unique slug. The homepage slider orders by `featured_position`. Related products may be selected from the same category excluding the current product. These queries should be verified against actual Supabase planner behavior after applying the migration.
