"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, Check, Lock, Star } from "lucide-react";

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const price = billing === "monthly" ? "€9" : "€79";
  const perMonth = billing === "monthly" ? "€9/mo" : "€6.58/mo";

  const handleCheckout = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ billing }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-gray-900">SignaturePro</span>
          </Link>
          <Link href="/editor" className="text-sm text-gray-500 hover:text-gray-900">← Back to editor</Link>
        </div>
      </nav>

      <main className="max-w-md mx-auto px-6 py-16">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Star className="w-3.5 h-3.5 fill-amber-500" />
            Pro Plan
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Upgrade to Pro</h1>
          <p className="text-gray-500">Unlock all templates and premium features.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          {/* Billing toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => setBilling("monthly")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${billing === "monthly" ? "bg-white shadow text-gray-900" : "text-gray-500"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("yearly")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${billing === "yearly" ? "bg-white shadow text-gray-900" : "text-gray-500"}`}
            >
              Yearly <span className="text-green-600 font-bold">−27%</span>
            </button>
          </div>

          {/* Price display */}
          <div className="text-center mb-6">
            <div className="text-5xl font-extrabold text-gray-900">{price}</div>
            <div className="text-gray-400 text-sm mt-1">
              {billing === "yearly" ? `${perMonth} · billed annually` : "per month"}
            </div>
          </div>

          {/* Features */}
          <ul className="space-y-3 mb-8">
            {[
              "All 4 premium templates",
              "Custom accent colors",
              "Social media links",
              "Website link",
              "Remove SignaturePro branding",
              "Priority email support",
              "All future templates included",
            ].map(f => (
              <li key={f} className="flex items-center gap-3 text-sm text-gray-700">
                <Check className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-semibold text-base hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Redirecting to payment…" : `Start Pro — ${price}`}
          </button>

          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
            <Lock className="w-3 h-3" />
            Secure payment via Stripe · Cancel anytime
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Questions? Email us at{" "}
          <a href="mailto:hello@signaturepro.io" className="text-indigo-600 hover:underline">
            hello@signaturepro.io
          </a>
        </p>
      </main>
    </div>
  );
}
