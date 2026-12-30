import type { Metadata } from "next";
import Image from "next/image";
import { BUSINESS } from "@/lib/data";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Trendy Eats — a modern Southern soul food truck serving authentic comfort food across the DFW Metroplex.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-64 md:h-80 bg-brand-black">
        <Image
          src="https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=1400&h=500&fit=crop"
          alt="Food truck exterior"
          fill
          className="object-cover opacity-50"
          sizes="100vw"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-cream md:text-5xl">About Us</h1>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
        <p className="text-lg leading-relaxed text-brand-black/90">
          <strong>{BUSINESS.name}</strong> was born from a love of Southern
          cooking and a desire to bring high-quality, soulful food to the
          streets of the DFW Metroplex. We believe comfort food can be both
          traditional and modern — bold flavors, careful technique, and a
          welcoming experience every time you visit our truck.
        </p>

        <h2 className="mt-10 text-2xl font-bold">Our Story</h2>
        <p className="mt-3 text-muted leading-relaxed">
          From family recipes passed down through generations to the energy of
          a mobile kitchen, we set out to create a brand that feels like home
          and looks like the future. Whether you&apos;re grabbing fried chicken
          on your lunch break or booking us for a celebration, we treat every
          order with the same care.
        </p>

        <h2 className="mt-10 text-2xl font-bold">What We Stand For</h2>
        <ul className="mt-4 space-y-3 text-muted">
          <li className="flex gap-2">
            <span className="text-gold font-bold">•</span>
            <span>
              <strong className="text-brand-black">Quality first</strong> —
              fresh ingredients, proper seasoning, and consistent execution.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-gold font-bold">•</span>
            <span>
              <strong className="text-brand-black">Community</strong> — we show
              up where people gather: plazas, markets, stadiums, and offices.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-gold font-bold">•</span>
            <span>
              <strong className="text-brand-black">Hospitality</strong> — a
              professional, friendly experience that matches a great restaurant.
            </span>
          </li>
        </ul>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/order"
            className="rounded-full bg-orange px-6 py-3 text-sm font-bold text-white hover:bg-orange-dark"
          >
            Order Now
          </Link>
          <Link
            href="/catering"
            className="rounded-full border-2 border-brand-black px-6 py-3 text-sm font-bold hover:bg-cream-dark"
          >
            Book Catering
          </Link>
        </div>
      </div>
    </div>
  );
}
