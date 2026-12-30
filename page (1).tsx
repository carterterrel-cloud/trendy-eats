"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  MENU_ITEMS,
  CURRENT_LOCATION,
  WEEKLY_SCHEDULE,
  type MenuItem,
} from "@/lib/data";
import { formatPrice, formatDate } from "@/lib/utils";
import {
  LayoutDashboard,
  UtensilsCrossed,
  MapPin,
  ClipboardList,
  LogOut,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

const ADMIN_PASSWORD = "trendyeats2026"; // Change this. Use real auth (Supabase Auth) in production.

type Tab = "overview" | "menu" | "location" | "orders" | "catering";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  const [menu, setMenu] = useState<MenuItem[]>(MENU_ITEMS);
  const [locationNote, setLocationNote] = useState(CURRENT_LOCATION.notes || "");
  const [locationName, setLocationName] = useState(CURRENT_LOCATION.name);
  const [locationHours, setLocationHours] = useState(CURRENT_LOCATION.hours);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const ok = sessionStorage.getItem("te-admin") === "1";
      setAuthed(ok);
    }
  }, []);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("te-admin", "1");
      setAuthed(true);
      setError("");
    } else {
      setError("Incorrect password");
    }
  };

  const logout = () => {
    sessionStorage.removeItem("te-admin");
    setAuthed(false);
  };

  const saveLocation = () => {
    // In production: PATCH to Supabase / API
    setSavedMsg("Location updated (demo — connect database to persist).");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  const toggleSoldOut = (id: string) => {
    setMenu((m) =>
      m.map((item) =>
        item.id === id ? { ...item, soldOut: !item.soldOut } : item
      )
    );
  };

  if (!authed) {
    return (
      <div className="mx-auto max-w-sm px-4 py-20">
        <div className="flex justify-center mb-6">
          <div className="bg-brand-black rounded-2xl px-6 py-4">
            <Image src="/logo.png" alt="Trendy Eats" width={180} height={64} className="h-14 w-auto object-contain" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center mb-6">Admin Login</h1>
        <form onSubmit={login} className="space-y-4 rounded-2xl bg-white border border-cream-dark p-6">
          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
              autoFocus
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-brand-black py-3 font-semibold text-cream hover:bg-charcoal"
          >
            Sign In
          </button>
          <p className="text-xs text-muted text-center">
            Demo password: <code className="bg-cream-dark px-1 rounded">trendyeats2026</code>
            <br />
            Replace with Supabase Auth in production.
          </p>
        </form>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "menu", label: "Menu", icon: <UtensilsCrossed className="h-4 w-4" /> },
    { id: "location", label: "Location", icon: <MapPin className="h-4 w-4" /> },
    { id: "orders", label: "Orders", icon: <ClipboardList className="h-4 w-4" /> },
    { id: "catering", label: "Catering", icon: <ClipboardList className="h-4 w-4" /> },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button
          type="button"
          onClick={logout}
          className="flex items-center gap-1.5 text-sm text-muted hover:text-orange"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
              tab === t.id
                ? "bg-brand-black text-cream"
                : "bg-white border border-cream-dark hover:border-gold"
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white border border-cream-dark p-5">
            <p className="text-sm text-muted">Menu Items</p>
            <p className="text-3xl font-bold mt-1">{menu.length}</p>
          </div>
          <div className="rounded-2xl bg-white border border-cream-dark p-5">
            <p className="text-sm text-muted">Sold Out</p>
            <p className="text-3xl font-bold mt-1">
              {menu.filter((i) => i.soldOut).length}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-cream-dark p-5">
            <p className="text-sm text-muted">Current Spot</p>
            <p className="text-lg font-bold mt-1">{CURRENT_LOCATION.name}</p>
            <p className="text-xs text-muted">
              Updated {formatDate(CURRENT_LOCATION.updatedAt)}
            </p>
          </div>
          <div className="sm:col-span-3 rounded-2xl bg-gold/10 border border-gold/30 p-5 text-sm">
            <p className="font-semibold text-brand-black mb-1">
              Production checklist
            </p>
            <ul className="list-disc list-inside text-muted space-y-1">
              <li>Connect Supabase for menu, orders, and location persistence</li>
              <li>Enable Square Web Payments SDK with your credentials</li>
              <li>Replace demo admin password with Supabase Auth / role-based access</li>
              <li>Wire catering & contact forms to email or database</li>
              <li>Configure transactional emails (order confirmations)</li>
            </ul>
          </div>
        </div>
      )}

      {tab === "menu" && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-lg">Menu Items</h2>
            <button
              type="button"
              className="flex items-center gap-1 rounded-full bg-orange px-4 py-2 text-sm font-semibold text-white"
              onClick={() =>
                alert(
                  "In production: open a form to add a new item and save to Supabase."
                )
              }
            >
              <Plus className="h-4 w-4" /> Add Item
            </button>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-cream-dark bg-white">
            <table className="w-full text-sm text-left">
              <thead className="bg-cream-dark/40 text-muted">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {menu.map((item) => (
                  <tr key={item.id} className="border-t border-cream-dark">
                    <td className="px-4 py-3 font-medium">{item.name}</td>
                    <td className="px-4 py-3 capitalize">{item.category}</td>
                    <td className="px-4 py-3">{formatPrice(item.price)}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleSoldOut(item.id)}
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.soldOut
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {item.soldOut ? "Sold Out" : "Available"}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="p-1 text-muted hover:text-orange"
                          onClick={() =>
                            alert("Edit form → save to database in production")
                          }
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          className="p-1 text-muted hover:text-red-600"
                          onClick={() =>
                            setMenu((m) => m.filter((i) => i.id !== item.id))
                          }
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted">
            Changes here are in-memory for the demo. Connect Supabase to persist.
          </p>
        </div>
      )}

      {tab === "location" && (
        <div className="max-w-lg space-y-4 rounded-2xl bg-white border border-cream-dark p-6">
          <h2 className="font-bold text-lg">Update Truck Location</h2>
          <div>
            <label className="block text-sm font-semibold mb-1">
              Location Name
            </label>
            <input
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Hours</label>
            <input
              value={locationHours}
              onChange={(e) => setLocationHours(e.target.value)}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Notes</label>
            <textarea
              value={locationNote}
              onChange={(e) => setLocationNote(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-cream-dark px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <button
            type="button"
            onClick={saveLocation}
            className="rounded-full bg-orange px-6 py-2.5 text-sm font-bold text-white hover:bg-orange-dark"
          >
            Save Location
          </button>
          {savedMsg && (
            <p className="text-sm text-green-700">{savedMsg}</p>
          )}
          <div className="pt-4 border-t border-cream-dark">
            <h3 className="font-semibold text-sm mb-2">Weekly Schedule</h3>
            <ul className="text-sm space-y-1 text-muted">
              {WEEKLY_SCHEDULE.map((d) => (
                <li key={d.day}>
                  <strong className="text-brand-black">{d.day}:</strong>{" "}
                  {d.location} ({d.hours})
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted">
              Edit schedule via Supabase or an admin form in production.
            </p>
          </div>
        </div>
      )}

      {tab === "orders" && (
        <div className="rounded-2xl bg-white border border-cream-dark p-8 text-center text-muted">
          <ClipboardList className="mx-auto h-10 w-10 mb-3 opacity-40" />
          <p className="font-medium text-brand-black">No live orders yet</p>
          <p className="text-sm mt-1 max-w-md mx-auto">
            When Square + Supabase are connected, incoming orders will appear
            here with status controls (Received → Preparing → Ready → Completed).
          </p>
        </div>
      )}

      {tab === "catering" && (
        <div className="rounded-2xl bg-white border border-cream-dark p-8 text-center text-muted">
          <p className="font-medium text-brand-black">Catering Requests</p>
          <p className="text-sm mt-1">
            Form submissions will list here once the catering API stores them in
            your database. Check the browser console for demo submissions.
          </p>
        </div>
      )}
    </div>
  );
}
