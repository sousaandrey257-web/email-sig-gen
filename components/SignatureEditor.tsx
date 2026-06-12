"use client";

import { useState, useCallback } from "react";
import { Copy, Check, Download, Sparkles } from "lucide-react";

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
  name: "Your Name",
  title: "Your Title",
  company: "Your Company",
  email: "you@company.com",
  phone: "",
  website: "",
  linkedin: "",
  twitter: "",
  color: "#6366f1",
  template: "modern",
};

function generateModernHTML(d: SigData): string {
  const initial = d.name.charAt(0).toUpperCase();
  return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:13px;color:#0f172a;">
  <tr>
    <td style="padding-right:16px;border-right:3px solid ${d.color};vertical-align:middle;">
      <div style="width:52px;height:52px;border-radius:50%;background:${d.color};display:flex;align-items:center;justify-content:center;color:white;font-weight:bold;font-size:20px;text-align:center;line-height:52px;">${initial}</div>
    </td>
    <td style="padding-left:16px;vertical-align:middle;">
      <div style="font-weight:700;font-size:15px;color:#0f172a;">${d.name}</div>
      <div style="color:${d.color};font-size:12px;margin-top:2px;">${[d.title, d.company].filter(Boolean).join(" · ")}</div>
      <div style="margin-top:6px;font-size:11px;color:#64748b;">${[d.email, d.phone].filter(Boolean).join(" · ")}</div>
      ${d.website ? `<div style="margin-top:4px;font-size:11px;"><a href="${d.website}" style="color:${d.color};text-decoration:none;">${d.website.replace(/^https?:\/\//, "")}</a></div>` : ""}
      ${[d.linkedin, d.twitter].filter(Boolean).length > 0 ? `<div style="margin-top:6px;font-size:11px;color:#94a3b8;">${[d.linkedin && `<a href="${d.linkedin}" style="color:${d.color};text-decoration:none;">LinkedIn</a>`, d.twitter && `<a href="${d.twitter}" style="color:${d.color};text-decoration:none;">Twitter</a>`].filter(Boolean).join(" · ")}</div>` : ""}
    </td>
  </tr>
</table>`;
}

function generateClassicHTML(d: SigData): string {
  return `<table cellpadding="0" cellspacing="0" style="font-family:Georgia,serif;font-size:13px;">
  <tr>
    <td>
      <div style="font-weight:bold;font-size:16px;color:${d.color};">${d.name}</div>
      <div style="font-size:12px;color:#475569;margin-top:3px;">${[d.title, d.company].filter(Boolean).join(" | ")}</div>
      <div style="border-top:1px solid ${d.color};margin-top:10px;padding-top:10px;font-size:11px;color:#64748b;">
        ${d.email ? `<span>✉ ${d.email}</span>` : ""}
        ${d.phone ? `<span style="margin-left:16px;">📞 ${d.phone}</span>` : ""}
        ${d.website ? `<span style="margin-left:16px;">🌐 <a href="${d.website}" style="color:${d.color};text-decoration:none;">${d.website.replace(/^https?:\/\//, "")}</a></span>` : ""}
      </div>
      ${[d.linkedin, d.twitter].filter(Boolean).length > 0 ? `<div style="margin-top:6px;font-size:11px;">${[d.linkedin && `<a href="${d.linkedin}" style="color:${d.color};text-decoration:none;">LinkedIn</a>`, d.twitter && `<a href="${d.twitter}" style="color:${d.color};text-decoration:none;">Twitter</a>`].filter(Boolean).join(" · ")}</div>` : ""}
    </td>
  </tr>
</table>`;
}

function generateMinimalHTML(d: SigData): string {
  return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:13px;">
  <tr>
    <td style="border-left:2px solid ${d.color};padding-left:12px;">
      <div style="font-weight:600;font-size:14px;color:#0f172a;">${d.name}</div>
      ${d.title || d.company ? `<div style="font-size:12px;color:${d.color};margin-top:2px;">${[d.title, d.company].filter(Boolean).join(", ")}</div>` : ""}
      ${d.email ? `<div style="font-size:11px;color:#94a3b8;margin-top:4px;">${d.email}</div>` : ""}
      ${d.phone ? `<div style="font-size:11px;color:#94a3b8;">${d.phone}</div>` : ""}
    </td>
  </tr>
</table>`;
}

function generateBoldHTML(d: SigData): string {
  const initial = d.name.charAt(0).toUpperCase();
  return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:13px;background:#0f172a;border-radius:12px;padding:20px;">
  <tr>
    <td style="padding-right:16px;vertical-align:top;">
      <div style="width:60px;height:60px;border-radius:12px;background:${d.color};color:white;font-weight:bold;font-size:24px;text-align:center;line-height:60px;">${initial}</div>
    </td>
    <td style="vertical-align:top;">
      <div style="font-weight:800;font-size:18px;color:#ffffff;">${d.name}</div>
      <div style="font-size:12px;color:${d.color};margin-top:2px;font-weight:600;">${[d.title, d.company].filter(Boolean).join(" @ ")}</div>
      <div style="margin-top:8px;font-size:11px;color:#94a3b8;">${[d.email, d.phone].filter(Boolean).join(" · ")}</div>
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

  const update = useCallback((field: keyof SigData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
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

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-7xl mx-auto">
      {/* Left: Form */}
      <div className="w-full lg:w-96 flex-shrink-0 space-y-6">
        {/* Template picker */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Template</h3>
          <div className="grid grid-cols-2 gap-2">
            {TEMPLATES.map(t => {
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
                    <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">PRO</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Color picker */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Accent Color</h3>
          <div className="flex gap-2 flex-wrap">
            {COLORS.map(c => (
              <button
                key={c}
                onClick={() => update("color", c)}
                className="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
                style={{ background: c, borderColor: data.color === c ? "#6366f1" : "transparent", outline: data.color === c ? "2px solid #6366f1" : "none", outlineOffset: "2px" }}
              />
            ))}
            <input
              type="color"
              value={data.color}
              onChange={e => update("color", e.target.value)}
              className="w-8 h-8 rounded-full cursor-pointer border border-gray-200"
              title="Custom color"
            />
          </div>
        </div>

        {/* Fields */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
          <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Your Details</h3>
          {[
            { key: "name", label: "Full Name", placeholder: "Sophie Martin" },
            { key: "title", label: "Job Title", placeholder: "Product Designer" },
            { key: "company", label: "Company", placeholder: "Studio Bright" },
            { key: "email", label: "Email", placeholder: "sophie@company.com" },
            { key: "phone", label: "Phone", placeholder: "+33 6 12 34 56 78" },
            { key: "website", label: "Website", placeholder: "https://company.com" },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
              <input
                type="text"
                value={data[key as keyof SigData] as string}
                onChange={e => update(key as keyof SigData, e.target.value)}
                placeholder={placeholder}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          ))}
        </div>

        {/* Social links */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
          <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Social Links</h3>
          {[
            { key: "linkedin", label: "LinkedIn URL", placeholder: "https://linkedin.com/in/yourname" },
            { key: "twitter", label: "Twitter URL", placeholder: "https://twitter.com/yourhandle" },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
              <input
                type="text"
                value={data[key as keyof SigData] as string}
                onChange={e => update(key as keyof SigData, e.target.value)}
                placeholder={placeholder}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          ))}
        </div>

        {!isPro && (
          <a
            href="/checkout"
            className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <Sparkles className="w-4 h-4" />
            Unlock Pro — €9/mo
          </a>
        )}
      </div>

      {/* Right: Preview + Export */}
      <div className="flex-1 space-y-6">
        {/* Live preview */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Live Preview</h3>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">Updates as you type</span>
          </div>
          {/* Email chrome mock */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
            <div className="border-b border-gray-200 pb-3 mb-4">
              <div className="text-xs text-gray-400 mb-1">From: {data.email || "you@company.com"}</div>
              <div className="text-xs text-gray-400 mb-1">To: client@example.com</div>
              <div className="text-sm font-medium text-gray-700">Re: Our meeting next week</div>
            </div>
            <div className="text-sm text-gray-500 mb-4">
              <p>Hi Sarah,</p>
              <br />
              <p>Looking forward to our call on Thursday. Talk soon!</p>
              <br />
              <p>Best regards,</p>
            </div>
            <div dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        </div>

        {/* HTML output */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">HTML Code</h3>
            <div className="flex gap-2">
              <button
                onClick={downloadHTML}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              <button
                onClick={copyHTML}
                className={`flex items-center gap-1.5 px-4 py-1.5 text-sm rounded-lg font-medium transition-all ${
                  copied
                    ? "bg-green-600 text-white"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy HTML"}
              </button>
            </div>
          </div>
          <pre className="bg-gray-50 rounded-xl p-4 text-xs text-gray-600 overflow-auto max-h-48 font-mono leading-relaxed">
            {html}
          </pre>
        </div>

        {/* How to install */}
        <div className="bg-indigo-50 rounded-2xl border border-indigo-100 p-6">
          <h3 className="font-semibold text-indigo-900 mb-3">How to add to Gmail</h3>
          <ol className="space-y-2 text-sm text-indigo-800">
            <li className="flex gap-2"><span className="font-bold text-indigo-600">1.</span> Click &ldquo;Copy HTML&rdquo; above</li>
            <li className="flex gap-2"><span className="font-bold text-indigo-600">2.</span> Open Gmail → Settings → See all settings</li>
            <li className="flex gap-2"><span className="font-bold text-indigo-600">3.</span> Scroll to &ldquo;Signature&rdquo; → Create new</li>
            <li className="flex gap-2"><span className="font-bold text-indigo-600">4.</span> Switch to HTML mode and paste your signature</li>
            <li className="flex gap-2"><span className="font-bold text-indigo-600">5.</span> Save changes — done!</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
