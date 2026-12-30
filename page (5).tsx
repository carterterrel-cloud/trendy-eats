import type { Metadata } from "next";
import {
  CURRENT_LOCATION,
  WEEKLY_SCHEDULE,
  BUSINESS,
} from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { MapPin, Clock, Navigation, AlertCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Find Our Truck",
  description:
    "Locate the Trendy Eats food truck. Current location, weekly schedule, and directions across the DFW Metroplex.",
};

export default function LocationPage() {
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${CURRENT_LOCATION.address}, ${CURRENT_LOCATION.city}, ${CURRENT_LOCATION.state} ${CURRENT_LOCATION.zip}`
  )}`;
  const embedUrl = `https://maps.google.com/maps?q=${CURRENT_LOCATION.lat},${CURRENT_LOCATION.lng}&z=15&output=embed`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-brand-black md:text-4xl">
          Find Our Truck
        </h1>
        <p className="mt-2 text-muted max-w-xl mx-auto">
          We&apos;re a mobile kitchen. Check here for today&apos;s spot and the
          weekly schedule.
        </p>
      </div>

      {/* Current location card */}
      <div className="rounded-2xl bg-brand-black text-cream overflow-hidden mb-10">
        <div className="grid md:grid-cols-2">
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-2 text-gold text-sm font-semibold uppercase tracking-wide mb-3">
              <MapPin className="h-4 w-4" />
              Current Location
            </div>
            <h2 className="text-2xl font-bold">{CURRENT_LOCATION.name}</h2>
            <p className="mt-2 text-cream/80">
              {CURRENT_LOCATION.address}
              <br />
              {CURRENT_LOCATION.city}, {CURRENT_LOCATION.state}{" "}
              {CURRENT_LOCATION.zip}
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-gold" />
              {CURRENT_LOCATION.hours}
            </div>
            {CURRENT_LOCATION.notes && (
              <p className="mt-3 text-sm text-cream/70">{CURRENT_LOCATION.notes}</p>
            )}
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-charcoal p-3 text-xs text-cream/70">
              <AlertCircle className="h-4 w-4 shrink-0 text-gold mt-0.5" />
              <span>
                Location last updated: {formatDate(CURRENT_LOCATION.updatedAt)}.
                Always confirm before you head out. Admins can update this from
                the dashboard without touching code.
              </span>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-bold text-white hover:bg-orange-dark transition"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
          </div>
          <div className="relative h-64 md:h-auto min-h-[280px]">
            <iframe
              title="Truck location map"
              src={embedUrl}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      {/* Weekly schedule */}
      <h2 className="text-2xl font-bold mb-6">Weekly Schedule</h2>
      <div className="overflow-x-auto rounded-2xl border border-cream-dark bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-cream-dark/50 text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Day</th>
              <th className="px-4 py-3 font-semibold">Location</th>
              <th className="px-4 py-3 font-semibold">Hours</th>
              <th className="px-4 py-3 font-semibold hidden sm:table-cell">
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {WEEKLY_SCHEDULE.map((row) => (
              <tr
                key={row.day}
                className="border-t border-cream-dark hover:bg-cream/50"
              >
                <td className="px-4 py-3 font-medium">{row.day}</td>
                <td className="px-4 py-3">
                  <div>{row.location}</div>
                  <div className="text-xs text-muted">{row.address}</div>
                </td>
                <td className="px-4 py-3">{row.hours}</td>
                <td className="px-4 py-3 text-muted hidden sm:table-cell">
                  {row.notes || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        Questions? Call us at{" "}
        <a href={`tel:${BUSINESS.phone}`} className="text-orange font-medium">
          {BUSINESS.phone}
        </a>{" "}
        or{" "}
        <Link href="/contact" className="text-orange font-medium hover:underline">
          contact us
        </Link>
        .
      </p>
    </div>
  );
}
