"use client";

import { useForm } from "@/hooks/useForm";
import { useCheckout } from "@/context/CheckoutContext";
import { DeliveryAddress } from "@/types/checkout";
import { useAuth } from "@/context/AuthContext";

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
  "Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh",
];

function Field({
  label, id, error, children,
}: {
  label: string; id: string; error?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-zinc-700 mb-1.5">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

const INPUT_CLS =
  "w-full h-11 px-4 text-sm border rounded-xl bg-white text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition hover:border-zinc-400";

export default function StepDelivery() {
  const { address, setAddress, setStep } = useCheckout();
  const { user } = useAuth();

  const { values, errors, handleChange, handleBlur, validate } = useForm<DeliveryAddress>({
    initial: {
      fullName: address.fullName || user?.name || "",
      phone: address.phone || "",
      pincode: address.pincode || "",
      addressLine1: address.addressLine1 || "",
      addressLine2: address.addressLine2 || "",
      city: address.city || "",
      state: address.state || "",
    },
    rules: {
      fullName: (v) => (!v.trim() ? "Full name is required" : undefined),
      phone: (v) =>
        !/^[6-9]\d{9}$/.test(v.replace(/\s/g, ""))
          ? "Enter a valid 10-digit mobile number"
          : undefined,
      pincode: (v) =>
        !/^\d{6}$/.test(v) ? "Enter a valid 6-digit pincode" : undefined,
      addressLine1: (v) => (!v.trim() ? "Address is required" : undefined),
      city: (v) => (!v.trim() ? "City is required" : undefined),
      state: (v) => (!v ? "Please select a state" : undefined),
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setAddress(values);
    setStep(2);
  }

  return (
    <section aria-labelledby="delivery-heading">
      <div className="bg-white rounded-2xl border border-zinc-200 p-6">
        <h1 id="delivery-heading" className="text-lg font-extrabold text-zinc-900 mb-6 flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center" aria-hidden="true">1</span>
          Delivery address
        </h1>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full name *" id="fullName" error={errors.fullName}>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Sushanth Gangadhara"
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                aria-invalid={!!errors.fullName}
                className={`${INPUT_CLS} ${errors.fullName ? "border-red-400" : "border-zinc-300"}`}
              />
            </Field>

            <Field label="Mobile number *" id="phone" error={errors.phone}>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500 font-medium select-none">+91</span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="9876543210"
                  maxLength={10}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  aria-invalid={!!errors.phone}
                  className={`${INPUT_CLS} pl-12 ${errors.phone ? "border-red-400" : "border-zinc-300"}`}
                />
              </div>
            </Field>
          </div>

          <Field label="Address line 1 *" id="addressLine1" error={errors.addressLine1}>
            <input
              id="addressLine1"
              name="addressLine1"
              type="text"
              autoComplete="address-line1"
              value={values.addressLine1}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="House / Flat no., Building, Street"
              aria-describedby={errors.addressLine1 ? "addressLine1-error" : undefined}
              aria-invalid={!!errors.addressLine1}
              className={`${INPUT_CLS} ${errors.addressLine1 ? "border-red-400" : "border-zinc-300"}`}
            />
          </Field>

          <Field label="Address line 2" id="addressLine2">
            <input
              id="addressLine2"
              name="addressLine2"
              type="text"
              autoComplete="address-line2"
              value={values.addressLine2}
              onChange={handleChange}
              placeholder="Area, Landmark (optional)"
              className={`${INPUT_CLS} border-zinc-300`}
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Field label="Pincode *" id="pincode" error={errors.pincode}>
              <input
                id="pincode"
                name="pincode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                value={values.pincode}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="500032"
                maxLength={6}
                aria-describedby={errors.pincode ? "pincode-error" : undefined}
                aria-invalid={!!errors.pincode}
                className={`${INPUT_CLS} ${errors.pincode ? "border-red-400" : "border-zinc-300"}`}
              />
            </Field>

            <Field label="City *" id="city" error={errors.city}>
              <input
                id="city"
                name="city"
                type="text"
                autoComplete="address-level2"
                value={values.city}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Hyderabad"
                aria-describedby={errors.city ? "city-error" : undefined}
                aria-invalid={!!errors.city}
                className={`${INPUT_CLS} ${errors.city ? "border-red-400" : "border-zinc-300"}`}
              />
            </Field>

            <Field label="State *" id="state" error={errors.state}>
              <select
                id="state"
                name="state"
                value={values.state}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-describedby={errors.state ? "state-error" : undefined}
                aria-invalid={!!errors.state}
                className={`${INPUT_CLS} cursor-pointer ${errors.state ? "border-red-400" : "border-zinc-300"}`}
              >
                <option value="">Select state</option>
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto min-w-[200px] h-12 bg-violet-600 text-white font-semibold rounded-xl hover:bg-violet-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 px-8"
            >
              Continue to payment
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
