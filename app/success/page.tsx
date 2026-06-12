import Link from "next/link";
import { CheckCircle, Zap } from "lucide-react";

export const metadata = {
  title: "Welcome to Pro — SignaturePro",
};

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-12 max-w-md w-full text-center shadow-sm">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">You&apos;re Pro now!</h1>
        <p className="text-gray-500 mb-8">
          Payment confirmed. All premium templates and features are now unlocked.
        </p>
        <Link
          href="/editor?pro=1"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
        >
          <Zap className="w-4 h-4" />
          Create my Pro signature
        </Link>
        <p className="text-xs text-gray-400 mt-6">
          A receipt has been sent to your email. Questions? Contact{" "}
          <a href="mailto:hello@signaturepro.io" className="text-indigo-600">hello@signaturepro.io</a>
        </p>
      </div>
    </div>
  );
}
