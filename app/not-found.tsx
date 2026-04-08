import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="relative inline-block mb-6">
          <p className="text-[120px] font-extrabold text-zinc-100 leading-none select-none" aria-hidden="true">
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl" aria-hidden="true">🔍</span>
          </div>
        </div>
        <h1 className="text-2xl font-extrabold text-zinc-900 mb-3">Page not found</h1>
        <p className="text-zinc-500 text-sm mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-violet-600 text-white font-semibold px-7 py-3 rounded-xl hover:bg-violet-700 active:scale-95 transition-all"
          >
            Go home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 border border-zinc-300 text-zinc-700 font-semibold px-7 py-3 rounded-xl hover:bg-zinc-100 active:scale-95 transition-all"
          >
            Browse products
          </Link>
        </div>
      </div>
    </div>
  );
}
