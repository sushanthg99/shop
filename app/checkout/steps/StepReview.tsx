"use client";

import { useState } from "react";
import Image from "next/image";
import { useCheckout } from "@/context/CheckoutContext";
import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrdersContext";
import { formatPrice } from "@/utils/format";

function SectionCard({ title, onEdit, children }: { title: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-zinc-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-extrabold text-zinc-900 uppercase tracking-wide">{title}</h2>
        <button
          type="button"
          onClick={onEdit}
          className="text-xs font-semibold text-violet-600 hover:text-violet-700 transition-colors"
        >
          Edit
        </button>
      </div>
      {children}
    </div>
  );
}

export default function StepReview() {
  const { address, paymentMethod, cardDetails, upiId, appliedOffer, setStep } = useCheckout();
  const { items, totalPrice, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const [placing, setPlacing] = useState(false);

  const shipping = totalPrice >= 999 ? 0 : 99;
  const discount = appliedOffer ? Math.min(appliedOffer.discount, totalPrice) : 0;
  const grandTotal = totalPrice + shipping - discount;

  async function handlePlaceOrder() {
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 1800));
    placeOrder({
      items,
      address,
      paymentMethod,
      appliedOffer,
      subtotal: totalPrice,
      shipping,
      discount,
      total: grandTotal,
    });
    clearCart();
    setStep(4);
  }

  const maskedCard = cardDetails.number
    ? `•••• •••• •••• ${cardDetails.number.replace(/\s/g, "").slice(-4)}`
    : "";

  return (
    <section aria-labelledby="review-heading" className="space-y-4">
      <div className="bg-white rounded-2xl border border-zinc-200 p-5">
        <h1 id="review-heading" className="text-lg font-extrabold text-zinc-900 flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center" aria-hidden="true">3</span>
          Review your order
        </h1>
      </div>

      {/* Delivery address */}
      <SectionCard title="Delivery address" onEdit={() => setStep(1)}>
        <div className="text-sm text-zinc-700 space-y-0.5">
          <p className="font-semibold text-zinc-900">{address.fullName}</p>
          <p>{address.addressLine1}{address.addressLine2 ? `, ${address.addressLine2}` : ""}</p>
          <p>{address.city}, {address.state} — {address.pincode}</p>
          <p className="text-zinc-500">+91 {address.phone}</p>
        </div>
      </SectionCard>

      {/* Payment method */}
      <SectionCard title="Payment method" onEdit={() => setStep(2)}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center">
            {paymentMethod === "card" && (
              <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            )}
            {paymentMethod === "upi" && <span className="text-lg" aria-hidden="true">📱</span>}
            {paymentMethod === "cod" && <span className="text-lg" aria-hidden="true">💵</span>}
          </div>
          <div>
            {paymentMethod === "card" && (
              <>
                <p className="text-sm font-semibold text-zinc-900">Credit / Debit Card</p>
                <p className="text-xs text-zinc-500 font-mono">{maskedCard}</p>
              </>
            )}
            {paymentMethod === "upi" && (
              <>
                <p className="text-sm font-semibold text-zinc-900">UPI</p>
                <p className="text-xs text-zinc-500">{upiId}</p>
              </>
            )}
            {paymentMethod === "cod" && (
              <p className="text-sm font-semibold text-zinc-900">Cash on Delivery</p>
            )}
          </div>
        </div>
        {appliedOffer && (
          <div className="mt-3 flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            <svg className="w-4 h-4 text-emerald-500 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-xs font-semibold text-emerald-700">
              Coupon <span className="font-mono">{appliedOffer.code}</span> applied — saving {formatPrice(discount)}
            </span>
          </div>
        )}
      </SectionCard>

      {/* Items */}
      <SectionCard title={`Items (${items.length})`} onEdit={() => {}}>
        <ul className="space-y-3">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200">
                <Image src={product.image} alt={product.name} fill sizes="56px" className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-800 line-clamp-1">{product.name}</p>
                <p className="text-xs text-zinc-400">Qty: {quantity} × {formatPrice(product.price)}</p>
              </div>
              <span className="text-sm font-bold text-zinc-900 tabular-nums shrink-0">
                {formatPrice(product.price * quantity)}
              </span>
            </li>
          ))}
        </ul>
      </SectionCard>

      {/* Price breakdown */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-5 space-y-2.5 text-sm">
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
            <span>Discount ({appliedOffer.code})</span>
            <span className="tabular-nums">−{formatPrice(discount)}</span>
          </div>
        )}
        <div className="border-t border-zinc-200 pt-3 flex justify-between font-extrabold text-zinc-900 text-base">
          <span>Total payable</span>
          <span className="tabular-nums">{formatPrice(grandTotal)}</span>
        </div>
      </div>

      {/* Place order */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setStep(2)}
          className="h-12 px-6 border border-zinc-300 text-zinc-700 font-semibold rounded-xl hover:bg-zinc-100 active:scale-[0.98] transition-all text-sm flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
          </svg>
          Back
        </button>
        <button
          type="button"
          onClick={handlePlaceOrder}
          disabled={placing}
          className="flex-1 sm:flex-none sm:min-w-[220px] h-12 bg-violet-600 text-white font-semibold rounded-xl hover:bg-violet-700 disabled:bg-violet-400 active:scale-[0.98] transition-all flex items-center justify-center gap-2 px-8"
        >
          {placing ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing…
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Place order · {formatPrice(grandTotal)}
            </>
          )}
        </button>
      </div>

      <p className="text-xs text-zinc-400 text-center">
        By placing your order you agree to our Terms of Service and Privacy Policy.
      </p>
    </section>
  );
}
