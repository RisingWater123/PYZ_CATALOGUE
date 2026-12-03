# PYZ Enterprises Online Product Catalogue

This repository is in Phase 8 — System Integration and Quality Assurance. The audit found that the approved public catalogue and administrator workflows are largely unimplemented. Initial database/security documents and a Supabase migration are prepared, and D-010 approves a separate Free test project only. That project is not configured, and the migration and API access policies have not yet been applied or verified. See [docs/TESTING.md](docs/TESTING.md) for the test register and blockers.

## Local development

1. Install Node.js 24 and npm 11.
2. Run `npm ci` from the project root.
3. Copy `.env.example` to `.env.local` after the separate Supabase Free test project is created; configure only its project URL and publishable key. Never add a service-role key or database password to frontend environment variables.
4. Run `npm run dev` and open `http://localhost:3000`.

See [docs/SETUP.md](docs/SETUP.md) for routes, scripts, environment handling, and phase boundaries.
