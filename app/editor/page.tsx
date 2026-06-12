import Link from "next/link";
import { Zap } from "lucide-react";
import SignatureEditor from "@/components/SignatureEditor";

export const metadata = {
  title: "Signature Editor — SignaturePro",
  description: "Create your professional email signature for free.",
};

export default function EditorPage() {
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
          <Link
            href="/checkout"
            className="text-sm bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Upgrade to Pro →
          </Link>
        </div>
      </nav>

      <main className="px-6 py-10">
        <div className="max-w-7xl mx-auto mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Signature Editor</h1>
          <p className="text-gray-500 mt-1">Fill in your details on the left, preview on the right, then copy the HTML.</p>
        </div>
        <SignatureEditor isPro={false} />
      </main>
    </div>
  );
}
