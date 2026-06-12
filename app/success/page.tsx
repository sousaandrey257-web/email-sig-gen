"use client";

import Link from "next/link";
import { CheckCircle, Zap } from "lucide-react";
import { useLang } from "@/hooks/useLang";
import { translations } from "@/lib/i18n";
import LangToggle from "@/components/LangToggle";

export default function SuccessPage() {
  const { lang } = useLang();
  const T = translations[lang].success;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-gray-900">SignaturePro</span>
          </Link>
          <LangToggle />
        </div>
      </nav>

      <div className="flex flex-col items-center justify-center px-6 py-24">
        <div className="bg-white rounded-2xl border border-gray-200 p-12 max-w-md w-full text-center shadow-sm">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2">{T.title}</h1>
          <p className="text-gray-500 mb-8">{T.desc}</p>
          <Link
            href="/editor?pro=1"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
          >
            <Zap className="w-4 h-4" />
            {T.cta}
          </Link>
          <p className="text-xs text-gray-400 mt-6">
            {T.receipt}{" "}
            <a href="mailto:hello@signaturepro.io" className="text-indigo-600">
              hello@signaturepro.io
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
