"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { BUSINESS } from "@/lib/data";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order Online" },
  { href: "/location", label: "Find Our Truck" },
  { href: "/catering", label: "Catering" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const itemCount = useCartStore((s) => s.itemCount());

  return (
    <header className="sticky top-0 z-50 bg-brand-black text-cream shadow-lg safe-top">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2 md:px-6 min-h-[60px]">
        <Link href="/" className="flex items-center min-h-[44px] shrink-0">
          <Image
            src="/logo.png"
            alt="Trendy Eats"
            width={160}
            height={56}
            className="h-11 w-auto md:h-12 object-contain"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-cream/90 hover:text-gold transition py-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/order"
            className="relative flex items-center justify-center gap-1.5 rounded-full bg-orange min-h-[44px] min-w-[44px] px-3 sm:px-4 text-sm font-semibold text-white active:bg-orange-dark transition"
            aria-label={`Cart${itemCount > 0 ? `, ${itemCount} items` : ""}`}
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="hidden sm:inline">Cart</span>
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold px-1 text-xs font-bold text-brand-black">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="lg:hidden flex items-center justify-center min-h-[44px] min-w-[44px] text-cream active:opacity-70"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-cream/10 bg-charcoal px-4 py-3">
          <div className="flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center min-h-[48px] text-base font-medium text-cream active:text-gold border-b border-cream/5 last:border-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
