"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { CURRENT_LOCATION } from "@/lib/data";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const PICKUP_SLOTS = [
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const tax = useCartStore((s) => s.tax());
  const total = useCartStore((s) => s.total());
  const clearCart = useCartStore((s) => s.clearCart);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState(PICKUP_SLOTS[0]);
  const [payment, setPayment] = useState<"card" | "cash">("card");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (items.length === 0 && !submitting) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link href="/order" className="mt-4 inline-block text-orange font-semibold hover:underline">
          Back to Order
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);

    // Simulate order placement.
    // PRODUCTION: Call your API route that creates a Square payment + order in Supabase.
    // See /src/app/api/orders/route.ts (placeholder) and README for Square credentials.
    await new Promise((r) => setTimeout(r, 1200));

    const orderId = `TE-${Date.now().toString(36).toUpperCase()}`;
    const orderData = {
      orderId,
      name,
      email,
      phone,
      pickup,
      payment,
      items,
      subtotal,
      tax,
      total,
      location: CURRENT_LOCATION,
      createdAt: new Date().toISOString(),
    };
    // Persist for confirmation page
    if (typeof window !== "undefined") {
      sessionStorage.setItem("lastOrder", JSON.stringify(orderData));
    }
    clearCart();
    router.push(`/order-confirmation?id=${orderId}`);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <Link
        href="/order"
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-orange mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> Back to cart
      </Link>

      <h1 className="text-3xl font-bold mb-2">Checkout</h1>
      <p className="text-muted text-sm mb-8">
        Pickup at <strong>{CURRENT_LOCATION.name}</strong> —{" "}
        {CURRENT_LOCATION.address}, {CURRENT_LOCATION.city}
      </p>

      <form onSubmit={handleSubmit} className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-3 space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-1">
              Full Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Email *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Phone *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">
              Preferred Pickup Time *
            </label>
            <select
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            >
              {PICKUP_SLOTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">
              Payment Method *
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 rounded-lg border border-cream-dark px-4 py-3 cursor-pointer has-[:checked]:border-gold has-[:checked]:bg-gold/5">
                <input
                  type="radio"
                  name="payment"
                  checked={payment === "card"}
                  onChange={() => setPayment("card")}
                  className="accent-orange"
                />
                <div>
                  <span className="font-medium text-sm">Pay with Card</span>
                  <p className="text-xs text-muted">
                    Secure processing via Square (connect credentials to enable)
                  </p>
                </div>
              </label>
              <label className="flex items-center gap-3 rounded-lg border border-cream-dark px-4 py-3 cursor-pointer has-[:checked]:border-gold has-[:checked]:bg-gold/5">
                <input
                  type="radio"
                  name="payment"
                  checked={payment === "cash"}
                  onChange={() => setPayment("cash")}
                  className="accent-orange"
                />
                <div>
                  <span className="font-medium text-sm">Pay with Cash at Pickup</span>
                </div>
              </label>
            </div>
          </div>

          {payment === "card" && (
            <div className="rounded-lg border border-dashed border-gold/50 bg-gold/5 p-4 text-sm text-muted">
              <p className="font-semibold text-brand-black mb-1">
                Square Payments Integration
              </p>
              <p>
                Live card payments require your Square Application ID and Access
                Token. Add them to <code className="text-xs bg-cream-dark px-1 rounded">.env.local</code> and
                enable the Square Web Payments SDK. Until then, you can still
                place demo orders (cash or simulated card).
              </p>
            </div>
          )}

          {error && (
            <p className="text-sm text-red-600 font-medium">{error}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <div className="rounded-2xl bg-white border border-cream-dark p-5 sticky top-20">
            <h2 className="font-bold mb-3">Order Summary</h2>
            <ul className="space-y-2 text-sm max-h-48 overflow-y-auto">
              {items.map((item, i) => (
                <li key={i} className="flex justify-between gap-2">
                  <span className="truncate">
                    {item.quantity}× {item.menuItem.name}
                  </span>
                  <span className="shrink-0">{formatPrice(item.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1 text-sm border-t border-cream-dark pt-3">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Tax</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-1">
                <span>Total</span>
                <span className="text-orange">{formatPrice(total)}</span>
              </div>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="mt-5 w-full rounded-full bg-orange py-3.5 font-bold text-white hover:bg-orange-dark disabled:opacity-60 transition"
            >
              {submitting ? "Placing Order…" : "Place Order"}
            </button>
            <p className="mt-3 text-xs text-muted text-center">
              By placing an order you agree to our pickup policy. Orders are
              prepared fresh and ready at your selected time.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
