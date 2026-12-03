# UI/UX Design System — PYZ Enterprises Catalogue

**Status:** Phase 3 visual design is approved. Phase 7 public feature scope is approved by the project owner; the additional page layouts below extend the approved visual system.  
**Last updated:** 2026-12-03  
**Scope:** Visual foundations for separate public and administrator interfaces. The Phase 3 prototype remains mock-only; the production public pages must use owner-provided, published database content.

## Design direction

### Recommended direction: Equipment distributor catalogue

Use a light, product-first catalogue with a compact masthead, admin-managed featured-product slider, clear category navigation, searchable product grid, and readable inquiry actions. Use light blue and light green surfaces under deep navy text, with a deep blue primary action for contrast. Reserve red for semantic error indicators. The administrator uses a quiet left navigation and focused product-entry form modeled on commerce operations tools, with product management, featured-product ordering, and editable site identity.

- **Advantages:** follows the supplied radio-distributor references; makes category browsing and product imagery central; keeps inquiry actions clear without a cart or prices; gives product maintenance a familiar, focused admin flow; light blue and green surfaces make the two interfaces feel related while keeping clear roles.
- **Trade-offs:** no official PYZ logo, product photography, or brand palette was supplied; pastel colors need dark text and restrained use to preserve readability.

### Other directions considered

- **Dark console:** charcoal surfaces with orange accents. Strong technical character, but risks making the public catalogue feel like monitoring software and reduces long-form readability.
- **Bright corporate blue:** white surfaces, saturated blue links, and cool gray. Familiar and readable, but less distinctive for an industrial catalogue.

The references inform structure and visual hierarchy only. They do not authorize marketplace behavior, prices, inventory, customer accounts, model numbers, or use of third-party product images as PYZ assets. The design direction is approved under D-003; D-011 later approved public brand labels and owner-provided specifications.

Reference patterns applied: AIRadio's category-first catalogue browsing; the Sepura listing's isolated product presentation; TYT's communications-focused technical blue; and the supplied commerce dashboards' left rail and focused product form. The content and controls were reduced to the approved PYZ catalogue scope.

References: [AIRadio case study](https://acid21.com/projects/AIRadio), [Sepura listing reference](https://www.ebay.co.uk/itm/405887401194), [TYT listing on The DXZone](https://www.dxzone.com/dx32881/tyt-electronics.html), [photoX operations dashboard](https://linkprint.com/photox-commerce-operations), and [Oripio add-product dashboard](https://dribbble.com/shots/26752213-Add-Product-Page-E-commerce-Dashboard-Design). Product imagery and commerce-specific fields from those references are not used as PYZ content.

## Color palette

| Token | Value | Use |
| --- | --- | --- |
| Ink / deep navy | `#142A3A` | Main text, navigation, admin sidebar |
| Technical blue | `#2D6892` | Primary action and active filter |
| Light blue | `#E7F1F8` | Public hero and selected state |
| Light green | `#EAF4EB` | Product image, inquiry, and published-state surfaces |
| Cool paper | `#F7FAFC` | Public/admin page background |
| White | `#FFFFFF` | Cards, forms, admin canvas |
| Slate | `#53616B` | Supporting text |
| Muted slate | `#56646E` | Secondary metadata |
| Mist | `#E1E7E9` | Borders and muted surface |
| Pine | `#28645A` | Success state |
| Error red | `#A13D35` | Error text, border, and icon on a neutral surface |

Use dark text on pastel surfaces and white text on deep blue buttons. Do not use color alone to communicate state. Validate final color pairs against WCAG AA before implementation.

The prototype's key text pairs were checked locally: ink on light blue and light green exceeds 12:1; white on technical blue is 5.99:1; slate on those pastel surfaces exceeds 5.5:1. Error text and borders use the darker error red on a neutral gray surface. Checks cover solid-color text pairs only; they do not replace visual/browser accessibility review.

## Typography

- **UI family:** system sans-serif stack (`Inter`, `Segoe UI`, system UI fallbacks) to avoid external font downloads and preserve reliable rendering.
- **Display:** same family, medium weight, restrained size; no oversized marketing headline.
- **Body:** 16 px base with 1.55 line height; use 14 px only for supporting labels and metadata.
- **Admin data:** 14–16 px; tabular numbers where applicable; no tiny table text.
- **Line length:** target 60–75 characters on long descriptions.

## Spacing, borders, and motion

- 4 px base spacing scale: 4, 8, 12, 16, 24, 32, 48, 64.
- 1 px neutral borders for structure; use square/4 px corners on controls and 8 px on larger panels.
- Avoid excessive rounded cards, gradients, and ornamental animation.
- Motion is limited to short state changes; honor `prefers-reduced-motion`.

## Component patterns

- Public header with a text wordmark, catalogue navigation, and a consistent “Request for quotation” action.
- Public category navigation and search; category and brand filters and sorting are approved by D-011 and must be backed by published records.
- Product card: optional primary image, category, owner-provided brand and title, short description, and inquiry action; never show price or a shopping action.
- Product detail: published title, category, brand, image gallery, approved owner-provided specifications, related published products, and a product-specific inquiry action.
- Catalogue controls: search, category/brand filters, and sorting; always include loading, empty, and error states.
- Inquiry and quotation form: approved public interaction, but do not enable submission until the delivery/storage, field, spam, and retention decisions are recorded.
- Admin shell: compact top bar, left navigation on wide screens, mobile drawer on narrow screens, products list, and a dedicated add/edit page.
- Admin modules in this prototype: sign-in screen, product list/create/edit, homepage featured-product selection/order, and the approved public site-identity editor. Category and brand managers, a general content manager, inquiry administration, analytics, and other settings are omitted as unapproved. Owner-entered category/brand labels and approved JSONB specifications belong in the product editor, not separate management modules.
- Homepage slider: automatically advancing slides from administrator-selected published listings, with circular direct-selection indicators. It pauses on hover or keyboard focus, stops when the browser tab is hidden, and starts paused for reduced-motion preference. The prototype uses a six-second timing default. Product information comes from the listing; sample illustrations stand in for product images.
- Product entry form: general listing fields in the main column; optional image placeholder and publication visibility in a side panel.
- Form controls: persistent labels, helper text, inline validation, keyboard-visible focus, disabled/saving, success and error states.
- Confirmation: confirm unpublish; avoid hard-delete controls because delete policy is unresolved.
- Empty/loading/error states: explain the situation and provide a safe next action; avoid fake metrics and charts.

## Approved public sitemap

```text
Public
├── /                         Home/catalogue entry
├── /catalog                  Searchable and filterable catalogue
├── /categories/:slug         Category-filtered catalogue
├── /catalog/:slug            Product/service detail with approved public fields
├── /about                    Company information based on owner-provided content
├── /services                 Owner-provided service listings
├── /contact                  Owner-provided contact information
└── /inquiry                  Product-specific inquiry/quotation interface
```

The page capabilities are approved by D-011. Contact values must be provided by the owner. Inquiry submission, actual catalogue data, and the database-backed page layouts are not implemented until their backend foundations and inquiry handling are available.

## Administrator navigation

```text
Sign in
└── Products
    ├── Product list
    ├── Add product
    └── Edit product
└── Site identity
    ├── Display name
    ├── Catalogue descriptor
    └── Optional logo preview
└── Featured products
    ├── Choose published listings
    └── Set slide order
```

No dashboard analytics, category/brand management, specification editor, inquiry management, general content manager, or other settings module is included because they remain unapproved. The site-identity editor is approved by CR-13; the homepage product slider is approved by CR-14. Slider controls select existing published catalogue records and arrange their order. Product images in the slider use clearly labeled sample illustrations; production image storage and fallback behavior remain unresolved. The logo control previews and saves a selected image in browser-local prototype storage only. It is not a production upload workflow.

## Desktop and mobile wireframes

### Public — desktop

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ [optional logo] PYZ Enterprises · Communications catalogue [Request for quotation] │
├──────────────────────────────────────────────────────────────────────────┤
│ Product catalogue                ┌──────────────────────────┐          │
│ Explore communication            │ Featured art + sample    │          │
│ equipment and related items.      │ title and short summary  │          │
│ [Request for quotation]           │ [View] [Request quote]    │          │
│                                   │ ● ○                       │          │
│ Explore communication equipment and related products.                    │
│ Browse listings or request product information. [Request for quotation]  │
├──────────────────────────────────────────────────────────────────────────┤
│ Catalogue                                               [Search catalog] │
│ ┌─────────────┐  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐│
│ │ Categories  │  │ Illustration   │ │ Illustration   │ │ Illustration   ││
│ │ All         │  │ Category       │ │ Category       │ │ Category       ││
│ │ Radio ...   │  │ Sample title   │ │ Sample title   │ │ Sample title   ││
│ │             │  │ Description    │ │ Description    │ │ Description    ││
│ │             │  │ View / Ask     │ │ View / Ask     │ │ View / Ask     ││
│ └─────────────┘  └────────────────┘ └────────────────┘ └────────────────┘│
└──────────────────────────────────────────────────────────────────────────┘
```

### Public — mobile

```text
┌──────────────────────────────┐
│ [logo] PYZ             [Menu]│
├──────────────────────────────┤
│ Product catalogue            │
│ Explore communication        │
│ equipment and related items. │
│ [Request for quotation]      │
│ ┌──────────────────────────┐ │
│ │ Featured product · demo  │ │
│ │ Sample title / summary   │ │
│ │ [View] [Request quote]   │ │
│ │ ●  ○                    │ │
│ └──────────────────────────┘ │
├──────────────────────────────┤
│ [All] [Radio] [Solar →]      │
│ [Search the catalogue.....]  │
│ ┌──────────────────────────┐ │
│ │ Illustration · demo      │ │
│ │ Category                 │ │
│ │ Sample title             │ │
│ │ Short description        │ │
│ │ View details / Ask       │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

### Admin — desktop

```text
┌──────────────────────────────────────────────────────────────────────┐
│ PYZ ADMIN                                         View public site    │
├───────────────────┬──────────────────────────────────────────────────┤
│ Products          │ Featured products · Homepage                     │
│ Featured products │ Choose published listings; arrange order         │
│ Site identity     │ [x] Sample listing · Radio · Published   [↑] [↓] │
│                   │ [x] Sample listing · Solar · Published   [↑] [↓] │
│                   │ [ ] Sample listing · Safety · Unpublished       │
│                   │ Saved in this browser prototype only             │
└───────────────────┴──────────────────────────────────────────────────┘
```

### Admin — mobile

```text
┌──────────────────────────────┐
│ PYZ ADMIN           [Menu]   │
│ Featured products            │
│ Choose listings and order    │
│ ┌──────────────────────────┐ │
│ │ [x] Sample radio listing │ │
│ │ Published         [↑][↓] │ │
│ ├──────────────────────────┤ │
│ │ [ ] Sample listing       │ │
│ │ Unpublished              │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

## Interaction and accessibility states

- Keyboard: logical focus order, skip link, focus-visible outline, Enter/Space activation, Escape closes dialog/menu, no keyboard traps. The slider pauses on hover or keyboard focus; it has circular selectors and no explicit pause/play button or arrows.
- Responsive: navigation collapses at narrow widths; fields stack; product image/details stack; no horizontal scroll; touch controls at least 44 px target size.
- Loading: skeleton rows/cards with accessible status text.
- Empty: “No catalogue items yet” for public; “No products to manage” plus Add product for admin.
- Error: plain-language error and retry action; preserve form input.
- Validation: required title/category/short description inline; image optional. Validation copy/limits are design-only pending final data rules.
- Confirm: unpublish confirmation before changing public visibility; no hard-delete action.
- Inquiry: prototype form only; does not send or store information.

## Prototype boundary

The files in `prototype/` are isolated static design artifacts. They use clearly labeled mock content in `prototype/mock-data.js`, do not connect to Supabase or production systems, do not authenticate users, and do not send or store inquiries. Product form and search/filter interactions only demonstrate local UI states. The featured-product selection/order and site-identity editor are saved in browser-local storage for preview only. The optional selected logo also remains in this browser prototype. No company product facts, prices, performance claims, or contact details are fabricated.

## Design approval gate

The owner approved the revised visual direction, hierarchy, sitemap, navigation, component patterns, and interaction states on 2026-12-03. The prototype remains a mock-only design artifact. The Phase 8 audit confirmed that current production route shells do not implement the approved data workflows.
