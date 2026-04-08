import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Cartify's mission, values, and enterprise commitments.",
};

const VALUES = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    color: "bg-violet-50 text-violet-600",
    title: "Quality first",
    body: "Every product is vetted through a rigorous review process. We only list items that meet our quality bar.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    color: "bg-emerald-50 text-emerald-600",
    title: "Sustainability",
    body: "We prioritise brands with ethical sourcing, fair labour practices, and eco-friendly packaging.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: "bg-rose-50 text-rose-600",
    title: "Customer focus",
    body: "30-day returns, 24/7 support, and no-hassle refunds. Your satisfaction is our only metric.",
  },
];

const SLA_METRICS = [
  { value: "99.9%", label: "Platform uptime SLA" },
  { value: "<2h",   label: "Support response time" },
  { value: "256-bit", label: "SSL encryption" },
  { value: "GDPR",  label: "Compliant" },
];

const TRUST_BADGES = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    color: "bg-violet-50 text-violet-600 border-violet-100",
    title: "PCI DSS Compliant",
    body: "All payment data is handled to PCI DSS Level 1 standards — the highest certification available.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    title: "GDPR & Data Privacy",
    body: "Your data is never sold. We comply fully with GDPR, CCPA, and applicable Indian data protection laws.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    color: "bg-blue-50 text-blue-600 border-blue-100",
    title: "99.9% Uptime SLA",
    body: "Our infrastructure runs on redundant cloud architecture with automated failover and real-time monitoring.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    color: "bg-amber-50 text-amber-600 border-amber-100",
    title: "ISO 27001 Aligned",
    body: "Our information security management practices are aligned with ISO 27001 international standards.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50">

      {/* ── Hero ── */}
      <section
        className="bg-gradient-to-br from-violet-950 via-violet-900 to-indigo-900 relative overflow-hidden"
        aria-labelledby="about-hero-heading"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-violet-300 text-xs font-bold uppercase tracking-widest mb-4">Our story</p>
          <h1 id="about-hero-heading" className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
            Built for people who care
            <br />about what they buy
          </h1>
          <p className="text-violet-200 text-lg max-w-2xl mx-auto leading-relaxed">
            Cartify was founded in 2020 with a simple idea: make it easy to find high-quality products without the noise.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* ── Mission ── */}
        <section aria-labelledby="mission-heading">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-violet-600 text-xs font-bold uppercase tracking-widest mb-3">Mission</p>
              <h2 id="mission-heading" className="text-2xl font-extrabold text-zinc-900 mb-4">
                Quality over quantity, always
              </h2>
              <p className="text-zinc-600 leading-relaxed text-[15px]">
                We hand-pick every item in our catalogue, working directly with manufacturers and independent brands who share our commitment to quality and sustainability. Every listing goes through our quality review process before it reaches you.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "48+", label: "Products" },
                { value: "50K+", label: "Customers" },
                { value: "4.8★", label: "Avg. rating" },
                { value: "2020", label: "Founded" },
              ].map(({ value, label }) => (
                <div key={label} className="bg-white rounded-2xl border border-zinc-200 p-5 text-center">
                  <p className="text-2xl font-extrabold text-violet-600">{value}</p>
                  <p className="text-xs text-zinc-500 mt-1 font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section aria-labelledby="values-heading">
          <p className="text-violet-600 text-xs font-bold uppercase tracking-widest mb-3">Values</p>
          <h2 id="values-heading" className="text-2xl font-extrabold text-zinc-900 mb-8">
            What we stand for
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {VALUES.map(({ icon, color, title, body }) => (
              <div key={title} className="bg-white rounded-2xl border border-zinc-200 p-6 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-4`}>
                  {icon}
                </div>
                <h3 className="font-semibold text-zinc-900 mb-2">{title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── SLA metrics strip ── */}
        <section aria-labelledby="sla-heading">
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-100">
              <p className="text-violet-600 text-xs font-bold uppercase tracking-widest">Service levels</p>
              <h2 id="sla-heading" className="text-lg font-extrabold text-zinc-900 mt-0.5">
                Enterprise-grade reliability
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-zinc-100">
              {SLA_METRICS.map(({ value, label }) => (
                <div key={label} className="px-6 py-5 text-center">
                  <p className="text-2xl font-extrabold text-violet-600 tabular-nums">{value}</p>
                  <p className="text-xs text-zinc-500 mt-1 font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Trust & compliance ── */}
        <section aria-labelledby="trust-heading">
          <p className="text-violet-600 text-xs font-bold uppercase tracking-widest mb-3">Trust & compliance</p>
          <h2 id="trust-heading" className="text-2xl font-extrabold text-zinc-900 mb-8">
            Security you can rely on
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TRUST_BADGES.map(({ icon, color, title, body }) => (
              <div
                key={title}
                className={`bg-white rounded-2xl border p-6 flex items-start gap-4 hover:shadow-md transition-shadow ${color.split(" ").find(c => c.startsWith("border-")) ?? "border-zinc-200"}`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${color.split(" ").filter(c => !c.startsWith("border-")).join(" ")}`}>
                  {icon}
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 mb-1.5">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="relative overflow-hidden bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-10 text-center">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          </div>
          <div className="relative">
            <h2 className="text-2xl font-extrabold text-white mb-3">Ready to shop?</h2>
            <p className="text-violet-200 mb-6 text-sm max-w-sm mx-auto">
              Browse our full catalogue and find something you&apos;ll love.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-white text-violet-700 font-semibold px-8 py-3 rounded-xl hover:bg-violet-50 active:scale-95 transition-all shadow-lg shadow-black/20"
            >
              Browse products
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
