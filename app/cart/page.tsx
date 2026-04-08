"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/utils/format";

function QuantityButton({ onClick, label, children }: { onClick: () => void; label: string; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors text-lg font-medium leading-none"
    >
      {children}
    </button>
  );
}

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center px-4 py-24 text-center">
        <div className="w-24 h-24 rounded-full bg-violet-50 flex items-center justify-center text-5xl mb-6 border border-violet-100" aria-hidden="true">
          🛒
        </div>
        <h1 className="text-2xl font-extrabold text-zinc-900 mb-2">Your cart is empty</h1>
        <p className="text-zinc-500 text-sm mb-8 max-w-xs">
          Looks like you haven&apos;t added anything yet. Browse our products to get started.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-violet-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-violet-700 active:scale-95 transition-all"
        >
          Start shopping
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Page header */}
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900">Shopping cart</h1>
            <p className="text-sm text-zinc-500 mt-0.5">
              {totalItems} item{totalItems !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-sm font-medium text-zinc-400 hover:text-red-500 transition-colors flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear cart
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Cart items ── */}
          <div className="lg:col-span-2 space-y-3" role="list" aria-label="Cart items">
            {items.map(({ product, quantity }) => (
              <article
                key={product.id}
                role="listitem"
                className="flex gap-4 bg-white rounded-2xl border border-zinc-200 p-4 hover:border-zinc-300 transition-colors"
              >
                {/* Image */}
                <Link
                  href={`/products/${product.id}`}
                  className="shrink-0 rounded-xl overflow-hidden"
                  aria-label={`View ${product.name}`}
                >
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-zinc-100 rounded-xl overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="96px"
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-violet-600 uppercase tracking-widest">
                      {product.category}
                    </span>
                    <Link href={`/products/${product.id}`}>
                      <h2 className="text-sm font-semibold text-zinc-900 hover:text-violet-700 transition-colors line-clamp-2 mt-0.5">
                        {product.name}
                      </h2>
                    </Link>
                  </div>

                  <div className="flex items-center gap-3 mt-3">
                    {/* Quantity stepper */}
                    <div
                      className="flex items-center border border-zinc-200 rounded-lg bg-zinc-50"
                      role="group"
                      aria-label={`Quantity for ${product.name}`}
                    >
                      <QuantityButton
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        label="Decrease quantity"
                      >
                        −
                      </QuantityButton>
                      <span
                        className="w-8 text-center text-sm font-semibold text-zinc-900 tabular-nums"
                        aria-label={`Quantity: ${quantity}`}
                      >
                        {quantity}
                      </span>
                      <QuantityButton
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        label="Increase quantity"
                      >
                        +
                      </QuantityButton>
                    </div>

                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="text-xs text-zinc-400 hover:text-red-500 transition-colors font-medium flex items-center gap-1"
                      aria-label={`Remove ${product.name} from cart`}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      Remove
                    </button>
                  </div>
                </div>

                {/* Line total */}
                <div className="shrink-0 text-right flex flex-col justify-between items-end">
                  <span className="text-base font-bold text-zinc-900">
                    {formatPrice(product.price * quantity)}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {formatPrice(product.price)} each
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* ── Order summary ── */}
          <aside className="lg:col-span-1" aria-label="Order summary">
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 sticky top-24">
              <h2 className="text-base font-extrabold text-zinc-900 mb-5">Order summary</h2>

              <div className="space-y-2.5 text-sm mb-4">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between text-zinc-600">
                    <span className="truncate max-w-[160px] text-zinc-500">
                      {product.name}
                      <span className="text-zinc-400"> ×{quantity}</span>
                    </span>
                    <span className="font-medium text-zinc-800 shrink-0 ml-2 tabular-nums">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-200 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-medium">
                    {totalPrice >= 999 ? "Free" : formatPrice(99)}
                  </span>
                </div>
              </div>

              <div className="border-t border-zinc-200 mt-4 pt-4 flex justify-between font-extrabold text-zinc-900 text-base">
                <span>Total</span>
                <span className="tabular-nums">
                  {formatPrice(totalPrice >= 999 ? totalPrice : totalPrice + 99)}
                </span>
              </div>

              {totalPrice < 999 && (
                <p className="mt-3 text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  Add {formatPrice(999 - totalPrice)} more for free shipping
                </p>
              )}

              <Link
                href="/checkout"
                className="mt-5 w-full bg-violet-600 text-white font-semibold py-3.5 rounded-xl hover:bg-violet-700 active:scale-[0.98] transition-all shadow-lg shadow-violet-200 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Proceed to checkout
              </Link>

              <Link
                href="/products"
                className="mt-3 flex items-center justify-center gap-1.5 text-sm text-zinc-500 hover:text-violet-600 transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                </svg>
                Continue shopping
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
