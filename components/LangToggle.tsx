"use client";

import { useLang } from "@/hooks/useLang";

export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 text-xs font-semibold">
      <button
        onClick={() => setLang("en")}
        className={`px-2 py-1 rounded-md transition-colors ${lang === "en" ? "bg-white text-gray-900 shadow" : "text-gray-500 hover:text-gray-700"}`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("fr")}
        className={`px-2 py-1 rounded-md transition-colors ${lang === "fr" ? "bg-white text-gray-900 shadow" : "text-gray-500 hover:text-gray-700"}`}
      >
        FR
      </button>
    </div>
  );
}
