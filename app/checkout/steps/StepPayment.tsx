"use client";

import { useState, useCallback } from "react";
import { useCheckout } from "@/context/CheckoutContext";
import { useCart } from "@/context/CartContext";
import { OFFERS } from "@/data/offers";
import { Offer, PaymentMethod } from "@/types/checkout";
import { formatPrice } from "@/utils/format";

// ── Card number formatter ─────────────────────────────────────────────────
function formatCardNumber(v: string) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function formatExpiry(v: string) {
  const digits = v.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

// ── Card brand detector ───────────────────────────────────────────────────
function detectBrand(num: string): string {
  const n = num.replace(/\s/g, "");
  if (/^4/.test(n)) return "Visa";
  if (/^5[1-5]/.test(n)) return "Mastercard";
  if (/^3[47]/.test(n)) return "Amex";
  if (/^6/.test(n)) return "RuPay";
  return "";
}

const INPUT_CLS =
  "w-full h-11 px-4 text-sm border border-zinc-300 rounded-xl bg-white text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition hover:border-zinc-400";

// ── Payment method tab ────────────────────────────────────────────────────
function PaymentTab({
  id, active, onClick, icon, label, sublabel,
}: {
  id: PaymentMethod; active: boolean; onClick: () => void;
  icon: React.ReactNode; label: string; sublabel?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={`flex items-center gap-3 w-full p-4 rounded-xl border-2 text-left transition-all ${
        active
          ? "border-violet-600 bg-violet-50"
          : "border-zinc-200 bg-white hover:border-zinc-300"
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${active ? "bg-violet-100" : "bg-zinc-100"}`}>
        {icon}
      </div>
      <div>
        <p className={`text-sm font-semibold ${active ? "text-violet-700" : "text-zinc-800"}`}>{label}</p>
        {sublabel && <p className="text-xs text-zinc-400 mt-0.5">{sublabel}</p>}
      </div>
      <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${active ? "border-violet-600" : "border-zinc-300"}`}>
        {active && <div className="w-2.5 h-2.5 rounded-full bg-violet-600" aria-hidden="true" />}
      </div>
    </button>
  );
}

// ── Offer card ────────────────────────────────────────────────────────────
function OfferCard({
  offer, applied, totalPrice, onToggle,
}: {
  offer: Offer; applied: boolean; totalPrice: number; onToggle: () => void;
}) {
  const eligible = totalPrice >= offer.minOrder;
  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all ${
        applied
          ? "border-emerald-500 bg-emerald-50"
          : eligible
          ? "border-zinc-200 bg-white hover:border-violet-300 cursor-pointer"
          : "border-zinc-100 bg-zinc-50 opacity-60 cursor-not-allowed"
      }`}
      onClick={eligible ? onToggle : undefined}
      role="button"
      tabIndex={eligible ? 0 : -1}
      aria-pressed={applied}
      aria-disabled={!eligible}
      onKeyDown={(e) => { if (eligible && (e.key === "Enter" || e.key === " ")) onToggle(); }}
    >
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-lg ${applied ? "bg-emerald-100" : "bg-violet-50"}`} aria-hidden="true">
        🏷️
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold font-mono bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded">
            {offer.code}
          </span>
          {applied && (
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Applied
            </span>
          )}
        </div>
        <p className="text-sm font-semibold text-zinc-800 mt-1">{offer.label}</p>
        <p className="text-xs text-zinc-500 mt-0.5">{offer.description}</p>
        {!eligible && (
          <p className="text-xs text-amber-600 mt-1">
            Add {formatPrice(offer.minOrder - totalPrice)} more to unlock
          </p>
        )}
      </div>
      <div className="shrink-0 text-sm font-bold text-emerald-600">
        −{formatPrice(offer.discount)}
      </div>
    </div>
  );
}

// ── Main step ─────────────────────────────────────────────────────────────
export default function StepPayment() {
  const {
    paymentMethod, setPaymentMethod,
    cardDetails, setCardDetails,
    upiId, setUpiId,
    appliedOffer, applyOffer,
    setStep,
  } = useCheckout();
  const { totalPrice } = useCart();

  const [offerInput, setOfferInput] = useState("");
  const [offerError, setOfferError] = useState("");
  const [cardError, setCardError] = useState("");

  // ── Card field handlers ──
  const handleCardChange = useCallback(
    (field: keyof typeof cardDetails, raw: string) => {
      let value = raw;
      if (field === "number") value = formatCardNumber(raw);
      if (field === "expiry") value = formatExpiry(raw);
      if (field === "cvv") value = raw.replace(/\D/g, "").slice(0, 4);
      setCardDetails({ ...cardDetails, [field]: value });
    },
    [cardDetails, setCardDetails]
  );

  // ── Offer coupon apply ──
  const handleApplyCoupon = useCallback(() => {
    const code = offerInput.trim().toUpperCase();
    const found = OFFERS.find((o) => o.code === code);
    if (!found) { setOfferError("Invalid coupon code"); return; }
    if (totalPrice < found.minOrder) {
      setOfferError(`Min order ${formatPrice(found.minOrder)} required`);
      return;
    }
    applyOffer(found);
    setOfferError("");
    setOfferInput("");
  }, [offerInput, totalPrice, applyOffer]);

  // ── Validation before proceeding ──
  function handleContinue() {
    if (paymentMethod === "card") {
      const num = cardDetails.number.replace(/\s/g, "");
      if (num.length < 16) { setCardError("Enter a valid 16-digit card number"); return; }
      if (!cardDetails.name.trim()) { setCardError("Enter the cardholder name"); return; }
      if (cardDetails.expiry.length < 5) { setCardError("Enter a valid expiry date"); return; }
      if (cardDetails.cvv.length < 3) { setCardError("Enter a valid CVV"); return; }
    }
    if (paymentMethod === "upi") {
      if (!/^[\w.\-]{2,256}@[a-zA-Z]{2,64}$/.test(upiId.trim())) {
        setCardError("Enter a valid UPI ID (e.g. name@upi)");
        return;
      }
    }
    setCardError("");
    setStep(3);
  }

  const brand = detectBrand(cardDetails.number);

  return (
    <section aria-labelledby="payment-heading" className="space-y-5">
      {/* ── Payment method ── */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-6">
        <h1 id="payment-heading" className="text-lg font-extrabold text-zinc-900 mb-5 flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center" aria-hidden="true">2</span>
          Payment method
        </h1>

        <div role="radiogroup" aria-label="Payment method" className="space-y-3">
          <PaymentTab
            id="card" active={paymentMethod === "card"} onClick={() => { setPaymentMethod("card"); setCardError(""); }}
            label="Credit / Debit Card"
            sublabel="Visa, Mastercard, RuPay, Amex"
            icon={
              <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            }
          />
          <PaymentTab
            id="upi" active={paymentMethod === "upi"} onClick={() => { setPaymentMethod("upi"); setCardError(""); }}
            label="UPI"
            sublabel="GPay, PhonePe, Paytm, BHIM"
            icon={
              <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            }
          />
          <PaymentTab
            id="cod" active={paymentMethod === "cod"} onClick={() => { setPaymentMethod("cod"); setCardError(""); }}
            label="Cash on Delivery"
            sublabel="Pay when your order arrives"
            icon={
              <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            }
          />
        </div>

        {/* ── Card form ── */}
        {paymentMethod === "card" && (
          <div className="mt-5 space-y-4 animate-fade-up">
            <div>
              <label htmlFor="cardNumber" className="block text-sm font-medium text-zinc-700 mb-1.5">
                Card number
              </label>
              <div className="relative">
                <input
                  id="cardNumber"
                  type="text"
                  inputMode="numeric"
                  value={cardDetails.number}
                  onChange={(e) => handleCardChange("number", e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  autoComplete="cc-number"
                  className={INPUT_CLS}
                />
                {brand && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded">
                    {brand}
                  </span>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="cardName" className="block text-sm font-medium text-zinc-700 mb-1.5">
                Cardholder name
              </label>
              <input
                id="cardName"
                type="text"
                value={cardDetails.name}
                onChange={(e) => handleCardChange("name", e.target.value)}
                placeholder="Name as on card"
                autoComplete="cc-name"
                className={INPUT_CLS}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="cardExpiry" className="block text-sm font-medium text-zinc-700 mb-1.5">
                  Expiry date
                </label>
                <input
                  id="cardExpiry"
                  type="text"
                  inputMode="numeric"
                  value={cardDetails.expiry}
                  onChange={(e) => handleCardChange("expiry", e.target.value)}
                  placeholder="MM/YY"
                  autoComplete="cc-exp"
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label htmlFor="cardCvv" className="block text-sm font-medium text-zinc-700 mb-1.5">
                  CVV
                </label>
                <input
                  id="cardCvv"
                  type="password"
                  inputMode="numeric"
                  value={cardDetails.cvv}
                  onChange={(e) => handleCardChange("cvv", e.target.value)}
                  placeholder="•••"
                  autoComplete="cc-csc"
                  maxLength={4}
                  className={INPUT_CLS}
                />
              </div>
            </div>

            {/* Accepted cards */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs text-zinc-400">Accepted:</span>
              {["Visa", "MC", "RuPay", "Amex"].map((c) => (
                <span key={c} className="text-xs font-semibold bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded border border-zinc-200">
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── UPI form ── */}
        {paymentMethod === "upi" && (
          <div className="mt-5 space-y-4 animate-fade-up">
            <div>
              <label htmlFor="upiId" className="block text-sm font-medium text-zinc-700 mb-1.5">
                UPI ID
              </label>
              <input
                id="upiId"
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@upi"
                autoComplete="off"
                className={INPUT_CLS}
              />
            </div>
            {/* UPI app shortcuts */}
            <div>
              <p className="text-xs text-zinc-500 mb-2">Or pay with</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "GPay", emoji: "🟢" },
                  { label: "PhonePe", emoji: "🟣" },
                  { label: "Paytm", emoji: "🔵" },
                  { label: "BHIM", emoji: "🟠" },
                ].map(({ label, emoji }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setUpiId(`user@${label.toLowerCase()}`)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-violet-50 hover:border-violet-300 text-sm font-medium text-zinc-700 transition-all"
                  >
                    <span aria-hidden="true">{emoji}</span>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── COD info ── */}
        {paymentMethod === "cod" && (
          <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-4 animate-fade-up">
            <div className="flex items-start gap-3">
              <span className="text-xl" aria-hidden="true">ℹ️</span>
              <div>
                <p className="text-sm font-semibold text-amber-800">Cash on Delivery</p>
                <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                  Keep exact change ready. A ₹40 handling fee applies for COD orders. Our delivery partner will collect payment at your door.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Validation error */}
        {cardError && (
          <p role="alert" className="mt-3 text-sm text-red-500 flex items-center gap-1.5">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {cardError}
          </p>
        )}
      </div>

      {/* ── Offers & coupons ── */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-6">
        <h2 className="text-base font-extrabold text-zinc-900 mb-4 flex items-center gap-2">
          <span className="text-lg" aria-hidden="true">🏷️</span>
          Offers & coupons
        </h2>

        {/* Manual coupon input */}
        <div className="flex gap-2 mb-5">
          <input
            type="text"
            value={offerInput}
            onChange={(e) => { setOfferInput(e.target.value.toUpperCase()); setOfferError(""); }}
            placeholder="Enter coupon code"
            aria-label="Coupon code"
            className="flex-1 h-10 px-4 text-sm border border-zinc-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition font-mono uppercase"
          />
          <button
            type="button"
            onClick={handleApplyCoupon}
            className="h-10 px-5 bg-violet-600 text-white text-sm font-semibold rounded-xl hover:bg-violet-700 active:scale-95 transition-all shrink-0"
          >
            Apply
          </button>
        </div>
        {offerError && (
          <p role="alert" className="text-xs text-red-500 -mt-3 mb-4">{offerError}</p>
        )}

        {/* Available offers */}
        <div className="space-y-3">
          {OFFERS.map((offer) => (
            <OfferCard
              key={offer.code}
              offer={offer}
              applied={appliedOffer?.code === offer.code}
              totalPrice={totalPrice}
              onToggle={() => applyOffer(appliedOffer?.code === offer.code ? null : offer)}
            />
          ))}
        </div>
      </div>

      {/* ── Navigation ── */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="h-12 px-6 border border-zinc-300 text-zinc-700 font-semibold rounded-xl hover:bg-zinc-100 active:scale-[0.98] transition-all text-sm flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
          </svg>
          Back
        </button>
        <button
          type="button"
          onClick={handleContinue}
          className="flex-1 sm:flex-none sm:min-w-[200px] h-12 bg-violet-600 text-white font-semibold rounded-xl hover:bg-violet-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 px-8"
        >
          Review order
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
