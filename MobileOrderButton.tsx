"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { usePathname } from "next/navigation";

export default function MobileOrderButton() {
  const itemCount = useCartStore((s) => s.itemCount());
  const pathname = usePathname();

  // Hide on admin and checkout so it doesn't get in the way
  if (pathname?.startsWith("/admin") || pathname === "/checkout") return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pt-2 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden pointer-events-none">
      <Link
        href="/order"
        className="pointer-events-auto flex w-full items-center justify-center gap-2 rounded-full bg-orange min-h-[52px] text-[17px] font-bold text-white shadow-lg shadow-orange/40 active:bg-orange-dark active:scale-[0.98] transition"
      >
        <ShoppingBag className="h-5 w-5" />
        Order Now
        {itemCount > 0 && (
          <span className="ml-1 rounded-full bg-white/25 px-2.5 py-0.5 text-sm font-bold">
            {itemCount}
          </span>
        )}
      </Link>
    </div>
  );
}
