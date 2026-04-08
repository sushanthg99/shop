"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useCheckout } from "@/context/CheckoutContext";
import { formatPrice } from "@/utils/format";

export default function OrderSummaryPanel() {
  const { items, totalPrice } = useCart();
  const { appliedOffer } = useCheckout();

  const shipping = totalPrice >= 999 ? 0 : 99;
  const discount = appliedOffer ? Math.min(appliedOffer.discount, totalPrice) : 0;
  const grandTotal = totalPrice + shipping - discount;

  return (
    <div className="bg-white rounded-2xl border border-zinc-200 p-5 sticky top-24 space-y-5">
      <h2 className="text-sm font-extrabold text-zinc-900 uppercase tracking-wide">
        Order summary
      </h2>

      {/* Items */}
      <ul className="space-y-3 max-h-64 overflow-y-auto pr-1" aria-label="Items in order">
        {items.map(({ product, quantity }) => (
          <li key={product.id} className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200">
              <Image src={product.image} alt={product.name} fill sizes="48px" className="object-cover" />
              {/* Quantity badge */}
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-violet-600 text-white text-[10px] font-bold flex items-center justify-center leading-none">
                {quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-zinc-800 line-clamp-1">{product.name}</p>
              <p className="text-xs text-zinc-400">{formatPrice(product.price)} each</p>
            </div>
            <span className="text-xs font-bold text-zinc-900 tabular-nums shrink-0">
              {formatPrice(product.price * quantity)}
            </span>
          </li>
        ))}
      </ul>

      {/* Pricing breakdown */}
      <div className="border-t border-zinc-100 pt-4 space-y-2 text-sm">
        <div className="flex justify-between text-zinc-500">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex justify-between text-zinc-500">
          <span>Shipping</span>
          <span className={shipping === 0 ? "text-emerald-600 font-medium" : "tabular-nums"}>
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </span>
        </div>
        {appliedOffer && (
          <div className="flex justify-between text-emerald-600 font-medium">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              {appliedOffer.code}
            </span>
            <span className="tabular-nums">−{formatPrice(discount)}</span>
          </div>
        )}
      </div>

      <div className="border-t border-zinc-200 pt-4 flex justify-between font-extrabold text-zinc-900">
        <span>Total</span>
        <span className="tabular-nums text-lg">{formatPrice(grandTotal)}</span>
      </div>

      {/* Trust */}
      <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-400 pt-1">
        <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        256-bit SSL encrypted
      </div>
    </div>
  );
}
