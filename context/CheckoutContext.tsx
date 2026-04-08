"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  CardDetails,
  CheckoutContextType,
  CheckoutState,
  DeliveryAddress,
  Offer,
  PaymentMethod,
} from "@/types/checkout";

const EMPTY_ADDRESS: DeliveryAddress = {
  fullName: "",
  phone: "",
  pincode: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
};

const EMPTY_CARD: CardDetails = { number: "", expiry: "", cvv: "", name: "" };

const CheckoutContext = createContext<CheckoutContextType | null>(null);

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [step, setStep] = useState<CheckoutState["step"]>(1);
  const [address, setAddress] = useState<DeliveryAddress>(EMPTY_ADDRESS);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [cardDetails, setCardDetails] = useState<CardDetails>(EMPTY_CARD);
  const [upiId, setUpiId] = useState("");
  const [appliedOffer, setAppliedOffer] = useState<Offer | null>(null);

  const applyOffer = useCallback((offer: Offer | null) => setAppliedOffer(offer), []);

  const value = useMemo<CheckoutContextType>(
    () => ({
      step,
      address,
      paymentMethod,
      cardDetails,
      upiId,
      appliedOffer,
      setStep,
      setAddress,
      setPaymentMethod,
      setCardDetails,
      setUpiId,
      applyOffer,
    }),
    [step, address, paymentMethod, cardDetails, upiId, appliedOffer, applyOffer]
  );

  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>;
}

export function useCheckout(): CheckoutContextType {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error("useCheckout must be used within CheckoutProvider");
  return ctx;
}
