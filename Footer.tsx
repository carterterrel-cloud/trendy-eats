import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-brand-black text-cream mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo.png"
                alt="Trendy Eats"
                width={180}
                height={64}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-cream/70">{BUSINESS.tagline}</p>
            <p className="mt-2 text-sm text-cream/60">{BUSINESS.address}</p>
          </div>

          <div>
            <h3 className="font-semibold text-gold mb-3">Explore</h3>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>
                <Link href="/menu" className="hover:text-gold">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/order" className="hover:text-gold">
                  Order Online
                </Link>
              </li>
              <li>
                <Link href="/location" className="hover:text-gold">
                  Find Our Truck
                </Link>
              </li>
              <li>
                <Link href="/catering" className="hover:text-gold">
                  Catering
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gold mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>
                <Link href="/about" className="hover:text-gold">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-gold">
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gold mb-3">Connect</h3>
            <p className="text-sm text-cream/80 mb-1">{BUSINESS.phone}</p>
            <p className="text-sm text-cream/80 mb-3">{BUSINESS.email}</p>
            <div className="flex gap-3">
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-gold text-sm"
              >
                Instagram
              </a>
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-gold text-sm"
              >
                Facebook
              </a>
              <a
                href={BUSINESS.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-gold text-sm"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-6 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          Southern soul food truck serving the DFW area.
        </div>
      </div>
    </footer>
  );
}
