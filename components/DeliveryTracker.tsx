"use client";

import { useEffect, useRef, useState } from "react";

// ── Phase timing (ms) ─────────────────────────────────────────────────────
const DRIVE_DURATION   = 4000;  // truck drives across
const HANDOFF_DURATION = 2200;  // handoff scene plays
const RESET_PAUSE      = 400;   // brief pause before loop restarts
const TOTAL            = DRIVE_DURATION + HANDOFF_DURATION + RESET_PAUSE;

export default function DeliveryTracker() {
  const [phase, setPhase] = useState<"driving" | "handoff" | "reset">("driving");
  const [truckPct, setTruckPct] = useState(0);   // 0–82 (% left, leaves room for truck width)
  const [handoffStep, setHandoffStep] = useState(0); // 0=approach 1=exchange 2=walk-away
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Only animate when in viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    let loopStart = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - loopStart) % TOTAL;

      if (elapsed < DRIVE_DURATION) {
        // ── Driving phase ──
        const t = elapsed / DRIVE_DURATION;
        // ease-in-out cubic
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setTruckPct(eased * 82);
        setPhase("driving");
        setHandoffStep(0);
      } else if (elapsed < DRIVE_DURATION + HANDOFF_DURATION) {
        // ── Handoff phase ──
        setPhase("handoff");
        setTruckPct(82);
        const ho = elapsed - DRIVE_DURATION;
        if (ho < 600)        setHandoffStep(0); // delivery person walks to door
        else if (ho < 1400)  setHandoffStep(1); // exchange box
        else                 setHandoffStep(2); // receiver walks away happy
      } else {
        // ── Reset ──
        setPhase("reset");
        setTruckPct(0);
        setHandoffStep(0);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [visible]);

  const isMoving = phase === "driving";

  return (
    <section
      ref={containerRef}
      className="bg-white border-y border-zinc-200 py-14 overflow-hidden"
      aria-labelledby="delivery-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-violet-600 text-xs font-bold uppercase tracking-widest mb-2">Fast & reliable</p>
          <h2 id="delivery-heading" className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
            From cart to your door
          </h2>
          <p className="text-zinc-500 text-sm mt-2 max-w-md mx-auto">
            Every Cartify order is dispatched same day and tracked end-to-end.
          </p>
        </div>

        {/* ── Scene ── */}
        <div className="relative rounded-3xl overflow-hidden border border-zinc-200 shadow-sm select-none" aria-hidden="true">

          {/* Sky */}
          <div className="h-44 bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-100 relative">

            {/* Sun */}
            <div className="absolute top-5 right-14 w-11 h-11 rounded-full bg-amber-300 shadow-lg shadow-amber-200/60" />

            {/* Clouds — slow drift */}
            <div className="absolute top-4 left-[10%] flex gap-0 opacity-90" style={{ animation: "cloudDrift 18s linear infinite" }}>
              <div className="w-10 h-5 rounded-full bg-white" />
              <div className="w-14 h-6 rounded-full bg-white -ml-4 -mt-1" />
              <div className="w-8 h-4 rounded-full bg-white -ml-3" />
            </div>
            <div className="absolute top-6 left-[50%] flex gap-0 opacity-70" style={{ animation: "cloudDrift 24s linear infinite 6s" }}>
              <div className="w-7 h-4 rounded-full bg-white" />
              <div className="w-11 h-5 rounded-full bg-white -ml-3 -mt-0.5" />
              <div className="w-6 h-3 rounded-full bg-white -ml-2" />
            </div>

            {/* Trees */}
            {[6, 18, 36, 55, 72].map((l) => (
              <div key={l} className="absolute bottom-10" style={{ left: `${l}%` }}>
                <div className="w-0 h-0 border-l-[9px] border-r-[9px] border-b-[15px] border-transparent border-b-emerald-700 mx-auto" />
                <div className="w-0 h-0 border-l-[7px] border-r-[7px] border-b-[12px] border-transparent border-b-emerald-500 mx-auto -mt-2" />
                <div className="w-2.5 h-3 bg-amber-900 mx-auto rounded-sm" />
              </div>
            ))}

            {/* House at the end */}
            <div className="absolute bottom-10 right-6 flex flex-col items-center">
              {/* Roof */}
              <div className="w-0 h-0 border-l-[22px] border-r-[22px] border-b-[18px] border-transparent border-b-red-500" />
              {/* Walls */}
              <div className="w-10 h-8 bg-amber-100 border border-amber-300 relative flex items-end justify-center pb-0.5">
                {/* Door */}
                <div className="w-3 h-4 bg-amber-700 rounded-t-sm" />
                {/* Window */}
                <div className="absolute top-1 left-1 w-2.5 h-2.5 bg-sky-200 border border-amber-300" />
              </div>
            </div>

            {/* ── Handoff people (appear at end) ── */}
            {phase === "handoff" && (
              <div className="absolute bottom-10 right-20 flex items-end gap-1">

                {/* Delivery person */}
                <div
                  className="flex flex-col items-center transition-all duration-500"
                  style={{
                    transform: handoffStep === 0
                      ? "translateX(12px)"
                      : handoffStep === 2
                      ? "translateX(20px) scaleX(-1)"
                      : "translateX(0px)",
                    opacity: handoffStep === 2 ? 0.4 : 1,
                  }}
                >
                  {/* Head */}
                  <div className="w-5 h-5 rounded-full bg-amber-300 border-2 border-amber-400" />
                  {/* Body + arm holding box */}
                  <div className="w-5 h-7 bg-violet-600 rounded-sm mt-0.5 relative flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold">SC</span>
                    {/* Arm with box */}
                    {handoffStep <= 1 && (
                      <div
                        className="absolute -right-5 top-0 transition-all duration-400"
                        style={{ transform: handoffStep === 1 ? "translateX(-2px)" : "translateX(0)" }}
                      >
                        <div className="w-4 h-4 bg-amber-500 border border-amber-600 rounded-sm flex items-center justify-center">
                          <span className="text-[6px]">📦</span>
                        </div>
                      </div>
                    )}
                  </div>
                  {/* Legs */}
                  <div className="flex gap-0.5 mt-0.5">
                    <div className="w-2 h-3 bg-zinc-700 rounded-b-sm" />
                    <div className="w-2 h-3 bg-zinc-700 rounded-b-sm" />
                  </div>
                </div>

                {/* Receiver person */}
                <div
                  className="flex flex-col items-center transition-all duration-500"
                  style={{
                    transform: handoffStep === 2 ? "translateX(10px)" : "translateX(0)",
                  }}
                >
                  {/* Head */}
                  <div className="w-5 h-5 rounded-full bg-rose-300 border-2 border-rose-400" />
                  {/* Body */}
                  <div className="w-5 h-7 bg-teal-500 rounded-sm mt-0.5 relative flex items-center justify-center">
                    {/* Arm receiving box */}
                    {handoffStep >= 1 && (
                      <div
                        className="absolute -left-5 top-0 transition-all duration-400"
                        style={{ transform: handoffStep === 2 ? "translateX(2px)" : "translateX(0)" }}
                      >
                        <div className="w-4 h-4 bg-amber-500 border border-amber-600 rounded-sm flex items-center justify-center">
                          <span className="text-[6px]">📦</span>
                        </div>
                      </div>
                    )}
                    {/* Happy emoji when received */}
                    {handoffStep === 2 && (
                      <span className="absolute -top-4 text-sm animate-bounce">🎉</span>
                    )}
                  </div>
                  {/* Legs */}
                  <div className="flex gap-0.5 mt-0.5">
                    <div className="w-2 h-3 bg-zinc-700 rounded-b-sm" />
                    <div className="w-2 h-3 bg-zinc-700 rounded-b-sm" />
                  </div>
                </div>

              </div>
            )}

            {/* ── Road ── */}
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-zinc-700 rounded-b-3xl overflow-hidden">
              {/* Dashed centre line — scrolls when truck moves */}
              <div
                className="absolute top-1/2 -translate-y-1/2 flex gap-4"
                style={{
                  transform: `translateX(-${isMoving ? truckPct * 3 : 0}px) translateY(-50%)`,
                  transition: "none",
                  width: "300%",
                }}
              >
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className="h-1 w-8 bg-amber-400/50 rounded-full shrink-0" />
                ))}
              </div>
            </div>

            {/* ── Truck ── */}
            <div
              className="absolute bottom-[38px]"
              style={{
                left: `${truckPct}%`,
                transition: phase === "reset" ? "none" : "none",
              }}
            >
              {/* Truck body */}
              <div className="flex items-end">
                {/* Cargo */}
                <div className="w-16 h-10 bg-violet-600 rounded-tl-lg rounded-tr-sm relative flex items-center justify-center shadow-md">
                  <span className="text-white text-[9px] font-extrabold tracking-tight">Cartify</span>
                  {/* Cart badge */}
                  <div className="absolute -top-2.5 -right-1.5 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center shadow border-2 border-white text-[9px]">
                    🛒
                  </div>
                </div>
                {/* Cab */}
                <div className="w-9 h-8 bg-violet-700 rounded-tr-2xl rounded-br-sm relative overflow-hidden shadow-md">
                  {/* Windshield */}
                  <div className="absolute top-1.5 right-1 w-5 h-3.5 bg-sky-200/80 rounded-sm" />
                  {/* Exhaust puff */}
                  {isMoving && (
                    <div className="absolute -right-2 top-1 space-y-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-400/60" style={{ animation: "puff 0.6s ease-out infinite" }} />
                      <div className="w-1 h-1 rounded-full bg-zinc-300/40" style={{ animation: "puff 0.6s ease-out infinite 0.2s" }} />
                    </div>
                  )}
                </div>
              </div>
              {/* Wheels */}
              <div className="flex gap-7 mt-0.5 ml-1.5">
                {[0, 1].map((w) => (
                  <div
                    key={w}
                    className="w-5 h-5 rounded-full border-[3px] border-zinc-800 bg-zinc-900 flex items-center justify-center"
                    style={{ animation: isMoving ? "spin 0.35s linear infinite" : "none" }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                  </div>
                ))}
              </div>
            </div>

          </div>{/* end sky */}
        </div>{/* end scene */}

        {/* Status label */}
        <p className="text-center text-sm mt-5 h-6">
          {phase === "driving" && (
            <span className="inline-flex items-center gap-2 text-zinc-500">
              <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse inline-block" />
              Your order is on its way…
            </span>
          )}
          {phase === "handoff" && handoffStep < 2 && (
            <span className="inline-flex items-center gap-2 text-violet-600 font-semibold">
              <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse inline-block" />
              Arriving at your door…
            </span>
          )}
          {phase === "handoff" && handoffStep === 2 && (
            <span className="inline-flex items-center gap-2 text-emerald-600 font-semibold">
              <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Delivered! Enjoy your order 🎉
            </span>
          )}
        </p>

      </div>

      {/* Keyframes injected inline — no extra CSS file needed */}
      <style>{`
        @keyframes cloudDrift {
          from { transform: translateX(-120px); }
          to   { transform: translateX(110vw); }
        }
        @keyframes puff {
          0%   { opacity: 0.8; transform: scale(1) translateY(0); }
          100% { opacity: 0;   transform: scale(2) translateY(-6px); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
