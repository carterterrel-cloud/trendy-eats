"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/data";
import { CheckCircle } from "lucide-react";

export default function CateringPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "",
    eventType: "corporate",
    budget: "",
    preferences: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // PRODUCTION: POST to /api/catering → email admin or store in Supabase
    console.log("Catering inquiry:", form);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <CheckCircle className="mx-auto h-14 w-14 text-green-600" />
        <h1 className="mt-4 text-2xl font-bold">Request Received</h1>
        <p className="mt-2 text-muted">
          Thanks! We&apos;ll review your catering request and reply within 1–2
          business days at {form.email}.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-orange font-semibold hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-brand-black md:text-4xl">
          Catering
        </h1>
        <p className="mt-2 text-muted max-w-xl mx-auto">
          Bring Trendy Eats Southern soul food to your event. Corporate lunches,
          weddings, parties, and more. Tell us about your event and we&apos;ll
          craft a custom package.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white border border-cream-dark p-6 md:p-8 space-y-5 shadow-sm"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold mb-1">Name *</label>
            <input
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Email *</label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Phone *</label>
            <input
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">
              Event Date *
            </label>
            <input
              name="date"
              type="date"
              required
              value={form.date}
              onChange={handleChange}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">
              Estimated Guests *
            </label>
            <input
              name="guests"
              type="number"
              min={10}
              required
              value={form.guests}
              onChange={handleChange}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">
              Event Type *
            </label>
            <select
              name="eventType"
              value={form.eventType}
              onChange={handleChange}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            >
              <option value="corporate">Corporate / Office</option>
              <option value="wedding">Wedding</option>
              <option value="birthday">Birthday / Celebration</option>
              <option value="church">Church / Community</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Approximate Budget
          </label>
          <input
            name="budget"
            placeholder="e.g. $15–20 per person"
            value={form.budget}
            onChange={handleChange}
            className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Food Preferences & Notes
          </label>
          <textarea
            name="preferences"
            rows={4}
            value={form.preferences}
            onChange={handleChange}
            placeholder="Dietary restrictions, must-have dishes, setup needs…"
            className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-orange py-3.5 font-bold text-white hover:bg-orange-dark transition"
        >
          Submit Catering Request
        </button>

        <p className="text-xs text-muted text-center">
          Or email us directly at{" "}
          <a
            href={`mailto:${BUSINESS.cateringEmail}`}
            className="text-orange hover:underline"
          >
            {BUSINESS.cateringEmail}
          </a>
        </p>
      </form>
    </div>
  );
}
