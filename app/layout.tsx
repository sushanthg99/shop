import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { OrdersProvider } from "@/context/OrdersContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Cartify — Modern Product Showcase",
    template: "%s | Cartify",
  },
  description:
    "Discover curated, high-quality products across electronics, fashion, accessories, and lifestyle. Shop with confidence at Cartify.",
  keywords: ["shop", "ecommerce", "products", "electronics", "fashion", "accessories"],
  metadataBase: new URL("https://Cartify.example.com"),
  openGraph: {
    type: "website",
    siteName: "Cartify",
    title: "Cartify — Modern Product Showcase",
    description: "Discover curated, high-quality products across electronics, fashion, accessories, and lifestyle.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Cartify" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cartify — Modern Product Showcase",
    description: "Discover curated, high-quality products across electronics, fashion, accessories, and lifestyle.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen flex flex-col antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AuthProvider>
          <OrdersProvider>
            <CartProvider>
              <Navbar />
              <main id="main-content" className="flex-1" tabIndex={-1}>
                {children}
              </main>
              <Footer />
            </CartProvider>
          </OrdersProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
