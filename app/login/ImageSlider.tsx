"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";

const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85",
    label: "Wireless Headphones",
    sub: "Studio-quality sound, all day comfort",
    price: "₹24,999",
    badge: "⚡ Electronics",
    color: "from-violet-900/80",
  },
  {
    src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85",
    label: "Ultralight Running Shoes",
    sub: "Built for performance, made to last",
    price: "₹10,799",
    badge: "👟 Footwear",
    color: "from-orange-900/80",
  },
  {
    src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=85",
    label: "Minimalist Watch",
    sub: "Timeless design, Swiss precision",
    price: "₹15,799",
    badge: "⌚ Accessories",
    color: "from-slate-900/80",
  },
  {
    src: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900&q=85",
    label: "Mechanical Keyboard",
    sub: "Built for developers & creators",
    price: "₹12,499",
    badge: "⌨️ Electronics",
    color: "from-zinc-900/80",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=85",
    label: "Adjustable Dumbbells",
    sub: "Train harder, recover faster",
    price: "₹20,799",
    badge: "🏋️ Sports",
    color: "from-emerald-900/80",
  },
];

const DURATION = 4000; // ms per slide

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [captionKey, setCaptionKey] = useState(0); // forces caption re-mount for animation
  const [progressKey, setProgressKey] = useState(0);

  const advance = useCallback(() => {
    setCurrent((c) => {
      const next = (c + 1) % SLIDES.length;
      setPrev(c);
      setCaptionKey((k) => k + 1);
      setProgressKey((k) => k + 1);
      return next;
    });
  }, []);

  useEffect(() => {
    const id = setInterval(advance, DURATION);
    return () => clearInterval(id);
  }, [advance]);

  const goTo = (i: number) => {
    if (i === current) return;
    setPrev(current);
    setCurrent(i);
    setCaptionKey((k) => k + 1);
    setProgressKey((k) => k + 1);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-zinc-950">

      {/* ── Slides ── */}
      {SLIDES.map((slide, i) => {
        const isActive = i === current;
        const isLeaving = i === prev;
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isActive ? "opacity-100 z-10" : isLeaving ? "opacity-0 z-0" : "opacity-0 z-0"
            }`}
            aria-hidden={!isActive}
          >
            {/* Ken Burns zoom on the image */}
            <div className={`absolute inset-0 ${isActive ? "animate-ken-burns" : ""}`}>
              <Image
                src={slide.src}
                alt={slide.label}
                fill
                sizes="50vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>

            {/* Gradient overlay — unique per slide */}
            <div className={`absolute inset-0 bg-gradient-to-t ${slide.color} via-black/30 to-transparent`} />
            {/* Extra left-side vignette */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
          </div>
        );
      })}

      {/* ── Logo ── */}
      <div className="absolute top-8 left-8 z-20 flex items-center gap-2 animate-fade-down">
        <span className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white font-black text-base shadow-lg">
          C
        </span>
        <span className="text-white font-bold text-xl tracking-tight">Cartify</span>
      </div>

      {/* ── Floating product card (top-right) ── */}
      <div
        key={`card-${current}`}
        className="absolute top-20 right-8 z-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl animate-fade-left animate-float-bob"
        style={{ animationDelay: "0.3s" }}
      >
        <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-white/20">
          <Image
            src={SLIDES[current].src}
            alt=""
            width={40}
            height={40}
            className="object-cover w-full h-full"
          />
        </div>
        <div>
          <p className="text-white text-xs font-bold leading-tight line-clamp-1 max-w-[110px]">
            {SLIDES[current].label}
          </p>
          <p className="text-white/60 text-[10px] mt-0.5">{SLIDES[current].badge}</p>
        </div>
        <span className="text-amber-300 text-sm font-extrabold ml-1 shrink-0">
          {SLIDES[current].price}
        </span>
      </div>

      {/* ── Floating rating badge (mid-right) ── */}
      <div
        className="absolute top-1/2 right-8 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 text-center shadow-xl animate-float-bob-slow"
      >
        <p className="text-amber-300 text-xl font-extrabold">4.8★</p>
        <p className="text-white/60 text-[10px] mt-0.5 font-medium">Avg. rating</p>
      </div>

      {/* ── Caption (animated on each slide change) ── */}
      <div className="absolute bottom-24 left-8 right-8 z-20">
        <div key={captionKey}>
          {/* Badge */}
          <span
            className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/20 text-white/80 text-[10px] font-semibold px-2.5 py-1 rounded-full mb-3 animate-fade-up"
            style={{ animationDelay: "0ms" }}
          >
            {SLIDES[current].badge}
          </span>

          {/* Title */}
          <h2
            className="text-white text-3xl font-extrabold leading-tight mb-1.5 animate-fade-up"
            style={{ animationDelay: "60ms" }}
          >
            {SLIDES[current].label}
          </h2>

          {/* Subtitle */}
          <p
            className="text-white/65 text-sm animate-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            {SLIDES[current].sub}
          </p>

          {/* Price pill */}
          <div
            className="mt-3 inline-flex items-center gap-2 animate-fade-up"
            style={{ animationDelay: "180ms" }}
          >
            <span className="bg-white/20 backdrop-blur-sm border border-white/20 text-white font-bold text-sm px-3 py-1.5 rounded-full">
              From {SLIDES[current].price}
            </span>
          </div>
        </div>

        {/* ── Progress bar + dots ── */}
        <div className="mt-5 flex items-center gap-3">
          {/* Dots */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide indicators">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-6 h-1.5 bg-white"
                    : "w-1.5 h-1.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          {/* Thin progress bar */}
          <div className="flex-1 h-0.5 bg-white/20 rounded-full overflow-hidden">
            <div
              key={progressKey}
              className="h-full bg-white rounded-full progress-bar"
              style={{ "--progress-duration": `${DURATION}ms` } as React.CSSProperties}
            />
          </div>

          {/* Slide counter */}
          <span className="text-white/50 text-[10px] font-semibold tabular-nums shrink-0">
            {String(current + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex divide-x divide-white/10 bg-black/40 backdrop-blur-md">
        {[
          { value: "48+", label: "Products" },
          { value: "50K+", label: "Customers" },
          { value: "4.8★", label: "Rating" },
          { value: "Free", label: "Returns" },
        ].map(({ value, label }, i) => (
          <div
            key={label}
            className="flex-1 text-center py-3 animate-fade-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <p className="text-white text-sm font-bold">{value}</p>
            <p className="text-white/45 text-[10px] font-medium mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
