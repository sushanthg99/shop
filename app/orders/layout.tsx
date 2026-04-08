import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Orders",
  description: "Track and manage all your Cartify orders.",
};

export default function OrdersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
