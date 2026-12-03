-- PYZ catalogue foundation. Apply to a separate Supabase Free test project.
-- No production project, paid add-on, or privileged client key is required.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- The initial scope permits one administrator account.
create unique index if not exists admin_users_single_account
  on public.admin_users ((true));

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
set row_security = off
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

create table if not exists public.catalogue_entries (
  id uuid primary key default gen_random_uuid(),
  entry_type text not null check (entry_type in ('product', 'service')),
  title text not null check (length(btrim(title)) between 1 and 180),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category_label text not null check (length(btrim(category_label)) between 1 and 120),
  brand_label text check (brand_label is null or length(btrim(brand_label)) between 1 and 120),
  short_description text not null check (length(btrim(short_description)) between 1 and 600),
  specifications jsonb not null default '{}'::jsonb
    check (jsonb_typeof(specifications) = 'object'),
  search_document tsvector generated always as (
    to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(category_label, '') || ' ' ||
      coalesce(brand_label, '') || ' ' || coalesce(short_description, ''))
  ) stored,
  publication_status text not null default 'draft'
    check (publication_status in ('draft', 'published', 'archived')),
  featured_position integer check (featured_position is null or featured_position > 0),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint catalogue_services_not_featured check (
    entry_type = 'product' or featured_position is null
  ),
  constraint catalogue_featured_must_be_published check (
    featured_position is null or publication_status = 'published'
  )
);

create unique index if not exists catalogue_entries_slug_ci_key
  on public.catalogue_entries (lower(slug));
create unique index if not exists catalogue_entries_featured_position_key
  on public.catalogue_entries (featured_position)
  where featured_position is not null;
create index if not exists catalogue_entries_public_category_idx
  on public.catalogue_entries (lower(category_label), title)
  where publication_status = 'published';
create index if not exists catalogue_entries_public_brand_idx
  on public.catalogue_entries (lower(brand_label), title)
  where publication_status = 'published' and brand_label is not null;
create index if not exists catalogue_entries_public_type_title_idx
  on public.catalogue_entries (entry_type, title)
  where publication_status = 'published';
create index if not exists catalogue_entries_public_featured_idx
  on public.catalogue_entries (featured_position)
  where publication_status = 'published' and featured_position is not null;
create index if not exists catalogue_entries_search_idx
  on public.catalogue_entries using gin (search_document);

create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  if tg_op = 'INSERT' then
    if new.publication_status = 'published' then
      new.published_at := now();
    else
      new.published_at := null;
    end if;
  elsif new.publication_status = 'published' and old.publication_status <> 'published' then
    new.published_at := now();
  elsif new.publication_status <> 'published' then
    new.published_at := null;
  end if;
  return new;
end;
$$;

create trigger catalogue_entries_touch_updated_at
before insert or update on public.catalogue_entries
for each row execute function private.touch_updated_at();

revoke all on function private.touch_updated_at() from public, anon, authenticated;

alter table public.admin_users enable row level security;
alter table public.catalogue_entries enable row level security;

create policy admin_users_read_admin_only
  on public.admin_users for select to authenticated
  using ((select private.is_admin()));

create policy catalogue_entries_public_read_published
  on public.catalogue_entries for select to anon, authenticated
  using (publication_status = 'published');

create policy catalogue_entries_admin_read_all
  on public.catalogue_entries for select to authenticated
  using ((select private.is_admin()));

create policy catalogue_entries_admin_insert
  on public.catalogue_entries for insert to authenticated
  with check ((select private.is_admin()));

create policy catalogue_entries_admin_update
  on public.catalogue_entries for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy catalogue_entries_admin_delete
  on public.catalogue_entries for delete to authenticated
  using ((select private.is_admin()));

-- Supabase projects may grant table privileges by default. Remove them first, then
-- grant back only the approved read fields and the authenticated write operations.
revoke all on table public.admin_users from public, anon, authenticated;
revoke all on table public.catalogue_entries from public, anon, authenticated;

-- Public roles can read only approved catalogue fields. No price column exists.
grant select (
  id, entry_type, title, slug, category_label, brand_label, short_description,
  specifications, search_document, featured_position, published_at, created_at, updated_at
) on public.catalogue_entries to anon, authenticated;

-- Authenticated editors also need to display publication state. Non-admin callers
-- remain limited to published rows by RLS, so this reveals no draft/archive state.
grant select (publication_status) on public.catalogue_entries to authenticated;

-- RLS gates every authenticated mutation. Non-admin authenticated users receive no rows
-- beyond published catalogue entries and cannot write.
grant insert, update, delete on public.catalogue_entries to authenticated;
grant select on public.admin_users to authenticated;

comment on table public.catalogue_entries is
  'Shared owner-managed product/service catalogue; public rows are limited by publication RLS.';
comment on column public.catalogue_entries.specifications is
  'Owner-provided product specification object. Publicly selectable only while the entry is published.';
comment on column public.catalogue_entries.featured_position is
  'Optional unique homepage slider position for a published product.';
