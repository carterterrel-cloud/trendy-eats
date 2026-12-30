import Link from "next/link";
import Image from "next/image";
import {
  MENU_ITEMS,
  TESTIMONIALS,
  CURRENT_LOCATION,
  BUSINESS,
  CATEGORY_LABELS,
} from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Star, MapPin, Clock, ArrowRight } from "lucide-react";

export default function HomePage() {
  const featured = MENU_ITEMS.filter((i) => i.popular).slice(0, 4);
  const specials = MENU_ITEMS.filter((i) => i.category === "specials");

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-brand-black">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=1600&h=900&fit=crop"
            alt="Crispy Southern fried chicken"
            fill
            className="object-cover opacity-40"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-20 md:px-6">
          <div className="max-w-xl">
            <div className="mb-6">
              <Image
                src="/logo.png"
                alt="Trendy Eats"
                width={280}
                height={100}
                className="h-16 sm:h-20 w-auto object-contain"
                priority
              />
            </div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">
              {BUSINESS.tagline}
            </p>
            <h1 className="text-4xl font-bold leading-tight text-cream sm:text-5xl md:text-6xl">
              Southern Soul.
              <br />
              <span className="text-gold">Modern Taste.</span>
            </h1>
            <p className="mt-5 text-lg text-cream/80 leading-relaxed">
              Authentic Southern comfort food from our mobile kitchen. Crispy
              fried chicken, smothered chops, peach cobbler, and more — made
              fresh and served with pride across the DFW Metroplex.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/order"
                className="inline-flex items-center gap-2 rounded-full bg-orange px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-orange-dark transition"
              >
                Order Now
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full border-2 border-gold px-8 py-3.5 text-base font-bold text-gold hover:bg-gold hover:text-brand-black transition"
              >
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Location bar */}
      <section className="bg-charcoal text-cream py-4">
        <div className="mx-auto max-w-7xl px-4 md:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-gold shrink-0" />
            <span>
              Today: <strong>{CURRENT_LOCATION.name}</strong> —{" "}
              {CURRENT_LOCATION.address}, {CURRENT_LOCATION.city}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-gold shrink-0" />
            <span>{CURRENT_LOCATION.hours}</span>
            <Link
              href="/location"
              className="ml-2 text-gold hover:underline font-medium"
            >
              Get Directions →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-black md:text-4xl">
              Customer Favorites
            </h2>
            <p className="mt-2 text-muted">
              The dishes our regulars come back for
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <Link
                key={item.id}
                href="/order"
                className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-brand-black">{item.name}</h3>
                  <p className="mt-1 text-sm text-muted line-clamp-2">
                    {item.description}
                  </p>
                  <p className="mt-2 font-bold text-orange">
                    {formatPrice(item.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 font-semibold text-orange hover:underline"
            >
              See Full Menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Today's Specials */}
      <section className="bg-brand-black py-16 text-cream">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold md:text-4xl">
              Today&apos;s Specials
            </h2>
            <p className="mt-2 text-cream/70">Limited quantities — order early</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {specials.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-4 rounded-2xl bg-charcoal overflow-hidden"
              >
                <div className="relative h-48 sm:h-auto sm:w-48 shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
                <div className="flex flex-col justify-center p-5">
                  <h3 className="text-xl font-bold text-gold">{item.name}</h3>
                  <p className="mt-2 text-sm text-cream/80">{item.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold">{formatPrice(item.price)}</span>
                    <Link
                      href="/order"
                      className="rounded-full bg-orange px-5 py-2 text-sm font-semibold text-white hover:bg-orange-dark"
                    >
                      Add to Order
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-black md:text-4xl">
              What People Are Saying
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl bg-white p-6 shadow-md border border-cream-dark"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="text-brand-black/90 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 font-semibold text-sm text-muted">
                  — {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-cream-dark py-14">
        <div className="mx-auto max-w-xl px-4 text-center">
          <h2 className="text-2xl font-bold text-brand-black">
            Stay in the Loop
          </h2>
          <p className="mt-2 text-muted text-sm">
            Get location updates, daily specials, and exclusive offers.
          </p>
          <form
            className="mt-6 flex flex-col sm:flex-row gap-3"
            action="#"
            
          >
            <input
              type="email"
              placeholder="Your email"
              required
              className="flex-1 rounded-full border border-cream-dark bg-white px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
            <button
              type="submit"
              className="rounded-full bg-brand-black px-6 py-3 text-sm font-semibold text-cream hover:bg-charcoal transition"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-2 text-xs text-muted">
            We never spam. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
