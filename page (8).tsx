"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { CheckCircle } from "lucide-react";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [order, setOrder] = useState<{
    orderId: string;
    name: string;
    email: string;
    phone: string;
    pickup: string;
    payment: string;
    total: number;
    location: { name: string; address: string; city: string };
  } | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("lastOrder");
    if (raw) {
      try {
        setOrder(JSON.parse(raw));
      } catch {
        /* ignore */
      }
    }
  }, []);

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <CheckCircle className="mx-auto h-16 w-16 text-green-600" />
      <h1 className="mt-4 text-3xl font-bold text-brand-black">
        Order Confirmed!
      </h1>
      <p className="mt-2 text-muted">
        Thank you{order?.name ? `, ${order.name}` : ""}. We&apos;re preparing your
        food.
      </p>

      <div className="mt-8 rounded-2xl bg-white border border-cream-dark p-6 text-left space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">Order #</span>
          <span className="font-mono font-semibold">{id || order?.orderId}</span>
        </div>
        {order && (
          <>
            <div className="flex justify-between">
              <span className="text-muted">Pickup time</span>
              <span className="font-medium">{order.pickup}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Location</span>
              <span className="font-medium text-right">
                {order.location.name}
                <br />
                <span className="text-xs text-muted">
                  {order.location.address}, {order.location.city}
                </span>
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Payment</span>
              <span className="capitalize">{order.payment}</span>
            </div>
            <div className="flex justify-between border-t border-cream-dark pt-3 font-bold">
              <span>Total</span>
              <span className="text-orange">{formatPrice(order.total)}</span>
            </div>
          </>
        )}
      </div>

      <p className="mt-6 text-sm text-muted">
        A confirmation has been prepared for {order?.email || "your email"}.
        (Connect email service to send real messages.)
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="rounded-full bg-brand-black px-6 py-3 text-sm font-semibold text-cream hover:bg-charcoal"
        >
          Back to Home
        </Link>
        <Link
          href="/location"
          className="rounded-full border border-brand-black px-6 py-3 text-sm font-semibold hover:bg-cream-dark"
        >
          Get Directions
        </Link>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center">Loading…</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
