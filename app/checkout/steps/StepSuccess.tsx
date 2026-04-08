"use client";

import Link from "next/link";
import { useCheckout } from "@/context/CheckoutContext";

// Generate a mock order ID
function generateOrderId() {
  return `SHC${Date.now().toString(36).toUpperCase()}`;
}

const ORDER_ID = generateOrderId();

export default function StepSuccess() {
  const { address, paymentMethod } = useCheckout();

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center">
        {/* Animated checkmark */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-emerald-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          {/* Pulse ring */}
          <div className="absolute inset-0 rounded-full bg-emerald-200 animate-ping opacity-30" aria-hidden="true" />
        </div>

        <h1 className="text-3xl font-extrabold text-zinc-900 mb-2">Order placed!</h1>
        <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
          Thank you{address.fullName ? `, ${address.fullName.split(" ")[0]}` : ""}! Your order has been confirmed and will be delivered to{" "}
          <span className="font-medium text-zinc-700">{address.city || "your address"}</span>.
        </p>

        {/* Order details card */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 mb-6 text-left space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500">Order ID</span>
            <span className="font-mono font-semibold text-zinc-900">{ORDER_ID}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500">Payment</span>
            <span className="font-semibold text-zinc-900 capitalize">
              {paymentMethod === "cod" ? "Cash on Delivery" : paymentMethod === "upi" ? "UPI" : "Card"}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500">Estimated delivery</span>
            <span className="font-semibold text-zinc-900">
              {new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
                weekday: "short", day: "numeric", month: "short",
              })}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500">Deliver to</span>
            <span className="font-semibold text-zinc-900 text-right max-w-[180px]">
              {address.city ? `${address.city}, ${address.state}` : "—"}
            </span>
          </div>
        </div>

        {/* Delivery timeline */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-5 mb-8">
          <p className="text-xs font-bold text-zinc-500 uppercase tracking-wide mb-4">Delivery timeline</p>
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 right-0 top-4 h-0.5 bg-zinc-200" aria-hidden="true">
              <div className="h-full bg-emerald-400 w-1/4 rounded-full" />
            </div>
            {[
              { label: "Confirmed", done: true },
              { label: "Packed", done: false },
              { label: "Shipped", done: false },
              { label: "Delivered", done: false },
            ].map(({ label, done }) => (
              <div key={label} className="flex flex-col items-center gap-2 relative z-10">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${done ? "bg-emerald-500 border-emerald-500" : "bg-white border-zinc-300"}`}>
                  {done ? (
                    <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-zinc-300" aria-hidden="true" />
                  )}
                </div>
                <span className="text-[10px] font-medium text-zinc-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/orders"
            className="inline-flex items-center justify-center gap-2 bg-violet-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-violet-700 active:scale-95 transition-all"
          >
            View my orders
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 border border-zinc-300 text-zinc-700 font-semibold px-8 py-3 rounded-xl hover:bg-zinc-100 active:scale-95 transition-all"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
