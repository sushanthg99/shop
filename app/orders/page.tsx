"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useOrders } from "@/context/OrdersContext";
import { useAuth } from "@/context/AuthContext";
import { formatPrice } from "@/utils/format";
import { Order, OrderStatus } from "@/types/order";

// ── Status badge ──────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; dot: string }> = {
  confirmed: { label: "Confirmed",  color: "bg-blue-50 text-blue-700 border-blue-200",    dot: "bg-blue-500" },
  packed:    { label: "Packed",     color: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500" },
  shipped:   { label: "Shipped",    color: "bg-violet-50 text-violet-700 border-violet-200", dot: "bg-violet-500" },
  delivered: { label: "Delivered",  color: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  cancelled: { label: "Cancelled",  color: "bg-red-50 text-red-700 border-red-200",       dot: "bg-red-500" },
};

function StatusBadge({ status }: { status: OrderStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {cfg.label}
    </span>
  );
}

// ── Timeline ──────────────────────────────────────────────────────────────
const TIMELINE_STEPS: OrderStatus[] = ["confirmed", "packed", "shipped", "delivered"];

function OrderTimeline({ status }: { status: OrderStatus }) {
  const currentIdx = TIMELINE_STEPS.indexOf(status);
  if (status === "cancelled") return null;
  return (
    <div className="flex items-center gap-0 mt-4" aria-label="Order progress">
      {TIMELINE_STEPS.map((s, i) => {
        const done = i <= currentIdx;
        const active = i === currentIdx;
        return (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all ${
                done ? "bg-violet-600 border-violet-600" : "bg-white border-zinc-300"
              } ${active ? "ring-4 ring-violet-100" : ""}`}>
                {done ? (
                  <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <div className="w-2 h-2 rounded-full bg-zinc-300" aria-hidden="true" />
                )}
              </div>
              <span className={`text-[10px] font-medium capitalize whitespace-nowrap ${done ? "text-violet-600" : "text-zinc-400"}`}>
                {STATUS_CONFIG[s].label}
              </span>
            </div>
            {i < TIMELINE_STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mx-1 mb-4 rounded-full transition-all ${i < currentIdx ? "bg-violet-600" : "bg-zinc-200"}`} aria-hidden="true" />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Order card ────────────────────────────────────────────────────────────
function OrderCard({ order }: { order: Order }) {
  const placedDate = new Date(order.placedAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
  const deliveryDate = new Date(order.estimatedDelivery).toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short",
  });
  const totalItems = order.items.reduce((s, i) => s + i.quantity, 0);

  return (
    <article className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 px-5 py-4 border-b border-zinc-100">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <p className="text-[10px] text-zinc-400 uppercase tracking-wide font-semibold mb-0.5">Order ID</p>
            <p className="text-sm font-bold font-mono text-zinc-900">{order.id}</p>
          </div>
          <div className="hidden sm:block w-px h-8 bg-zinc-200" aria-hidden="true" />
          <div>
            <p className="text-[10px] text-zinc-400 uppercase tracking-wide font-semibold mb-0.5">Placed on</p>
            <p className="text-sm font-semibold text-zinc-700">{placedDate}</p>
          </div>
          <div className="hidden sm:block w-px h-8 bg-zinc-200" aria-hidden="true" />
          <div>
            <p className="text-[10px] text-zinc-400 uppercase tracking-wide font-semibold mb-0.5">
              {order.status === "delivered" ? "Delivered on" : "Est. delivery"}
            </p>
            <p className="text-sm font-semibold text-zinc-700">{deliveryDate}</p>
          </div>
          <div className="hidden sm:block w-px h-8 bg-zinc-200" aria-hidden="true" />
          <div>
            <p className="text-[10px] text-zinc-400 uppercase tracking-wide font-semibold mb-0.5">Payment</p>
            <p className="text-sm font-semibold text-zinc-700 capitalize">
              {order.paymentMethod === "cod" ? "Cash on Delivery" : order.paymentMethod.toUpperCase()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={order.status} />
          <Link
            href={`/orders/${order.id}`}
            className="text-xs font-semibold text-violet-600 hover:text-violet-700 transition-colors"
          >
            View details →
          </Link>
        </div>
      </div>

      {/* Items preview */}
      <div className="px-5 py-4">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Show up to 4 product thumbnails */}
          {order.items.slice(0, 4).map(({ product, quantity }) => (
            <div key={product.id} className="relative">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200">
                <Image src={product.image} alt={product.name} width={56} height={56} className="object-cover w-full h-full" />
              </div>
              {quantity > 1 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-violet-600 text-white text-[9px] font-bold flex items-center justify-center">
                  {quantity}
                </span>
              )}
            </div>
          ))}
          {order.items.length > 4 && (
            <div className="w-14 h-14 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center">
              <span className="text-xs font-bold text-zinc-500">+{order.items.length - 4}</span>
            </div>
          )}
          <div className="ml-auto text-right">
            <p className="text-xs text-zinc-400">{totalItems} item{totalItems !== 1 ? "s" : ""}</p>
            <p className="text-base font-extrabold text-zinc-900">{formatPrice(order.total)}</p>
          </div>
        </div>

        {/* Timeline */}
        <OrderTimeline status={order.status} />
      </div>
    </article>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
export default function OrdersPage() {
  const { orders } = useOrders();
  const { isAuthenticated, user } = useAuth();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => { setHydrated(true); }, []);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <svg className="w-8 h-8 animate-spin text-violet-600" fill="none" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </div>
    );
  }

  if (!isAuthenticated) {    return (
      <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center px-4 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-violet-50 flex items-center justify-center text-4xl mb-5 border border-violet-100" aria-hidden="true">
          🔒
        </div>
        <h1 className="text-2xl font-extrabold text-zinc-900 mb-2">Sign in to view orders</h1>
        <p className="text-zinc-500 text-sm mb-8 max-w-xs">
          You need to be signed in to see your order history.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 bg-violet-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-violet-700 active:scale-95 transition-all"
        >
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Page header */}
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white font-bold text-base flex items-center justify-center shrink-0" aria-hidden="true">
              {user?.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-zinc-900">My orders</h1>
              <p className="text-sm text-zinc-500 mt-0.5">
                {orders.length === 0
                  ? "No orders yet"
                  : `${orders.length} order${orders.length !== 1 ? "s" : ""} placed`}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {orders.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-5xl mb-6 shadow-sm" aria-hidden="true">
              📦
            </div>
            <h2 className="text-xl font-extrabold text-zinc-900 mb-2">No orders yet</h2>
            <p className="text-zinc-500 text-sm mb-8 max-w-xs leading-relaxed">
              Looks like you haven&apos;t placed any orders. Start shopping to see them here.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-violet-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-violet-700 active:scale-95 transition-all"
            >
              Start shopping
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
