# Technical Project Setup

**Status:** Phase 4 Technical Project Setup approved by the project owner.  
**Scope:** Application foundations and local engineering checks only. No backend workflow, live data, authentication, or deployment.

## Runtime and package manager

- Node.js 24 is selected to match the installed development runtime and the currently documented Netlify build support. `.nvmrc` selects the Node 24 major line.
- npm 11 is selected because it is available in the project environment. `package-lock.json` pins the dependency tree; use `npm ci` for repeatable installs.
- Framework: Next.js App Router, React, and TypeScript, matching approved decision D-002.
- Dependencies are exact-version pinned in `package.json`; the lockfile is authoritative for transitive packages.
- CSS custom properties implement the approved design tokens. No CSS framework or icon library is added.
- `@supabase/supabase-js` is present for the approved platform baseline, but there is no client initialization or data access in this phase.
- Vitest is approved for initial utility and synchronous-component unit tests (D-006); browser end-to-end testing remains a later implementation-phase decision.
- Netlify auto-detects Next.js and applies its maintained OpenNext adapter. `netlify.toml` sets the build command only; no adapter is pinned and no site is linked or deployed.

## Project structure

```text
src/
  app/
    (public)/                 public layout and public routes
      catalog/
        [slug]/                product-detail route shell
    (admin-auth)/admin/login/  administrator sign-in route shell
    (admin)/admin/             administrator layout and route shells
      products/                list, create, edit routes
      featured-products/       homepage slider configuration shell
      site-identity/            approved identity editor shell
    error.tsx                 route error boundary
    global-error.tsx           root error boundary
    not-found.tsx              404 screen
    globals.css               approved design tokens and responsive foundations
  components/
    admin/                     admin navigation
    public/                    public header and footer
    ui/                        shared button and setup notice
  lib/
    env.ts                     public environment validation
    env.test.ts                validator unit tests
prototype/                     Phase 3 review prototype; excluded from app/lint/type checks
docs/                          approved project records and setup guide
```

## Route map

| Route                      | Interface     | Setup status                                                |
| -------------------------- | ------------- | ----------------------------------------------------------- |
| `/`                        | Public        | Home/catalogue entry shell                                  |
| `/catalog`                 | Public        | Listing route shell; search and filters are not implemented |
| `/catalog/[slug]`          | Public        | Detail route shell; no product data                         |
| `/admin/login`             | Administrator | Disabled sign-in shell; no authentication                   |
| `/admin`                   | Administrator | Setup navigation                                            |
| `/admin/products`          | Administrator | Product list shell                                          |
| `/admin/products/new`      | Administrator | Create route shell                                          |
| `/admin/products/[id]`     | Administrator | Edit route shell                                            |
| `/admin/featured-products` | Administrator | Approved feature shell; no data/save actions                |
| `/admin/site-identity`     | Administrator | Approved feature shell; no save/upload actions              |

These screens intentionally expose no private data or operations. The admin shell is not an authorization mechanism. Authentication and server/data authorization must be designed before any administrator operation is implemented.

## Environment configuration

- `.env.example` contains only blank Supabase URL and publishable-key variables. D-010 approves a separate Supabase Free test project; it has not yet been configured.
- Local overrides belong in ignored `.env.local`; production variables belong in Netlify environment settings after deployment approval.
- The environment validator permits both variables to be absent. If one is set, both are required; the URL must be HTTPS except for localhost.
- `NEXT_PUBLIC_*` values are public by definition. Never place a service-role key, database password, or other secret in this file or a client bundle.
- No `.env.local` file or credential is committed.

## Commands

| Command                | Purpose                                |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Local Next.js development server       |
| `npm run build`        | Production compilation                 |
| `npm start`            | Serve the compiled application locally |
| `npm run lint`         | ESLint with Next.js rules              |
| `npm run typecheck`    | Strict TypeScript check                |
| `npm test`             | Run unit tests once                    |
| `npm run test:watch`   | Watch unit tests                       |
| `npm run format`       | Format supported project files         |
| `npm run format:check` | Check formatting without edits         |

## Verification scope and deferred work

The setup phase checks the route shells, design foundations, validator, lint/type/test/build commands, and local server responses. It does not verify database policies, authorization, media access, inquiry handling, or production behavior.

`docs/DATABASE.md` and `docs/SECURITY.md` were not present during Phase 4 review. Do not add schema, RLS policies, login behavior, service endpoints, uploads, or product mutations until those designs are completed and the next implementation phase is approved. Proposed catalogue modules remain gated by `REQUIREMENTS.md` and `DECISIONS.md`.

No deployment, remote repository configuration, paid service, or Netlify account linking is part of this phase.

## Official references reviewed (2026-12-03)

- [Next.js installation and supported Node baseline](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js Vitest guidance](https://nextjs.org/docs/app/guides/testing/vitest)
- [Next.js ESLint setup](https://nextjs.org/docs/pages/api-reference/config/eslint)
- [Netlify Next.js support](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)
- [Netlify Node version selection](https://docs.netlify.com/build/configure-builds/manage-dependencies/)
