"use client";

import { useEffect } from "react";
import Link from "next/link";

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: Props) {
  useEffect(() => {
    // In production, send to error monitoring (e.g. Sentry)
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center text-4xl mx-auto mb-6 border border-red-100" aria-hidden="true">
          ⚠️
        </div>
        <h1 className="text-2xl font-extrabold text-zinc-900 mb-3">
          Something went wrong
        </h1>
        <p className="text-zinc-500 text-sm mb-2 leading-relaxed">
          An unexpected error occurred. Our team has been notified.
        </p>
        {error.digest && (
          <p className="text-xs text-zinc-400 font-mono mb-6">
            Error ID: {error.digest}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 bg-violet-600 text-white font-semibold px-7 py-3 rounded-xl hover:bg-violet-700 active:scale-95 transition-all"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 border border-zinc-300 text-zinc-700 font-semibold px-7 py-3 rounded-xl hover:bg-zinc-100 active:scale-95 transition-all"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
