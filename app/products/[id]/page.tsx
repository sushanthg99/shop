import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { formatPrice } from "@/utils/format";
import AddToCartButton from "./AddToCartButton";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.description };
}

function StarRow({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Rated ${rating} out of 5 — ${count.toLocaleString()} reviews`}>
      <div className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((s) => (
          <svg key={s} className={`w-5 h-5 ${s <= Math.round(rating) ? "text-amber-400" : "text-zinc-200"}`} viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-sm font-semibold text-zinc-700">{rating}</span>
      <span className="text-sm text-zinc-400">({count.toLocaleString()} reviews)</span>
    </div>
  );
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm">
              <li>
                <Link href="/" className="text-zinc-400 hover:text-violet-600 transition-colors">Home</Link>
              </li>
              <li className="text-zinc-300" aria-hidden="true">/</li>
              <li>
                <Link href="/products" className="text-zinc-400 hover:text-violet-600 transition-colors">Products</Link>
              </li>
              <li className="text-zinc-300" aria-hidden="true">/</li>
              <li className="text-zinc-700 font-medium truncate max-w-[200px]" aria-current="page">
                {product.name}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          {/* Image panel */}
          <div className="space-y-3">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-zinc-200 shadow-sm">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Stock overlay badge */}
              {(outOfStock || lowStock) && (
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm ${
                    outOfStock ? "bg-zinc-900/80 text-white" : "bg-amber-500/90 text-white"
                  }`}>
                    {outOfStock ? "Out of stock" : `Only ${product.stock} left`}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Details panel */}
          <div className="flex flex-col gap-5">
            {/* Category + name */}
            <div>
              <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">
                {product.category}
              </span>
              <h1 className="text-3xl font-extrabold text-zinc-900 leading-tight mt-1.5">
                {product.name}
              </h1>
            </div>

            {/* Rating */}
            <StarRow rating={product.rating} count={product.reviewCount} />

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-extrabold text-zinc-900">
                {formatPrice(product.price)}
              </span>
            </div>

            {/* Divider */}
            <hr className="border-zinc-200" />

            {/* Description */}
            <p className="text-zinc-600 leading-relaxed text-[15px]">{product.description}</p>

            {/* Stock status */}
            <div className="flex items-center gap-2 text-sm">
              {outOfStock ? (
                <span className="inline-flex items-center gap-1.5 text-red-600 font-medium">
                  <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true" />
                  Out of stock
                </span>
              ) : lowStock ? (
                <span className="inline-flex items-center gap-1.5 text-amber-600 font-medium">
                  <span className="w-2 h-2 rounded-full bg-amber-500" aria-hidden="true" />
                  Only {product.stock} remaining
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-emerald-600 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  In stock — ready to ship
                </span>
              )}
            </div>

            {/* Add to cart */}
            <AddToCartButton product={product} />

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: "🚚", label: "Free shipping", sub: "Orders over ₹999" },
                { icon: "↩️", label: "30-day returns", sub: "No questions asked" },
                { icon: "🔒", label: "Secure checkout", sub: "256-bit encryption" },
              ].map(({ icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center bg-zinc-50 rounded-xl p-3 border border-zinc-200">
                  <span className="text-xl mb-1.5" aria-hidden="true">{icon}</span>
                  <span className="text-xs font-semibold text-zinc-700 leading-tight">{label}</span>
                  <span className="text-[10px] text-zinc-400 mt-0.5">{sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Related products ── */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading">
            <div className="flex items-center justify-between mb-6">
              <h2 id="related-heading" className="text-2xl font-extrabold text-zinc-900">
                More in {product.category}
              </h2>
              <Link
                href="/products"
                className="text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  className="group bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="relative aspect-square bg-zinc-100">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-violet-600 font-semibold uppercase tracking-wide mb-1">{p.category}</p>
                    <p className="text-sm font-semibold text-zinc-900 line-clamp-1">{p.name}</p>
                    <p className="text-sm font-bold text-zinc-900 mt-1">{formatPrice(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
