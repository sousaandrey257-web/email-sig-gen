"use client";

import { useState, useCallback } from "react";
import { Copy, Check, Download, Sparkles } from "lucide-react";
import { useLang } from "@/hooks/useLang";
import { translations } from "@/lib/i18n";
import LangToggle from "@/components/LangToggle";
import Link from "next/link";
import { Zap } from "lucide-react";

export type SigData = {
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  twitter: string;
  color: string;
  template: "modern" | "classic" | "minimal" | "bold";
};

const defaultData: SigData = {
  name: "",
  title: "",
  company: "",
  email: "",
  phone: "",
  website: "",
  linkedin: "",
  twitter: "",
  color: "#6366f1",
  template: "modern",
};

function generateModernHTML(d: SigData): string {
  const initial = d.name ? d.name.charAt(0).toUpperCase() : "?";
  const info = [d.title, d.company].filter(Boolean).join(" · ");
  const contact = [d.email, d.phone].filter(Boolean).join(" · ");
  const socials = [
    d.linkedin && `<a href="${d.linkedin}" style="color:${d.color};text-decoration:none;">LinkedIn</a>`,
    d.twitter && `<a href="${d.twitter}" style="color:${d.color};text-decoration:none;">Twitter</a>`,
  ].filter(Boolean).join(" · ");

  return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:13px;color:#0f172a;">
  <tr>
    <td style="padding-right:16px;border-right:3px solid ${d.color};vertical-align:middle;">
      <div style="width:52px;height:52px;border-radius:50%;background:${d.color};color:#ffffff;font-weight:700;font-size:20px;text-align:center;line-height:52px;">${initial}</div>
    </td>
    <td style="padding-left:16px;vertical-align:middle;">
      ${d.name ? `<div style="font-weight:700;font-size:15px;color:#0f172a;">${d.name}</div>` : ""}
      ${info ? `<div style="color:${d.color};font-size:12px;margin-top:2px;">${info}</div>` : ""}
      ${contact ? `<div style="margin-top:6px;font-size:11px;color:#64748b;">${contact}</div>` : ""}
      ${d.website ? `<div style="margin-top:4px;font-size:11px;"><a href="${d.website}" style="color:${d.color};text-decoration:none;">${d.website.replace(/^https?:\/\//, "")}</a></div>` : ""}
      ${socials ? `<div style="margin-top:6px;font-size:11px;">${socials}</div>` : ""}
    </td>
  </tr>
</table>`;
}

function generateClassicHTML(d: SigData): string {
  const info = [d.title, d.company].filter(Boolean).join(" | ");
  const socials = [
    d.linkedin && `<a href="${d.linkedin}" style="color:${d.color};text-decoration:none;">LinkedIn</a>`,
    d.twitter && `<a href="${d.twitter}" style="color:${d.color};text-decoration:none;">Twitter</a>`,
  ].filter(Boolean).join(" · ");

  return `<table cellpadding="0" cellspacing="0" style="font-family:Georgia,serif;font-size:13px;">
  <tr>
    <td>
      ${d.name ? `<div style="font-weight:700;font-size:16px;color:${d.color};">${d.name}</div>` : ""}
      ${info ? `<div style="font-size:12px;color:#475569;margin-top:3px;">${info}</div>` : ""}
      <div style="border-top:1px solid ${d.color};margin-top:10px;padding-top:10px;font-size:11px;color:#64748b;">
        ${d.email ? `<span>&#9993; ${d.email}</span>` : ""}
        ${d.phone ? `<span style="margin-left:16px;">&#128222; ${d.phone}</span>` : ""}
        ${d.website ? `<span style="margin-left:16px;">&#127758; <a href="${d.website}" style="color:${d.color};text-decoration:none;">${d.website.replace(/^https?:\/\//, "")}</a></span>` : ""}
      </div>
      ${socials ? `<div style="margin-top:6px;font-size:11px;">${socials}</div>` : ""}
    </td>
  </tr>
</table>`;
}

function generateMinimalHTML(d: SigData): string {
  const info = [d.title, d.company].filter(Boolean).join(", ");
  return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:13px;">
  <tr>
    <td style="border-left:2px solid ${d.color};padding-left:12px;">
      ${d.name ? `<div style="font-weight:600;font-size:14px;color:#0f172a;">${d.name}</div>` : ""}
      ${info ? `<div style="font-size:12px;color:${d.color};margin-top:2px;">${info}</div>` : ""}
      ${d.email ? `<div style="font-size:11px;color:#94a3b8;margin-top:4px;">${d.email}</div>` : ""}
      ${d.phone ? `<div style="font-size:11px;color:#94a3b8;">${d.phone}</div>` : ""}
    </td>
  </tr>
</table>`;
}

function generateBoldHTML(d: SigData): string {
  const initial = d.name ? d.name.charAt(0).toUpperCase() : "?";
  const info = [d.title, d.company].filter(Boolean).join(" @ ");
  const contact = [d.email, d.phone].filter(Boolean).join(" · ");

  return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;background:#0f172a;border-radius:12px;padding:20px;">
  <tr>
    <td style="padding-right:16px;vertical-align:top;">
      <div style="width:60px;height:60px;border-radius:12px;background:${d.color};color:#ffffff;font-weight:800;font-size:24px;text-align:center;line-height:60px;">${initial}</div>
    </td>
    <td style="vertical-align:top;">
      ${d.name ? `<div style="font-weight:800;font-size:18px;color:#ffffff;">${d.name}</div>` : ""}
      ${info ? `<div style="font-size:12px;color:${d.color};margin-top:2px;font-weight:600;">${info}</div>` : ""}
      ${contact ? `<div style="margin-top:8px;font-size:11px;color:#94a3b8;">${contact}</div>` : ""}
      ${d.website ? `<div style="margin-top:4px;font-size:11px;"><a href="${d.website}" style="color:${d.color};text-decoration:none;font-weight:600;">${d.website.replace(/^https?:\/\//, "")}</a></div>` : ""}
    </td>
  </tr>
</table>`;
}

export function generateHTML(d: SigData): string {
  switch (d.template) {
    case "classic": return generateClassicHTML(d);
    case "minimal": return generateMinimalHTML(d);
    case "bold": return generateBoldHTML(d);
    default: return generateModernHTML(d);
  }
}

const TEMPLATES = [
  { id: "modern", label: "Modern", free: true },
  { id: "classic", label: "Classic", free: false },
  { id: "minimal", label: "Minimal", free: false },
  { id: "bold", label: "Bold", free: false },
] as const;

const COLORS = ["#6366f1", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#0f172a", "#374151"];

export default function SignatureEditor({ isPro = false }: { isPro?: boolean }) {
  const [data, setData] = useState<SigData>(defaultData);
  const [copied, setCopied] = useState(false);
  const { lang } = useLang();
  const T = translations[lang].editor;

  const update = useCallback((field: keyof SigData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const html = generateHTML(data);

  const copyHTML = async () => {
    await navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadHTML = () => {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "email-signature.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  const fields: { key: keyof SigData; label: string; placeholder: string }[] = [
    { key: "name", ...T.fields.name },
    { key: "title", ...T.fields.jobTitle },
    { key: "company", ...T.fields.company },
    { key: "email", ...T.fields.email },
    { key: "phone", ...T.fields.phone },
    { key: "website", ...T.fields.website },
  ];

  const socialFields: { key: keyof SigData; label: string; placeholder: string }[] = [
    { key: "linkedin", ...T.fields.linkedin },
    { key: "twitter", ...T.fields.twitter },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-gray-900">SignaturePro</span>
          </Link>
          <div className="flex items-center gap-3">
            <LangToggle />
            <Link
              href="/checkout"
              className="text-sm bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              {translations[lang].nav.upgradePro}
            </Link>
          </div>
        </div>
      </nav>

      <main className="px-6 py-10">
        <div className="max-w-7xl mx-auto mb-8">
          <h1 className="text-2xl font-bold text-gray-900">{T.title}</h1>
          <p className="text-gray-500 mt-1">{T.subtitle}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 w-full max-w-7xl mx-auto">
          {/* Left: Form */}
          <div className="w-full lg:w-96 flex-shrink-0 space-y-6">
            {/* Template picker */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">
                {T.templateLabel}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {TEMPLATES.map((t) => {
                  const locked = !t.free && !isPro;
                  const active = data.template === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => !locked && update("template", t.id)}
                      className={`relative flex items-center justify-center py-2.5 rounded-xl text-sm font-medium border transition-all ${
                        active
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                          : locked
                          ? "border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50"
                          : "border-gray-200 text-gray-700 hover:border-indigo-300"
                      }`}
                    >
                      {t.label}
                      {locked && (
                        <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                          PRO
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color picker */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">
                {T.colorLabel}
              </h3>
              <div className="flex gap-2 flex-wrap items-center">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => update("color", c)}
                    className="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 flex-shrink-0"
                    style={{
                      background: c,
                      borderColor: "transparent",
                      outline: data.color === c ? `2px solid ${c}` : "none",
                      outlineOffset: "2px",
                    }}
                    aria-label={c}
                  />
                ))}
                <input
                  type="color"
                  value={data.color}
                  onChange={(e) => update("color", e.target.value)}
                  className="w-8 h-8 rounded-full cursor-pointer border border-gray-200 p-0"
                  title="Custom color"
                />
              </div>
            </div>

            {/* Details */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                {T.detailsLabel}
              </h3>
              {fields.map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    {label}
                  </label>
                  <input
                    type="text"
                    value={data[key] as string}
                    onChange={(e) => update(key, e.target.value)}
                    placeholder={placeholder}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                {T.socialLabel}
              </h3>
              {socialFields.map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    {label}
                  </label>
                  <input
                    type="text"
                    value={data[key] as string}
                    onChange={(e) => update(key, e.target.value)}
                    placeholder={placeholder}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              ))}
            </div>

            {!isPro && (
              <Link
                href="/checkout"
                className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <Sparkles className="w-4 h-4" />
                {T.unlockPro}
              </Link>
            )}
          </div>

          {/* Right: Preview + Export */}
          <div className="flex-1 space-y-6">
            {/* Live preview */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{T.previewTitle}</h3>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                  {T.previewBadge}
                </span>
              </div>
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                <div className="border-b border-gray-200 pb-3 mb-4">
                  <div className="text-xs text-gray-400 mb-1">
                    {T.emailMock.to}
                  </div>
                  <div className="text-sm font-medium text-gray-700">
                    {T.emailMock.subject}
                  </div>
                </div>
                <div className="text-sm text-gray-500 mb-4 space-y-2">
                  {T.emailMock.body.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
                <div dangerouslySetInnerHTML={{ __html: html }} />
              </div>
            </div>

            {/* HTML output */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{T.htmlTitle}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={downloadHTML}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    {T.download}
                  </button>
                  <button
                    onClick={copyHTML}
                    className={`flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-lg font-medium transition-all ${
                      copied
                        ? "bg-green-600 text-white"
                        : "bg-indigo-600 text-white hover:bg-indigo-700"
                    }`}
                  >
                    {copied ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    {copied ? T.copied : T.copyHtml}
                  </button>
                </div>
              </div>
              <pre className="bg-gray-50 rounded-xl p-4 text-xs text-gray-600 overflow-auto max-h-48 font-mono leading-relaxed whitespace-pre-wrap break-all">
                {html}
              </pre>
            </div>

            {/* How to install */}
            <div className="bg-indigo-50 rounded-2xl border border-indigo-100 p-6">
              <h3 className="font-semibold text-indigo-900 mb-3">{T.howToTitle}</h3>
              <ol className="space-y-2 text-sm text-indigo-800">
                {T.howToSteps.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-bold text-indigo-600 flex-shrink-0">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
