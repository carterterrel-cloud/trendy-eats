"use client";

import Image from "next/image";
import { useState } from "react";
import type { MenuItem } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { Plus, X } from "lucide-react";

export default function MenuCard({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [notes, setNotes] = useState("");
  const addItem = useCartStore((s) => s.addItem);

  const handleOption = (
    custId: string,
    optId: string,
    max?: number,
    required?: boolean
  ) => {
    setSelected((prev) => {
      const current = prev[custId] || [];
      if (max === 1 || required) {
        return { ...prev, [custId]: [optId] };
      }
      if (current.includes(optId)) {
        return { ...prev, [custId]: current.filter((id) => id !== optId) };
      }
      if (max && current.length >= max) return prev;
      return { ...prev, [custId]: [...current, optId] };
    });
  };

  const canAdd = () => {
    if (item.soldOut) return false;
    if (!item.customizations) return true;
    return item.customizations.every((c) => {
      if (!c.required) return true;
      const sel = selected[c.id] || [];
      return sel.length > 0 && (!c.max || sel.length <= c.max);
    });
  };

  const handleAdd = () => {
    if (!canAdd()) return;
    addItem(item, qty, selected, notes || undefined);
    setOpen(false);
    setQty(1);
    setSelected({});
    setNotes("");
  };

  return (
    <>
      <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-lg transition border border-cream-dark">
        <div className="relative h-44 overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover group-hover:scale-105 transition duration-300"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {item.soldOut && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="rounded-full bg-brand-black px-3 py-1 text-sm font-bold text-cream">
                Sold Out
              </span>
            </div>
          )}
          {item.popular && !item.soldOut && (
            <span className="absolute top-2 left-2 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-brand-black">
              Popular
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h3 className="font-semibold text-brand-black">{item.name}</h3>
          <p className="mt-1 text-sm text-muted line-clamp-2 flex-1">
            {item.description}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-bold text-orange">{formatPrice(item.price)}</span>
            <button
              type="button"
              disabled={item.soldOut}
              onClick={() => setOpen(true)}
              className="flex items-center gap-1 rounded-full bg-brand-black px-3 py-1.5 text-sm font-semibold text-cream hover:bg-charcoal disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white shadow-xl">
            <div className="relative h-48">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="500px"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 rounded-full bg-white/90 p-1.5 shadow"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5">
              <h2 className="text-xl font-bold">{item.name}</h2>
              <p className="mt-1 text-sm text-muted">{item.description}</p>
              <p className="mt-2 font-bold text-orange text-lg">
                {formatPrice(item.price)}
              </p>

              {item.customizations?.map((cust) => (
                <div key={cust.id} className="mt-5">
                  <p className="font-semibold text-sm">
                    {cust.name}
                    {cust.required && (
                      <span className="text-orange ml-1">*</span>
                    )}
                    {cust.max && cust.max > 1 && (
                      <span className="text-muted font-normal ml-1">
                        (choose up to {cust.max})
                      </span>
                    )}
                  </p>
                  <div className="mt-2 space-y-2">
                    {cust.options.map((opt) => {
                      const isSelected = (selected[cust.id] || []).includes(
                        opt.id
                      );
                      return (
                        <label
                          key={opt.id}
                          className={`flex items-center justify-between rounded-lg border px-3 py-2.5 cursor-pointer transition ${
                            isSelected
                              ? "border-gold bg-gold/10"
                              : "border-cream-dark hover:border-gold/50"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type={cust.max === 1 || cust.required ? "radio" : "checkbox"}
                              name={cust.id}
                              checked={isSelected}
                              onChange={() =>
                                handleOption(
                                  cust.id,
                                  opt.id,
                                  cust.max,
                                  cust.required
                                )
                              }
                              className="accent-orange"
                            />
                            <span className="text-sm">{opt.name}</span>
                          </div>
                          {opt.price > 0 && (
                            <span className="text-sm text-muted">
                              +{formatPrice(opt.price)}
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="mt-5">
                <label className="text-sm font-semibold">
                  Special instructions
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Allergies, extra sauce, etc."
                  className="mt-1 w-full rounded-lg border border-cream-dark px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 rounded-full border border-cream-dark">
                  <button
                    type="button"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="px-3 py-2 text-lg font-bold"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-semibold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty(qty + 1)}
                    className="px-3 py-2 text-lg font-bold"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  disabled={!canAdd()}
                  onClick={handleAdd}
                  className="flex-1 rounded-full bg-orange py-3 font-bold text-white hover:bg-orange-dark disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
