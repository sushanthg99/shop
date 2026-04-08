import { CartItem } from "@/types";
import { DeliveryAddress, PaymentMethod, Offer } from "@/types/checkout";

export type OrderStatus = "confirmed" | "packed" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  placedAt: string; // ISO date string
  items: CartItem[];
  address: DeliveryAddress;
  paymentMethod: PaymentMethod;
  appliedOffer: Offer | null;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  estimatedDelivery: string; // ISO date string
}

export interface OrdersContextType {
  orders: Order[];
  placeOrder: (order: Omit<Order, "id" | "placedAt" | "status" | "estimatedDelivery">) => Order;
}
