"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useOrders } from "@/context/OrdersContext";
import { formatPrice } from "@/utils/format";
import { OrderStatus } from "@/types/order";

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; dot: string }> = {
  confirmed: { label: "Confirmed",  color: "bg-blue-50 text-blue-700 border-blue-200",       dot: "bg-blue-500" },
  packed:    { label: "Packed",     color: "bg-amber-50 text-amber-700 border-amber-200",     dot: "bg-amber-500" },
  shipped:   { label: "Shipped",    color: "bg-violet-50 text-violet-700 border-violet-200",  dot: "bg-violet-500" },
  delivered: { label: "Delivered",  color: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  cancelled: { label: "Cancelled",  color: "bg-red-50 text-red-700 border-red-200",           dot: "bg-red-500" },
};

const TIMELINE_STEPS: OrderStatus[] = ["confirmed", "packed", "shipped", "delivered"];

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { orders } = useOrders();

  // Orders hydrate from localStorage after mount — show skeleton while loading
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);

  const order = orders.find((o) => o.id === id);

  // Not yet hydrated — show skeleton to avoid flash of notFound
  if (!hydrated) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="w-8 h-8 animate-spin text-violet-600" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-sm text-zinc-500">Loading order…</p>
        </div>
      </div>
    );
  }

  if (!order) notFound();

  const currentIdx = TIMELINE_STEPS.indexOf(order.status);
  const cfg = STATUS_CONFIG[order.status];

  const placedDate = new Date(order.placedAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
  const deliveryDate = new Date(order.estimatedDelivery).toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long",
  });

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex items-center gap-1.5 text-sm">
              <li><Link href="/orders" className="text-zinc-400 hover:text-violet-600 transition-colors">My orders</Link></li>
              <li className="text-zinc-300" aria-hidden="true">/</li>
              <li className="text-zinc-700 font-medium font-mono">{order.id}</li>
            </ol>
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold text-zinc-900">Order {order.id}</h1>
              <p className="text-sm text-zinc-500 mt-0.5">Placed on {placedDate}</p>
            </div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold border ${cfg.color}`}>
              <span className={`w-2 h-2 rounded-full ${cfg.dot}`} aria-hidden="true" />
              {cfg.label}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">

        {/* ── Delivery timeline ── */}
        {order.status !== "cancelled" && (
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <h2 className="text-sm font-extrabold text-zinc-900 uppercase tracking-wide mb-6">
              Delivery progress
            </h2>
            <div className="flex items-start gap-0">
              {TIMELINE_STEPS.map((s, i) => {
                const done = i <= currentIdx;
                const active = i === currentIdx;
                return (
                  <div key={s} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center gap-2">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                        done ? "bg-violet-600 border-violet-600 shadow-lg shadow-violet-200" : "bg-white border-zinc-300"
                      } ${active ? "ring-4 ring-violet-100" : ""}`}>
                        {done ? (
                          <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <div className="w-2.5 h-2.5 rounded-full bg-zinc-300" aria-hidden="true" />
                        )}
                      </div>
                      <span className={`text-xs font-semibold capitalize text-center ${done ? "text-violet-700" : "text-zinc-400"}`}>
                        {STATUS_CONFIG[s].label}
                      </span>
                      {active && (
                        <span className="text-[10px] text-violet-500 font-medium -mt-1">
                          {s === "confirmed" ? "Just now" : "In progress"}
                        </span>
                      )}
                    </div>
                    {i < TIMELINE_STEPS.length - 1 && (
                      <div className={`flex-1 h-0.5 mx-2 mb-8 rounded-full transition-all ${i < currentIdx ? "bg-violet-600" : "bg-zinc-200"}`} aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-zinc-100 flex items-center gap-2 text-sm text-zinc-600">
              <svg className="w-4 h-4 text-violet-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {order.status === "delivered"
                ? "Your order has been delivered."
                : `Estimated delivery: ${deliveryDate}`}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* ── Items ── */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-200 p-5">
            <h2 className="text-sm font-extrabold text-zinc-900 uppercase tracking-wide mb-4">
              Items ordered ({order.items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
            <ul className="divide-y divide-zinc-100">
              {order.items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <Link href={`/products/${product.id}`} className="shrink-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200">
                      <Image src={product.image} alt={product.name} width={64} height={64} className="object-cover w-full h-full hover:scale-105 transition-transform duration-300" />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${product.id}`}>
                      <p className="text-sm font-semibold text-zinc-900 hover:text-violet-700 transition-colors line-clamp-1">{product.name}</p>
                    </Link>
                    <p className="text-xs text-zinc-400 mt-0.5">{product.category}</p>
                    <p className="text-xs text-zinc-500 mt-1">Qty: {quantity} × {formatPrice(product.price)}</p>
                  </div>
                  <p className="text-sm font-bold text-zinc-900 tabular-nums shrink-0">
                    {formatPrice(product.price * quantity)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Right column ── */}
          <div className="space-y-4">
            {/* Price breakdown */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-5">
              <h2 className="text-sm font-extrabold text-zinc-900 uppercase tracking-wide mb-4">Price details</h2>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPrice(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Shipping</span>
                  <span className={order.shipping === 0 ? "text-emerald-600 font-medium" : "tabular-nums"}>
                    {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}
                  </span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount {order.appliedOffer && `(${order.appliedOffer.code})`}</span>
                    <span className="tabular-nums">−{formatPrice(order.discount)}</span>
                  </div>
                )}
                <div className="border-t border-zinc-200 pt-3 flex justify-between font-extrabold text-zinc-900">
                  <span>Total paid</span>
                  <span className="tabular-nums">{formatPrice(order.total)}</span>
                </div>
              </div>
            </div>

            {/* Delivery address */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-5">
              <h2 className="text-sm font-extrabold text-zinc-900 uppercase tracking-wide mb-3">Delivery address</h2>
              <div className="text-sm text-zinc-600 space-y-0.5">
                <p className="font-semibold text-zinc-900">{order.address.fullName}</p>
                <p>{order.address.addressLine1}</p>
                {order.address.addressLine2 && <p>{order.address.addressLine2}</p>}
                <p>{order.address.city}, {order.address.state} — {order.address.pincode}</p>
                <p className="text-zinc-400">+91 {order.address.phone}</p>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-5">
              <h2 className="text-sm font-extrabold text-zinc-900 uppercase tracking-wide mb-3">Payment method</h2>
              <p className="text-sm font-semibold text-zinc-700 capitalize">
                {order.paymentMethod === "cod" ? "Cash on Delivery" : order.paymentMethod === "upi" ? "UPI" : "Credit / Debit Card"}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 border border-zinc-300 text-zinc-700 font-semibold px-6 py-2.5 rounded-xl hover:bg-zinc-100 active:scale-95 transition-all text-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
            </svg>
            All orders
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-violet-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-violet-700 active:scale-95 transition-all text-sm"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
