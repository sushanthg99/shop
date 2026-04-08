"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Order, OrdersContextType } from "@/types/order";

const STORAGE_KEY = "cartify_orders";

function generateOrderId(): string {
  return `CTF${Date.now().toString(36).toUpperCase()}`;
}

function loadFromStorage(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

function saveToStorage(orders: Order[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // storage quota exceeded — fail silently
  }
}

const OrdersContext = createContext<OrdersContextType | null>(null);

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  // Initialise from localStorage so orders survive page navigation
  const [orders, setOrders] = useState<Order[]>([]);

  // Hydrate from localStorage after mount (avoids SSR mismatch)
  useEffect(() => {
    setOrders(loadFromStorage());
  }, []);

  const placeOrder = useCallback(
    (data: Omit<Order, "id" | "placedAt" | "status" | "estimatedDelivery">): Order => {
      const order: Order = {
        ...data,
        id: generateOrderId(),
        placedAt: new Date().toISOString(),
        status: "confirmed",
        estimatedDelivery: new Date(
          Date.now() + 4 * 24 * 60 * 60 * 1000
        ).toISOString(),
      };
      setOrders((prev) => {
        const next = [order, ...prev];
        saveToStorage(next);
        return next;
      });
      return order;
    },
    []
  );

  const value = useMemo<OrdersContextType>(
    () => ({ orders, placeOrder }),
    [orders, placeOrder]
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders(): OrdersContextType {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within OrdersProvider");
  return ctx;
}
