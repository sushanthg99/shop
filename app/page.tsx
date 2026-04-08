import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import DeliveryTracker from "@/components/DeliveryTracker";

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to Cartify — discover featured products across electronics, fashion, and lifestyle.",
};

const featuredProducts = products.filter((p) => p.featured).slice(0, 8);

const CATEGORIES = [
  {
    label: "Electronics",
    description: "Gadgets & tech",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    href: "/products",
    color: "from-blue-600/80 to-indigo-700/80",
  },
  {
    label: "Clothing",
    description: "Style essentials",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80",
    href: "/products",
    color: "from-rose-500/80 to-pink-700/80",
  },
  {
    label: "Footwear",
    description: "Step in comfort",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    href: "/products",
    color: "from-amber-500/80 to-orange-600/80",
  },
  {
    label: "Lifestyle",
    description: "Everyday living",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80",
    href: "/products",
    color: "from-emerald-500/80 to-teal-700/80",
  },
  {
    label: "Sports",
    description: "Train harder",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80",
    href: "/products",
    color: "from-violet-500/80 to-purple-700/80",
  },
  {
    label: "Beauty",
    description: "Glow up",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80",
    href: "/products",
    color: "from-fuchsia-500/80 to-pink-600/80",
  },
];

const TRUST = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
    title: "Free shipping",
    body: "On all orders over ₹999",
    color: "bg-violet-100 text-violet-600",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "30-day returns",
    body: "No questions asked",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Secure payments",
    body: "256-bit SSL encryption",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "24/7 support",
    body: "Always here to help",
    color: "bg-amber-100 text-amber-600",
  },
];

const REVIEWS = [
  { name: "Priya S.", rating: 5, text: "Absolutely love the quality. Delivered in 2 days!", avatar: "PS" },
  { name: "Rahul M.", rating: 5, text: "Best online shopping experience I've had.", avatar: "RM" },
  { name: "Ananya K.", rating: 5, text: "The headphones are incredible. Worth every rupee.", avatar: "AK" },
  { name: "Vikram T.", rating: 4, text: "Great products, fast shipping. Will order again.", avatar: "VT" },
  { name: "Sneha R.", rating: 5, text: "Packaging was perfect and the watch looks stunning.", avatar: "SR" },
];

export default function HomePage() {
  return (
    <>
      {/* ══════════════════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950"
        aria-labelledby="hero-heading"
      >
        {/* Mesh gradient blobs */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-600/20 blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-purple-900/30 blur-[80px]" />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-0 sm:pt-24 lg:pt-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-end">

            {/* ── Left copy ── */}
            <div className="text-center lg:text-left pb-16 sm:pb-20 lg:pb-28">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 text-violet-200 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-7">
                <span className="flex h-2 w-2 relative" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                New arrivals — Spring 2026
              </div>

              <h1
                id="hero-heading"
                className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6"
              >
                Shop smarter,
                <br />
                live{" "}
                <span className="relative whitespace-nowrap">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
                    better
                  </span>
                  {/* Underline squiggle */}
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 220 12" fill="none" aria-hidden="true">
                    <path d="M2 9 C40 3, 80 11, 120 5 C160 -1, 200 9, 218 6" stroke="url(#grad)" strokeWidth="3" strokeLinecap="round" fill="none" />
                    <defs>
                      <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#fcd34d" />
                        <stop offset="100%" stopColor="#fb923c" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>

              <p className="text-slate-300 text-lg leading-relaxed max-w-md mx-auto lg:mx-0 mb-10">
                Curated electronics, fashion, and lifestyle essentials. 48 products across 7 categories — all hand-picked for quality.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 bg-white text-violet-900 font-bold px-8 py-4 rounded-2xl hover:bg-violet-50 active:scale-95 transition-all shadow-2xl shadow-violet-900/40 text-sm"
                >
                  Explore all products
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/10 active:scale-95 transition-all text-sm backdrop-blur-sm"
                >
                  Our story
                </Link>
              </div>

              {/* Social proof row */}
              <div className="flex items-center gap-4 mt-10 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {["PS", "RM", "AK", "VT", "SR"].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 border-2 border-violet-950 flex items-center justify-center text-white text-[9px] font-bold" aria-hidden="true">
                      {i}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {[1,2,3,4,5].map((s) => (
                      <svg key={s} className="w-3.5 h-3.5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    <span className="text-white font-semibold">50,000+</span> happy customers
                  </p>
                </div>
              </div>
            </div>

            {/* ── Right — stacked product images ── */}
            <div className="hidden lg:flex justify-end items-end pb-0 relative">
              {/* Back card */}
              <div className="absolute right-16 bottom-8 w-52 h-64 rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-6 opacity-60">
                <Image src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80" alt="" fill className="object-cover" sizes="208px" />
              </div>
              {/* Middle card */}
              <div className="absolute right-8 bottom-4 w-56 h-72 rounded-3xl overflow-hidden border border-white/10 shadow-2xl -rotate-3 opacity-80">
                <Image src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" alt="" fill className="object-cover" sizes="224px" />
              </div>
              {/* Front card */}
              <div className="relative w-64 h-80 rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"
                  alt="Featured product"
                  fill
                  priority
                  className="object-cover"
                  sizes="256px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-xs font-semibold opacity-80 mb-1">Featured</p>
                  <p className="text-white text-sm font-bold leading-tight">Noise-Cancelling Headphones</p>
                  <p className="text-amber-300 text-sm font-bold mt-1">₹24,999</p>
                </div>
              </div>

              {/* Floating stat cards */}
              <div className="absolute top-8 right-0 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-zinc-100">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-lg" aria-hidden="true">📦</div>
                <div>
                  <p className="text-[10px] text-zinc-500 leading-none">Orders today</p>
                  <p className="text-sm font-extrabold text-zinc-900 mt-0.5">1,284</p>
                </div>
              </div>
              <div className="absolute top-28 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-zinc-100">
                <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-lg" aria-hidden="true">⭐</div>
                <div>
                  <p className="text-[10px] text-zinc-500 leading-none">Avg. rating</p>
                  <p className="text-sm font-extrabold text-zinc-900 mt-0.5">4.8 / 5.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="relative border-t border-white/10 bg-white/5 backdrop-blur-sm mt-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/10">
            {[
              { value: "48", label: "Products" },
              { value: "50K+", label: "Customers" },
              { value: "4.8★", label: "Rating" },
              { value: "Free", label: "Returns" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center px-4">
                <p className="text-xl font-extrabold text-white">{value}</p>
                <p className="text-xs text-violet-300 mt-0.5 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          TRUST BAR
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white border-b border-zinc-100" aria-label="Why shop with us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST.map(({ icon, title, body, color }) => (
              <div key={title} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-zinc-50 transition-colors">
                <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center shrink-0`}>
                  {icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{title}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SHOP BY CATEGORY
      ══════════════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-labelledby="categories-heading">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-violet-600 text-xs font-bold uppercase tracking-widest mb-2">Explore</p>
            <h2 id="categories-heading" className="text-3xl font-extrabold text-zinc-900">Shop by category</h2>
          </div>
          <Link href="/products" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors">
            All products
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map(({ label, description, image, href, color }) => (
            <Link
              key={label}
              href={href}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <Image
                src={image}
                alt={label}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${color} opacity-80 group-hover:opacity-90 transition-opacity`} aria-hidden="true" />
              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <p className="text-white font-bold text-sm leading-tight">{label}</p>
                <p className="text-white/80 text-xs mt-0.5">{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          FEATURED PRODUCTS
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-zinc-50 py-16" aria-labelledby="featured-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-violet-600 text-xs font-bold uppercase tracking-widest mb-2">Hand-picked</p>
              <h2 id="featured-heading" className="text-3xl font-extrabold text-zinc-900">Featured products</h2>
            </div>
            <Link href="/products" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors">
              View all
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link href="/products" className="inline-flex items-center justify-center gap-2 bg-violet-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-violet-700 transition-colors">
              View all products
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PROMO BANNER — split layout
      ══════════════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-labelledby="promo-heading">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Left — dark */}
          <div className="relative rounded-3xl overflow-hidden bg-zinc-900 p-8 sm:p-10 flex flex-col justify-between min-h-[280px]">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-violet-600/20 blur-3xl" />
            </div>
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 bg-violet-600/20 text-violet-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" aria-hidden="true" />
                New season
              </span>
              <h2 id="promo-heading" className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-3">
                Tech that keeps<br />up with you
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
                From noise-cancelling headphones to mechanical keyboards — gear built for the way you work and play.
              </p>
            </div>
            <Link
              href="/products"
              className="relative mt-6 self-start inline-flex items-center gap-2 bg-white text-zinc-900 font-semibold px-6 py-3 rounded-xl hover:bg-zinc-100 active:scale-95 transition-all text-sm"
            >
              Shop electronics
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          {/* Right — light */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-50 to-orange-100 p-8 sm:p-10 flex flex-col justify-between min-h-[280px] border border-amber-200">
            <div className="pointer-events-none absolute bottom-0 right-0 w-48 h-48 opacity-20" aria-hidden="true">
              <div className="w-full h-full rounded-full bg-amber-400 blur-3xl" />
            </div>
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                🔥 Trending
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 leading-tight mb-3">
                Style that speaks<br />for itself
              </h2>
              <p className="text-zinc-600 text-sm leading-relaxed max-w-xs">
                Merino wool, linen shirts, puffer jackets — clothing that works as hard as you do, without trying too hard.
              </p>
            </div>
            <Link
              href="/products"
              className="relative mt-6 self-start inline-flex items-center gap-2 bg-zinc-900 text-white font-semibold px-6 py-3 rounded-xl hover:bg-zinc-800 active:scale-95 transition-all text-sm"
            >
              Shop clothing
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          CUSTOMER REVIEWS
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white border-y border-zinc-100 py-16 overflow-hidden" aria-labelledby="reviews-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
          <p className="text-violet-600 text-xs font-bold uppercase tracking-widest mb-2">Social proof</p>
          <h2 id="reviews-heading" className="text-3xl font-extrabold text-zinc-900">What customers say</h2>
        </div>
        <div className="flex gap-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex-wrap justify-center">
          {REVIEWS.map(({ name, rating, text, avatar }) => (
            <div key={name} className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5 w-full sm:w-72 flex-shrink-0">
              <div className="flex items-center gap-0.5 mb-3" aria-label={`${rating} out of 5 stars`}>
                {[1,2,3,4,5].map((s) => (
                  <svg key={s} className={`w-4 h-4 ${s <= rating ? "text-amber-400" : "text-zinc-200"}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed mb-4">&ldquo;{text}&rdquo;</p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xs font-bold flex items-center justify-center" aria-hidden="true">
                  {avatar}
                </div>
                <p className="text-sm font-semibold text-zinc-900">{name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Delivery tracker ─────────────────────────────────────────────── */}
      <DeliveryTracker />

      {/* ══════════════════════════════════════════════════════════════════
          FINAL CTA
      ══════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-600 py-20"
        aria-labelledby="cta-heading"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-violet-200 text-xs font-bold uppercase tracking-widest mb-4">Don&apos;t wait</p>
          <h2 id="cta-heading" className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
            Your next favourite
            <br />thing is one click away
          </h2>
          <p className="text-violet-200 text-base max-w-xl mx-auto mb-10 leading-relaxed">
            48 hand-picked products. Free shipping over ₹999. 30-day returns. What are you waiting for?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-white text-violet-700 font-bold px-10 py-4 rounded-2xl hover:bg-violet-50 active:scale-95 transition-all shadow-2xl shadow-violet-900/30 text-sm"
            >
              Browse all products
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-10 py-4 rounded-2xl hover:bg-white/10 active:scale-95 transition-all text-sm"
            >
              Create account
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
