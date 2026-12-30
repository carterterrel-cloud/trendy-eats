import type { Metadata } from "next";
import { MENU_ITEMS, CATEGORY_LABELS, type MenuCategory } from "@/lib/data";
import MenuCard from "@/components/MenuCard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Browse Trendy Eats Southern soul food menu: fried chicken, seafood, sides, desserts, drinks, and daily specials.",
};

const ORDER: MenuCategory[] = [
  "specials",
  "mains",
  "seafood",
  "sides",
  "desserts",
  "drinks",
];

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-brand-black md:text-4xl">
          Our Menu
        </h1>
        <p className="mt-2 text-muted max-w-xl mx-auto">
          Southern soul food made fresh daily. All prices subject to change.
          Ready to order? Head to{" "}
          <Link href="/order" className="text-orange font-semibold hover:underline">
            Order Online
          </Link>
          .
        </p>
      </div>

      {/* Category nav */}
      <div className="flex flex-wrap justify-center gap-2 mb-10 sticky top-16 z-30 bg-cream/95 py-3 backdrop-blur">
        {ORDER.map((cat) => (
          <a
            key={cat}
            href={`#${cat}`}
            className="rounded-full border border-cream-dark bg-white px-4 py-1.5 text-sm font-medium hover:border-gold hover:text-orange transition"
          >
            {CATEGORY_LABELS[cat]}
          </a>
        ))}
      </div>

      {ORDER.map((cat) => {
        const items = MENU_ITEMS.filter((i) => i.category === cat);
        if (!items.length) return null;
        return (
          <section key={cat} id={cat} className="mb-14 scroll-mt-28">
            <h2 className="text-2xl font-bold text-brand-black mb-6 border-b border-cream-dark pb-2">
              {CATEGORY_LABELS[cat]}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
