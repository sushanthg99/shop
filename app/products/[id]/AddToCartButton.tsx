"use client";

import { useState, useCallback } from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";

interface Props {
  product: Product;
}

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = useCallback(() => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }, [addToCart, product]);

  if (product.stock === 0) {
    return (
      <button
        disabled
        aria-disabled="true"
        className="w-full py-3.5 px-6 rounded-xl font-semibold text-base bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200"
      >
        Out of stock
      </button>
    );
  }

  return (
    <button
      onClick={handleAdd}
      aria-label={added ? "Added to cart" : `Add ${product.name} to cart`}
      aria-live="polite"
      className={`w-full py-3.5 px-6 rounded-xl font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2.5 ${
        added
          ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200"
          : "bg-violet-600 text-white hover:bg-violet-700 active:scale-[0.98] shadow-lg shadow-violet-200"
      }`}
    >
      {added ? (
        <>
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Added to cart
        </>
      ) : (
        <>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          Add to cart
        </>
      )}
    </button>
  );
}
