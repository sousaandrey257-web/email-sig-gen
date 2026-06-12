"use client";

import Link from "next/link";
import { Check, Zap, Shield, Star, ArrowRight } from "lucide-react";
import { useLang } from "@/hooks/useLang";
import { translations } from "@/lib/i18n";
import LangToggle from "@/components/LangToggle";

const templatePreviews = [
  {
    name: "Sophie Martin",
    title: "Product Designer",
    company: "Studio Bright",
    email: "sophie@studiobright.com",
    color: "#6366f1",
  },
  {
    name: "James Wilson",
    title: "Senior Developer",
    company: "TechCorp Inc.",
    email: "james@techcorp.com",
    color: "#0f172a",
  },
  {
    name: "Lea Dupont",
    title: "Marketing Director",
    company: "GrowthLab",
    email: "lea@growthlab.io",
    color: "#10b981",
  },
];

function ModernPreview({ p }: { p: (typeof templatePreviews)[0] }) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "14px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
      <table cellPadding={0} cellSpacing={0}>
        <tbody>
          <tr>
            <td style={{ paddingRight: "14px", borderRight: `3px solid ${p.color}`, verticalAlign: "middle" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: p.color, color: "white", fontWeight: "bold", fontSize: "16px", textAlign: "center", lineHeight: "44px" }}>
                {p.name.charAt(0)}
              </div>
            </td>
            <td style={{ paddingLeft: "14px", verticalAlign: "middle" }}>
              <div style={{ fontWeight: 700, fontSize: "14px", color: "#0f172a" }}>{p.name}</div>
              <div style={{ color: p.color, fontSize: "11px", marginTop: "2px" }}>{p.title} · {p.company}</div>
              <div style={{ fontSize: "10px", color: "#64748b", marginTop: "4px" }}>{p.email}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function ClassicPreview({ p }: { p: (typeof templatePreviews)[1] }) {
  return (
    <div style={{ fontFamily: "Georgia, serif", padding: "14px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
      <div style={{ fontWeight: "bold", fontSize: "14px", color: p.color }}>{p.name}</div>
      <div style={{ fontSize: "11px", color: "#475569", marginTop: "2px" }}>{p.title} | {p.company}</div>
      <div style={{ borderTop: `1px solid ${p.color}`, marginTop: "8px", paddingTop: "8px", fontSize: "10px", color: "#64748b" }}>
        ✉ {p.email}
      </div>
    </div>
  );
}

function MinimalPreview({ p }: { p: (typeof templatePreviews)[2] }) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "14px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
      <div style={{ borderLeft: `2px solid ${p.color}`, paddingLeft: "10px" }}>
        <div style={{ fontWeight: 600, fontSize: "13px", color: "#0f172a" }}>{p.name}</div>
        <div style={{ fontSize: "11px", color: p.color, marginTop: "2px" }}>{p.title}, {p.company}</div>
        <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "3px" }}>{p.email}</div>
      </div>
    </div>
  );
}

const FEATURE_ICONS = [Zap, Shield, Check];

export default function HomeClient() {
  const { lang } = useLang();
  const T = translations[lang];

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">SignaturePro</span>
          </div>
          <div className="flex items-center gap-4">
            <LangToggle />
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 hidden sm:block">
              {T.nav.pricing}
            </a>
            <Link
              href="/editor"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
            >
              {T.nav.cta}
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          {T.hero.h1a}
          <br />
          <span className="text-indigo-600">{T.hero.h1b}</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          {T.hero.subtitle}
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="/editor"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            {T.hero.cta} <ArrowRight className="w-5 h-5" />
          </Link>
          <span className="text-sm text-gray-400">{T.hero.ctaSub}</span>
        </div>
      </section>

      {/* Templates */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-2">
          {T.templates.h2}
        </h2>
        <p className="text-center text-gray-500 mb-10">{T.templates.sub}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {templatePreviews.map((p, i) => (
            <div
              key={p.name}
              className="border border-gray-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-gray-900">
                  {["Modern", "Classic", "Minimal"][i]}
                </span>
                {i > 0 && (
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
                    {T.templates.pro}
                  </span>
                )}
              </div>
              {i === 0 && <ModernPreview p={p} />}
              {i === 1 && <ClassicPreview p={p} />}
              {i === 2 && <MinimalPreview p={p} />}
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-center text-2xl font-bold text-gray-900 mb-12">
            {T.features.h2}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {T.features.items.map((item, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <div key={item.title} className="text-center">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-2">
          {T.pricing.h2}
        </h2>
        <p className="text-center text-gray-500 mb-12">{T.pricing.sub}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Free */}
          <div className="border border-gray-200 rounded-2xl p-8">
            <div className="text-lg font-bold text-gray-900 mb-1">
              {T.pricing.free.name}
            </div>
            <div className="text-4xl font-extrabold text-gray-900 mb-1">€0</div>
            <div className="text-sm text-gray-400 mb-6">{T.pricing.free.period}</div>
            <ul className="space-y-3 mb-8">
              {T.pricing.free.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <Link
              href="/editor"
              className="block text-center border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              {T.pricing.free.cta}
            </Link>
          </div>
          {/* Pro */}
          <div className="border-2 border-indigo-600 rounded-2xl p-8 relative">
            <div className="absolute top-4 right-4 bg-indigo-600 text-white text-xs px-2 py-1 rounded-full font-medium">
              {T.pricing.pro.badge}
            </div>
            <div className="text-lg font-bold text-gray-900 mb-1">
              {T.pricing.pro.name}
            </div>
            <div className="text-4xl font-extrabold text-gray-900 mb-1">
              €9<span className="text-lg font-normal text-gray-400">/mo</span>
            </div>
            <div className="text-sm text-gray-400 mb-6">{T.pricing.pro.period}</div>
            <ul className="space-y-3 mb-8">
              {T.pricing.pro.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-indigo-600 flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <Link
              href="/checkout"
              className="block text-center bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
            >
              {T.pricing.pro.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
          {T.finalCta.h2}
        </h2>
        <p className="text-gray-500 mb-8">{T.finalCta.sub}</p>
        <Link
          href="/editor"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
        >
          {T.finalCta.button} <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-sm">SignaturePro</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-gray-600">{T.footer.privacy}</a>
            <a href="#" className="hover:text-gray-600">{T.footer.terms}</a>
            <a href="mailto:hello@signaturepro.io" className="hover:text-gray-600">
              {T.footer.contact}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
