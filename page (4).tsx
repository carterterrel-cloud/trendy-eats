"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/data";
import { CheckCircle, Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form:", form);
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-brand-black md:text-4xl">
          Contact Us
        </h1>
        <p className="mt-2 text-muted">
          Questions, feedback, or partnership ideas? We&apos;d love to hear from
          you.
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Phone</p>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="text-muted hover:text-orange"
              >
                {BUSINESS.phone}
              </a>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Email</p>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-muted hover:text-orange"
              >
                {BUSINESS.email}
              </a>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Service Area</p>
              <p className="text-muted">{BUSINESS.address}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-cream-dark p-6 shadow-sm">
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
              <p className="mt-3 font-semibold">Message sent!</p>
              <p className="text-sm text-muted mt-1">
                We&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 text-orange text-sm font-medium hover:underline"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Subject
                </label>
                <input
                  value={form.subject}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, subject: e.target.value }))
                  }
                  className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-orange py-3 font-bold text-white hover:bg-orange-dark"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
