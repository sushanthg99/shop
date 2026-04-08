# Cartify — Mini E-Commerce Product Showcase

A production-quality, SEO-optimised e-commerce product showcase built with **Next.js 16 (App Router)**, **TypeScript (strict)**, and **Tailwind CSS v4**.

---

## Project Overview

Cartify is a fully responsive, public-facing product showcase featuring 48 hand-picked products across 7 categories. It covers the complete shopping journey — from browsing and filtering, through a full checkout flow, to a persistent order history.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 — App Router |
| Language | TypeScript 5 — strict mode |
| Styling | Tailwind CSS v4 |
| State management | React Context API + `useReducer` |
| Persistence | `localStorage` (orders) |
| Images | `next/image` — Unsplash CDN |
| Rendering | SSG for product detail pages, static for all others |
| Currency | Indian Rupee (INR) via `Intl.NumberFormat` |

---

## Pages

| Route | Description | Rendering |
|---|---|---|
| `/` | Home — hero, category grid, featured products, reviews, delivery tracker, CTA | Static |
| `/products` | Product listing — search, category filter, sort | Static (client filters) |
| `/products/[id]` | Product detail — image, description, price, add-to-cart, related | SSG (48 pages) |
| `/cart` | Cart — quantity stepper, order summary, free shipping nudge | Static |
| `/checkout` | 3-step checkout — Delivery → Payment → Review & Place | Static |
| `/login` | Sign in / guest flow — animated image slider | Static |
| `/about` | About — mission, values, SLA metrics, trust & compliance | Static |
| `/orders` | Order history — persisted to localStorage | Static |
| `/orders/[id]` | Order detail — items, pricing, delivery timeline | Dynamic |

---

## Folder Structure

```
shop/
│
├── app/                              # Next.js App Router
│   ├── layout.tsx                    # Root layout — providers, Navbar, Footer, skip-link
│   ├── page.tsx                      # Home page
│   ├── globals.css                   # Design tokens + Tailwind import + animations
│   ├── error.tsx                     # Global error boundary (client)
│   ├── not-found.tsx                 # Custom 404 page
│   ├── icon.tsx                      # Auto-generated favicon via ImageResponse
│   ├── apple-icon.tsx                # Auto-generated Apple touch icon
│   ├── manifest.ts                   # PWA web manifest
│   ├── sitemap.ts                    # Dynamic XML sitemap (all routes + products)
│   ├── robots.ts                     # robots.txt — crawl rules
│   │
│   ├── about/
│   │   └── page.tsx                  # About page — mission, values, SLA, compliance
│   │
│   ├── cart/
│   │   ├── layout.tsx                # Cart SEO metadata
│   │   └── page.tsx                  # Cart page (client) — stepper, summary
│   │
│   ├── login/
│   │   ├── page.tsx                  # Login page (server + metadata)
│   │   ├── LoginForm.tsx             # Form (client island) — sign in + guest
│   │   └── ImageSlider.tsx           # Animated product image carousel (client)
│   │
│   ├── products/
│   │   ├── layout.tsx                # Products SEO metadata
│   │   ├── page.tsx                  # Product listing (client) — search/filter/sort
│   │   └── [id]/
│   │       ├── page.tsx              # Product detail (server, SSG)
│   │       └── AddToCartButton.tsx   # Add-to-cart client island
│   │
│   ├── checkout/
│   │   ├── layout.tsx                # Checkout metadata + CheckoutProvider
│   │   ├── page.tsx                  # Checkout orchestrator — renders active step
│   │   ├── OrderSummaryPanel.tsx     # Sticky order summary sidebar
│   │   └── steps/
│   │       ├── StepDelivery.tsx      # Step 1 — address form with validation
│   │       ├── StepPayment.tsx       # Step 2 — Card / UPI / COD + coupon offers
│   │       ├── StepReview.tsx        # Step 3 — review, place order
│   │       └── StepSuccess.tsx       # Step 4 — confirmation + delivery timeline
│   │
│   └── orders/
│       ├── layout.tsx                # Orders SEO metadata
│       ├── page.tsx                  # Order history list (hydrates from localStorage)
│       └── [id]/
│           └── page.tsx              # Order detail — items, pricing, address, payment
│
├── components/
│   ├── Navbar.tsx                    # Sticky nav — cart badge, user dropdown, mobile menu
│   ├── ProductCard.tsx               # Product card — inline quantity stepper
│   ├── SearchBar.tsx                 # Controlled search — live ARIA announcements
│   ├── Footer.tsx                    # Site footer — navigation, contact
│   └── DeliveryTracker.tsx           # Animated delivery scene (truck + handoff loop)
│
├── context/
│   ├── CartContext.tsx               # Cart state — useReducer, memoised totals
│   ├── AuthContext.tsx               # Auth state — login, loginAsGuest, logout
│   ├── CheckoutContext.tsx           # Checkout step + form state
│   └── OrdersContext.tsx             # Order history — placeOrder, localStorage sync
│
├── data/
│   ├── products.ts                   # 48 typed products across 7 categories
│   └── offers.ts                     # 4 coupon offers with eligibility rules
│
├── hooks/
│   └── useForm.ts                    # Generic form hook — validation, blur, touched state
│
├── types/
│   ├── index.ts                      # Product, CartItem, User, context types
│   ├── checkout.ts                   # DeliveryAddress, CardDetails, Offer, CheckoutState
│   └── order.ts                      # Order, OrderStatus, OrdersContextType
│
├── utils/
│   └── format.ts                     # formatPrice (INR), formatRating, filterByQuery
│
├── public/
│   ├── icon-192.png                  # PWA icon 192×192
│   ├── icon-512.png                  # PWA icon 512×512
│   └── .well-known/
│       └── security.txt              # Security contact disclosure
│
├── next.config.ts                    # Image domains, Turbopack root
├── tsconfig.json                     # TypeScript strict config
├── postcss.config.mjs                # Tailwind v4 PostCSS plugin
└── .env.example                      # Environment variable documentation
```

---

## Implementation Details

### Routing & Rendering Strategy

Next.js App Router is used throughout. The rendering strategy is chosen per route based on data requirements:

- **Static** — pages with no dynamic data (Home, About, Cart, Login, Products listing) are pre-rendered at build time
- **SSG with `generateStaticParams`** — all 48 product detail pages are pre-rendered at build time, giving instant load with no server round-trip
- **Dynamic** — `/orders/[id]` is server-rendered on demand because order IDs are generated at runtime

### State Management

Three separate React Contexts handle different domains:

**CartContext** uses `useReducer` with a typed discriminated union (`ADD | REMOVE | UPDATE | CLEAR`). Derived values (`totalItems`, `totalPrice`) are `useMemo`-memoised so they only recompute when the items array changes.

**AuthContext** manages three states: unauthenticated, signed-in (mock credentials), and guest. `loginAsGuest()` creates a real session with a `Guest` user object so the navbar, dropdown, and orders page all respond correctly.

**OrdersContext** persists orders to `localStorage` so they survive page navigation and browser refresh. It hydrates from storage on mount via `useEffect` to avoid SSR mismatch. The order detail page uses a hydration guard to prevent `notFound()` firing before localStorage has loaded.

**CheckoutContext** owns all checkout step state — address, payment method, card details, UPI ID, and applied offer. Each step component reads and writes to this context, keeping the orchestrator (`checkout/page.tsx`) clean.

### Component Architecture

Interactive sections are isolated as client component islands to keep the JS bundle minimal:

- `AddToCartButton` — client island on an otherwise server-rendered product detail page
- `LoginForm` — client island on a server-rendered login page
- `ProductCard` — client (needs cart context for the quantity stepper)
- `ProductsPage` — client (search/filter state)

All reusable components are wrapped in `React.memo()`. Event handlers use `useCallback`. This prevents unnecessary re-renders when parent state changes.

### SEO Implementation

Every route exports a `title` and `description` via the Next.js Metadata API. The root layout uses `title.template: "%s | Cartify"` so every page automatically gets the brand suffix.

Additional SEO signals:
- `metadataBase` set for absolute OpenGraph URLs
- OpenGraph and Twitter card metadata on root layout
- `robots` config — `index: true`, `follow: true`, `max-image-preview: large`
- Dynamic `sitemap.ts` — generates entries for all static routes + all 48 product pages
- `robots.ts` — disallows cart, checkout, and orders from crawlers
- Semantic HTML throughout — `<header>`, `<main>`, `<footer>`, `<nav>`, `<article>`, `<section>`, `<aside>`, `<address>`
- One `<h1>` per page, structured `<h2>`/`<h3>` hierarchy
- Skip-to-content link for keyboard users
- `aria-label`, `aria-current`, `aria-live`, `aria-describedby` on all interactive elements

### Performance

- `generateStaticParams` pre-renders all 48 product pages at build time
- `next/image` handles lazy loading, responsive `sizes`, and automatic WebP/AVIF conversion
- Tailwind CSS v4 — zero runtime CSS, all styles purged at build time
- `React.memo` on `ProductCard`, `Navbar`, `SearchBar`, `Footer`
- `useMemo` for cart totals, filtered product lists
- `useCallback` on all context methods and event handlers
- Client component islands keep server-rendered pages lean

### Form Validation

`useForm<T>` is a generic hook that accepts a validation rules map. It tracks `touched` state per field so errors only appear after the user has interacted with a field — standard UX pattern. Used in `StepDelivery` for the address form.

### Checkout Flow

The checkout is a 4-step wizard managed by `CheckoutContext`:

1. **Delivery** — address form with Indian states dropdown, +91 phone prefix, real-time validation
2. **Payment** — three radio-style tabs (Card / UPI / COD). Card tab: live number formatting, auto brand detection (Visa/MC/RuPay/Amex), expiry auto-formats MM/YY. UPI tab: ID input + one-tap shortcuts for GPay, PhonePe, Paytm, BHIM. Offers section: 4 pre-loaded coupons with eligibility checks, manual coupon input
3. **Review** — full order summary with masked card, applied discount, grand total. "Edit" links jump back to the correct step
4. **Success** — order ID, estimated delivery date, delivery timeline tracker, link to My Orders

### Order Persistence

`OrdersContext.placeOrder()` captures a full snapshot of the cart, address, payment method, and pricing at the moment of purchase — mirroring how a real backend stores an immutable order record. The snapshot is immediately written to `localStorage` so it survives navigation to `/orders` and `/orders/[id]`.

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm 9+

### Install & run

```bash
# Navigate to the project
cd shop

# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm start

# Type check
npx tsc --noEmit

# Lint
npm run lint
```

### Demo credentials

```
Email:    alex@example.com
Password: password123
```

Or click **Continue as guest** to browse without signing in. Guests can add to cart, checkout, and place orders.

---

## SEO Metadata Reference

| Route | Title | Description |
|---|---|---|
| `/` | `Home \| Cartify` | Welcome to Cartify… |
| `/products` | `Products \| Cartify` | Browse our full catalogue… |
| `/products/[id]` | `{product.name} \| Cartify` | `{product.description}` |
| `/cart` | `Cart \| Cartify` | Review your selected items… |
| `/login` | `Sign in \| Cartify` | Sign in to your Cartify account… |
| `/about` | `About \| Cartify` | Learn about Cartify's mission… |
| `/checkout` | `Checkout \| Cartify` | Complete your Cartify order securely |
| `/orders` | `My Orders \| Cartify` | Track and manage all your orders |
