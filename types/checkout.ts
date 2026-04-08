export type PaymentMethod = "card" | "upi" | "cod";

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  pincode: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  [key: string]: string; // index signature for useForm compatibility
}

export interface CardDetails {
  number: string;
  expiry: string;
  cvv: string;
  name: string;
}

export interface Offer {
  code: string;
  label: string;
  description: string;
  discount: number; // flat amount off
  minOrder: number;
}

export interface CheckoutState {
  step: 1 | 2 | 3 | 4; // 4 = success
  address: DeliveryAddress;
  paymentMethod: PaymentMethod;
  cardDetails: CardDetails;
  upiId: string;
  appliedOffer: Offer | null;
}

export interface CheckoutContextType extends CheckoutState {
  setStep: (s: CheckoutState["step"]) => void;
  setAddress: (a: DeliveryAddress) => void;
  setPaymentMethod: (m: PaymentMethod) => void;
  setCardDetails: (c: CardDetails) => void;
  setUpiId: (id: string) => void;
  applyOffer: (offer: Offer | null) => void;
}
