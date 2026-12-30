"use client";

import { MENU_ITEMS, CATEGORY_LABELS, type MenuCategory } from "@/lib/data";
import MenuCard from "@/components/MenuCard";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";

const ORDER: MenuCategory[] = [
  "specials",
  "mains",
  "seafood",
  "sides",
  "desserts",
  "drinks",
];

export default function OrderPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());
  const tax = useCartStore((s) => s.tax());
  const total = useCartStore((s) => s.total());
  const itemCount = useCartStore((s) => s.itemCount());

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-brand-black">Order Online</h1>
        <p className="mt-1 text-muted">
          Add items to your cart and checkout for pickup at our current location.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Menu */}
        <div className="flex-1">
          <div className="flex flex-wrap gap-2 mb-6 sticky top-16 z-20 bg-cream/95 py-2 backdrop-blur">
            {ORDER.map((cat) => (
              <a
                key={cat}
                href={`#order-${cat}`}
                className="rounded-full border border-cream-dark bg-white px-3 py-1 text-xs font-medium hover:border-gold transition"
              >
                {CATEGORY_LABELS[cat]}
              </a>
            ))}
          </div>

          {ORDER.map((cat) => {
            const catItems = MENU_ITEMS.filter((i) => i.category === cat);
            if (!catItems.length) return null;
            return (
              <section key={cat} id={`order-${cat}`} className="mb-10 scroll-mt-28">
                <h2 className="text-xl font-bold mb-4">{CATEGORY_LABELS[cat]}</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {catItems.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Cart sidebar */}
        <aside className="lg:w-96 shrink-0">
          <div className="sticky top-20 rounded-2xl bg-white border border-cream-dark shadow-lg p-5">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag className="h-5 w-5 text-orange" />
              <h2 className="font-bold text-lg">Your Cart</h2>
              {itemCount > 0 && (
                <span className="rounded-full bg-orange/10 text-orange text-xs font-bold px-2 py-0.5">
                  {itemCount}
                </span>
              )}
            </div>

            {items.length === 0 ? (
              <p className="text-sm text-muted py-8 text-center">
                Your cart is empty. Add some soul food!
              </p>
            ) : (
              <>
                <ul className="space-y-4 max-h-64 overflow-y-auto">
                  {items.map((cartItem, idx) => (
                    <li key={idx} className="flex gap-3 border-b border-cream-dark pb-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">
                          {cartItem.menuItem.name}
                        </p>
                        {Object.entries(cartItem.selectedCustomizations).map(
                          ([cid, opts]) => {
                            const cust = cartItem.menuItem.customizations?.find(
                              (c) => c.id === cid
                            );
                            if (!cust || !opts.length) return null;
                            const labels = opts
                              .map(
                                (oid) =>
                                  cust.options.find((o) => o.id === oid)?.name
                              )
                              .filter(Boolean);
                            return (
                              <p key={cid} className="text-xs text-muted">
                                {labels.join(", ")}
                              </p>
                            );
                          }
                        )}
                        <div className="mt-1 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(idx, cartItem.quantity - 1)}
                            className="rounded border p-0.5"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm font-medium w-5 text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(idx, cartItem.quantity + 1)}
                            className="rounded border p-0.5"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(idx)}
                            className="ml-auto text-muted hover:text-orange"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm font-semibold shrink-0">
                        {formatPrice(cartItem.lineTotal)}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Tax (est.)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-cream-dark">
                    <span>Total</span>
                    <span className="text-orange">{formatPrice(total)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="mt-5 flex w-full items-center justify-center rounded-full bg-orange py-3.5 font-bold text-white hover:bg-orange-dark transition"
                >
                  Checkout
                </Link>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
