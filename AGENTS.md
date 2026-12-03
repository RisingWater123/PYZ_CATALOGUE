# PYZ Online Product Catalogue Management System — Development Rules

These rules apply throughout development unless the project owner explicitly changes them.

1. Do not invent business requirements.
2. Distinguish confirmed requirements from proposed features and unresolved decisions.
3. Obtain approval before implementing new features.
4. Work one phase at a time.
5. Present unresolved decisions one at a time.
6. For each decision, provide options, advantages, disadvantages, and a recommendation.
7. Prioritize simplicity, security, usability, and maintainability.
8. Avoid unnecessary overengineering.
9. Do not fabricate company or product information.
10. Do not expose sensitive credentials.
11. Do not perform destructive operations without approval.
12. Test implemented functionality before claiming it works.
13. Do not deploy without explicit approval.
14. Do not activate paid services.
15. Maintain accurate project documentation.
16. Complete and test core functionality locally before production deployment.

## Phase and scope controls

- Phases 3–7 are approved by the project owner, and Phase 8 System Integration and Quality Assurance is in progress. Approval of a phase does not establish that its implementation is complete; test actual behavior and record gaps.
- `docs/DATABASE.md`, `docs/SECURITY.md`, and the initial SQL migration are prepared. The owner approved a separate Supabase Free test project only (D-010); no paid plan, add-on, or upgrade is authorized. As of 2026-12-04, the migration is applied, an owner-created Auth user is mapped as the single admin, and local public Supabase environment values are configured in ignored `.env.local`. Direct Data API access currently returns PostgREST `PGRST002`; do not claim API-level authorization, login, or security is verified until the API responds and role tests pass.
- Implement only approved modules. Category management, brand management, general content management, inquiry administration, downloadable documents, and analytics are not approved by the Phase 7 public feature list. Public brand filtering and display are approved; a brand-management module is not.
- Use owner-provided information only. Do not expose prices or unpublished/archived content. Do not begin public implementation with demonstration product data.
- A proposed feature is not approved just because it appears in a proposal, plan, or technical design.
- Keep the system a product catalogue. Do not add shopping carts, online payments, inventory management, POS, accounting, warranty management, or customer accounts without explicit approval.
- Do not use paid services or deploy without explicit approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
