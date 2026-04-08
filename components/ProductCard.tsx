"use client";

import Image from "next/image";
import Link from "next/link";
import { memo, useCallback } from "react";
import { Product } from "@/types";
import { formatPrice } from "@/utils/format";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`Rated ${rating} out of 5 — ${count.toLocaleString()} reviews`}
    >
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((s) => (
          <svg
            key={s}
            className={`w-3.5 h-3.5 ${
              s <= full
                ? "text-amber-400"
                : s === full + 1 && half
                ? "text-amber-300"
                : "text-zinc-200"
            }`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-xs text-zinc-400 tabular-nums">
        {rating} <span className="text-zinc-300">·</span> {count.toLocaleString()}
      </span>
    </div>
  );
}

// ── Quantity stepper shown once item is in cart ───────────────────────────
function QuantityStepper({
  quantity,
  productId,
  productName,
}: {
  quantity: number;
  productId: string;
  productName: string;
}) {
  const { updateQuantity } = useCart();

  const decrement = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      updateQuantity(productId, quantity - 1); // quantity - 1 === 0 → removes from cart
    },
    [productId, quantity, updateQuantity]
  );

  const increment = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      updateQuantity(productId, quantity + 1);
    },
    [productId, quantity, updateQuantity]
  );

  return (
    <div
      className="flex items-center rounded-lg overflow-hidden border border-violet-600 bg-white"
      role="group"
      aria-label={`Quantity for ${productName}`}
    >
      {/* Decrement — shows trash icon when qty is 1 */}
      <button
        onClick={decrement}
        aria-label={quantity === 1 ? `Remove ${productName} from cart` : "Decrease quantity"}
        className="w-8 h-8 flex items-center justify-center text-violet-600 hover:bg-violet-50 active:bg-violet-100 transition-colors"
      >
        {quantity === 1 ? (
          // Trash icon — makes it clear the item will be removed
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        ) : (
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
          </svg>
        )}
      </button>

      {/* Count */}
      <span
        className="w-7 text-center text-sm font-bold text-violet-700 tabular-nums select-none"
        aria-live="polite"
        aria-atomic="true"
      >
        {quantity}
      </span>

      {/* Increment */}
      <button
        onClick={increment}
        aria-label="Increase quantity"
        className="w-8 h-8 flex items-center justify-center text-violet-600 hover:bg-violet-50 active:bg-violet-100 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
}

// ── Add button shown when item is NOT in cart ─────────────────────────────
function AddButton({
  product,
  outOfStock,
}: {
  product: Product;
  outOfStock: boolean;
}) {
  const { addToCart } = useCart();

  const handleAdd = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      if (outOfStock) return;
      addToCart(product);
    },
    [addToCart, product, outOfStock]
  );

  return (
    <button
      onClick={handleAdd}
      disabled={outOfStock}
      aria-label={
        outOfStock ? `${product.name} is out of stock` : `Add ${product.name} to cart`
      }
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg transition-all duration-150 ${
        outOfStock
          ? "bg-zinc-100 text-zinc-400 cursor-not-allowed"
          : "bg-violet-600 text-white hover:bg-violet-700 active:scale-95"
      }`}
    >
      {outOfStock ? (
        "Unavailable"
      ) : (
        <>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add
        </>
      )}
    </button>
  );
}

// ── Card ─────────────────────────────────────────────────────────────────
function ProductCard({ product }: ProductCardProps) {
  const { items } = useCart();

  // Derive quantity directly from cart state — single source of truth
  const cartItem = items.find((i) => i.product.id === product.id);
  const quantity = cartItem?.quantity ?? 0;
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <article className="group relative bg-white rounded-2xl border border-zinc-200 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-0.5">
      {/* ── Image ── */}
      <Link
        href={`/products/${product.id}`}
        className="block relative overflow-hidden bg-zinc-100"
        style={{ aspectRatio: "4/3" }}
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {outOfStock && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-800/90 text-white backdrop-blur-sm">
              Out of stock
            </span>
          )}
          {lowStock && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/90 text-white backdrop-blur-sm">
              Only {product.stock} left
            </span>
          )}
        </div>
      </Link>

      {/* ── Content ── */}
      <div className="flex flex-col flex-1 p-4 gap-2.5">
        <span className="text-[11px] font-semibold text-violet-600 uppercase tracking-widest">
          {product.category}
        </span>

        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-semibold text-zinc-900 leading-snug hover:text-violet-700 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <StarRating rating={product.rating} count={product.reviewCount} />

        <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* ── Price + CTA ── */}
        <div className="flex items-center justify-between pt-2 border-t border-zinc-100 mt-auto">
          <span className="text-base font-bold text-zinc-900">{formatPrice(product.price)}</span>

          {/* Swap between stepper and add button based on cart state */}
          {quantity > 0 ? (
            <QuantityStepper
              quantity={quantity}
              productId={product.id}
              productName={product.name}
            />
          ) : (
            <AddButton product={product} outOfStock={outOfStock} />
          )}
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
