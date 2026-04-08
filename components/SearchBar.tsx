"use client";

import { memo, useCallback, useId } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  resultCount?: number;
}

function SearchBar({ value, onChange, placeholder = "Search products…", resultCount }: SearchBarProps) {
  const inputId = useId();

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value),
    [onChange]
  );
  const handleClear = useCallback(() => onChange(""), [onChange]);

  return (
    <div className="relative w-full max-w-lg">
      <label htmlFor={inputId} className="sr-only">
        Search products
      </label>

      {/* Search icon */}
      <svg
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>

      <input
        id={inputId}
        type="search"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        aria-label="Search products"
        aria-describedby={resultCount !== undefined ? `${inputId}-results` : undefined}
        className="w-full h-10 pl-10 pr-9 text-sm bg-white border border-zinc-300 rounded-xl text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-shadow hover:border-zinc-400"
      />

      {/* Live region for screen readers */}
      {resultCount !== undefined && (
        <span id={`${inputId}-results`} className="sr-only" aria-live="polite" aria-atomic="true">
          {resultCount} product{resultCount !== 1 ? "s" : ""} found
        </span>
      )}

      {/* Clear */}
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default memo(SearchBar);
