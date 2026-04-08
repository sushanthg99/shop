"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useCheckout } from "@/context/CheckoutContext";
import StepDelivery from "./steps/StepDelivery";
import StepPayment from "./steps/StepPayment";
import StepReview from "./steps/StepReview";
import StepSuccess from "./steps/StepSuccess";
import OrderSummaryPanel from "./OrderSummaryPanel";

const STEPS = [
  { id: 1, label: "Delivery" },
  { id: 2, label: "Payment" },
  { id: 3, label: "Review" },
] as const;

function StepIndicator({ current }: { current: number }) {
  return (
    <nav aria-label="Checkout progress" className="flex items-center gap-0">
      {STEPS.map((s, i) => {
        const done = current > s.id;
        const active = current === s.id;
        return (
          <div key={s.id} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  done
                    ? "bg-emerald-500 text-white"
                    : active
                    ? "bg-violet-600 text-white ring-4 ring-violet-100"
                    : "bg-zinc-200 text-zinc-500"
                }`}
                aria-current={active ? "step" : undefined}
              >
                {done ? (
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  s.id
                )}
              </div>
              <span
                className={`text-sm font-medium hidden sm:block ${
                  active ? "text-violet-700" : done ? "text-emerald-600" : "text-zinc-400"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`w-12 sm:w-20 h-0.5 mx-2 rounded-full transition-all ${
                  current > s.id ? "bg-emerald-400" : "bg-zinc-200"
                }`}
                aria-hidden="true"
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}

export default function CheckoutPage() {
  const { items, totalItems } = useCart();
  const { step } = useCheckout();
  const router = useRouter();

  // Guard: redirect to cart if empty (unless on success screen)
  useEffect(() => {
    if (totalItems === 0 && step !== 4) router.replace("/cart");
  }, [totalItems, step, router]);

  if (totalItems === 0 && step !== 4) return null;

  if (step === 4) return <StepSuccess />;

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* ── Top bar ── */}
      <div className="bg-white border-b border-zinc-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Cartify home">
            <span className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-white font-black text-sm" aria-hidden="true">C</span>
            <span className="text-lg font-bold text-zinc-900 hidden sm:block">Cartify</span>
          </Link>

          <StepIndicator current={step} />

          {/* Secure badge */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-500">
            <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Secure checkout
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — active step */}
          <div className="lg:col-span-2">
            {step === 1 && <StepDelivery />}
            {step === 2 && <StepPayment />}
            {step === 3 && <StepReview />}
          </div>

          {/* Right — order summary */}
          <aside className="lg:col-span-1">
            <OrderSummaryPanel />
          </aside>
        </div>
      </div>
    </div>
  );
}
