# System Architecture — PYZ Enterprises Online Product Catalogue

**Status:** Phases 2–7 are approved; Phase 8 System Integration and Quality Assurance is in progress. D-002 Option B is the approved framework baseline. The Phase 8 audit found implementation gaps.  
**Last updated:** 2026-12-03  
**Requirements baseline:** Phase 1 approved; see `REQUIREMENTS.md` and approved decision D-001 in `DECISIONS.md`.

## 1. Rendering and frontend framework — D-002 approved

The main tradeoff is whether public catalogue HTML should be rendered in the browser, at build time, or on the server. The administrator dashboard is interactive under all options. The confirmed automatic publication requirement means the public app must read current approved/published records from Supabase rather than require a manual rebuild after each edit.

### Options

See D-002 in `DECISIONS.md` for the options and tradeoffs. The project owner approved Option B on 2026-12-03.

| Option | Public rendering | Catalogue changes | Search visibility | Runtime cost/complexity |
| --- | --- | --- | --- | --- |
| A: React + Vite SPA | Browser-side | Read live data; no rebuild | Weaker product-specific initial HTML/metadata | Lowest runtime complexity; no SSR compute |
| B: Next.js App Router — approved | Server-rendered public pages; client interactivity for dashboard | Read live data at request/revalidation; no manual site deployment | Stronger product-specific initial HTML/metadata | Netlify function compute and more framework complexity |
| C: Static pre-render with automated builds | Build-time | Automated build/deploy per publishing event | Strong initial HTML/metadata | Low request compute, but more build/webhook complexity and deploy credits |

## 2. Verified free-tier constraints (checked 2026-12-03)

These are current published quotas, not reliability guarantees. Recheck before launch because plans can change.

### Netlify Free

- $0/month and 300 monthly credits with a hard limit; no automatic credit recharge on Free.
- Production deploy: 15 credits each.
- Compute: 10 credits per GB-hour; default Netlify Function memory is 1 GB.
- Bandwidth: 20 credits per GB.
- Web requests: 2 credits per 10,000 requests.
- Deploy previews/branch deploys: no credits.
- Free plan usage limits can pause a site; monitor credits and avoid unnecessary production deploys.

Sources: [Netlify credit-based plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [How credits work](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/), [Functions usage and billing](https://docs.netlify.com/build/functions/usage-and-billing/).

### Supabase Free

- Two active Free projects per account; a Free project pauses after one week of inactivity.
- 500 MB database per project; no automatic backups on Free.
- 50,000 monthly active users, 1 GB Storage, 500,000 Edge Function invocations, 2 million Realtime messages, and 200 peak Realtime connections.
- Egress allowance is described as 5 GB in pricing; Storage bandwidth documentation describes 10 GB combined (5 GB cached plus 5 GB uncached). Treat uncached database/API transfer as constrained and monitor usage.
- Free Storage has a 50 MB maximum upload size and no image transformations.

Sources: [Supabase pricing](https://supabase.com/pricing), [Supabase billing and quotas](https://supabase.com/docs/guides/platform/billing-on-supabase), [Storage bandwidth and egress](https://supabase.com/docs/guides/storage/serving/bandwidth).

### Implications

- Free plans are technically plausible for a modest catalogue, but Supabase pausing, absent automatic backups, and finite egress make them unsuitable for any unqualified uptime or recovery promise.
- Keep images appropriately sized, avoid polling/realtime unless a confirmed workflow needs it, paginate/filter queries, and watch Netlify credits plus Supabase database/storage/egress quotas.
- SSR can improve crawlable public pages but costs runtime compute; select it only if the SEO value justifies the usage and complexity.
- Do not activate paid plans/add-ons or automatic top-ups without explicit owner approval.

## 3. Architecture baseline and implementation detail

The project owner approved Phase 2 and the Phase 3 visual design, and authorized Phase 4 setup. D-002 specifies Next.js App Router. Remaining architecture details must stay within the approved feature scope:

1. Final technology stack and rendering mode.
2. Public/admin deployment and route separation.
3. Application route map and data access patterns.
4. Relational entities, schema, indexes, and publication state.
5. Product specifications are approved for storage using JSONB (D-007) and display for published public records under D-011. Define data shape, validation, and access isolation in the Phase 5 database/security documents.
6. Authentication, authorization, and RLS policy design.
7. Product image and document storage; image rules and brochure scope are unresolved.
8. Input validation and error handling.
9. Search/filtering scope and query design.
10. SEO metadata, sitemap, robots rules, and structured data.
11. Caching, performance, and quota monitoring.
12. Deployment, backups/recovery, and testing architecture.

The public catalogue and administrator dashboard remain distinct interfaces. Products and services use a shared catalogue record type (D-008), categories are owner-entered text (D-009), and specifications use JSONB (D-007). Phase 7 adds public search/filter/sort and specification display under D-011. Initial database/security design files and a migration are prepared, but the migration is unapplied and no Supabase project is configured; actual content and access controls cannot yet be verified.
