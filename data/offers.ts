import { Offer } from "@/types/checkout";

export const OFFERS: Offer[] = [
  {
    code: "FIRST10",
    label: "10% off — First order",
    description: "10% off on your first order. Min order ₹999.",
    discount: 200,
    minOrder: 999,
  },
  {
    code: "SAVE500",
    label: "₹500 off — Orders above ₹2000",
    description: "Flat ₹500 off on orders above ₹2000.",
    discount: 500,
    minOrder: 2000,
  },
  {
    code: "UPIBONUS",
    label: "₹100 off — Pay via UPI",
    description: "Extra ₹100 off when you pay with UPI.",
    discount: 100,
    minOrder: 0,
  },
  {
    code: "FREESHIP",
    label: "Free shipping — Any order",
    description: "Free shipping on any order size.",
    discount: 99,
    minOrder: 0,
  },
];
