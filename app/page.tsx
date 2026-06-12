import Link from "next/link";
import { Check, Zap, Shield, Star, ArrowRight } from "lucide-react";

const templates = [
  {
    name: "Modern",
    preview: {
      name: "Sophie Martin",
      title: "Product Designer",
      company: "Studio Bright",
      email: "sophie@studiobright.com",
      phone: "+33 6 12 34 56 78",
      color: "#6366f1",
    },
  },
  {
    name: "Classic",
    preview: {
      name: "James Wilson",
      title: "Senior Developer",
      company: "TechCorp Inc.",
      email: "james@techcorp.com",
      phone: "+1 555 123 4567",
      color: "#0f172a",
    },
  },
  {
    name: "Minimal",
    preview: {
      name: "Lea Dupont",
      title: "Marketing Director",
      company: "GrowthLab",
      email: "lea@growthlab.io",
      phone: "+33 7 89 01 23 45",
      color: "#10b981",
    },
  },
];

function ModernPreview({ p }: { p: (typeof templates)[0]["preview"] }) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "16px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
      <table cellPadding={0} cellSpacing={0}>
        <tbody>
          <tr>
            <td style={{ paddingRight: "16px", borderRight: `3px solid ${p.color}`, verticalAlign: "middle" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: p.color, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: "18px" }}>
                {p.name.charAt(0)}
              </div>
            </td>
            <td style={{ paddingLeft: "16px", verticalAlign: "middle" }}>
              <div style={{ fontWeight: "700", fontSize: "15px", color: "#0f172a" }}>{p.name}</div>
              <div style={{ color: p.color, fontSize: "12px", marginTop: "2px" }}>{p.title} · {p.company}</div>
              <div style={{ marginTop: "6px", fontSize: "11px", color: "#64748b" }}>{p.email} · {p.phone}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function ClassicPreview({ p }: { p: (typeof templates)[1]["preview"] }) {
  return (
    <div style={{ fontFamily: "Georgia, serif", padding: "16px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
      <div style={{ fontWeight: "bold", fontSize: "15px", color: p.color }}>{p.name}</div>
      <div style={{ fontSize: "12px", color: "#475569", marginTop: "2px" }}>{p.title} | {p.company}</div>
      <div style={{ borderTop: `1px solid ${p.color}`, marginTop: "8px", paddingTop: "8px", fontSize: "11px", color: "#64748b" }}>
        <span>✉ {p.email}</span>
        <span style={{ marginLeft: "12px" }}>📞 {p.phone}</span>
      </div>
    </div>
  );
}

function MinimalPreview({ p }: { p: (typeof templates)[2]["preview"] }) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "16px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
      <div style={{ fontWeight: "600", fontSize: "14px", color: "#0f172a" }}>{p.name}</div>
      <div style={{ fontSize: "11px", color: p.color, marginTop: "2px" }}>{p.title}, {p.company}</div>
      <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>{p.email}</div>
    </div>
  );
}

export default function Home() {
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
          <div className="flex items-center gap-6">
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">Pricing</a>
            <Link href="/editor" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              Create Free →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <Star className="w-3.5 h-3.5 fill-indigo-500" />
          Trusted by 10,000+ professionals
        </div>
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Professional email signatures
          <br />
          <span className="text-indigo-600">in under 60 seconds.</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          Pick a template, fill in your details, copy the HTML — done. Works with Gmail, Outlook, Apple Mail and every other email client.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/editor" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
            Create My Signature <ArrowRight className="w-5 h-5" />
          </Link>
          <span className="text-sm text-gray-400">Free — no account required</span>
        </div>
      </section>

      {/* Template previews */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-2">Beautiful templates, ready to use</h2>
        <p className="text-center text-gray-500 mb-10">Choose from professionally designed templates. Premium users get access to all styles.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {templates.map((t, i) => (
            <div key={t.name} className="border border-gray-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-gray-900">{t.name}</span>
                {i > 0 && (
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">PRO</span>
                )}
              </div>
              {i === 0 && <ModernPreview p={t.preview} />}
              {i === 1 && <ClassicPreview p={t.preview} />}
              {i === 2 && <MinimalPreview p={t.preview} />}
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-center text-2xl font-bold text-gray-900 mb-12">Everything you need, nothing you don&apos;t</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Instant preview", desc: "See your signature update in real-time as you type. No guessing, no refreshing." },
              { icon: Shield, title: "Works everywhere", desc: "HTML output tested and compatible with Gmail, Outlook, Apple Mail, and 20+ email clients." },
              { icon: Check, title: "One-click copy", desc: "Copy your HTML signature with a single click. Paste directly into your email client settings." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-2">Simple pricing</h2>
        <p className="text-center text-gray-500 mb-12">Start free. Upgrade when you need more.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <div className="border border-gray-200 rounded-2xl p-8">
            <div className="text-lg font-bold text-gray-900 mb-1">Free</div>
            <div className="text-4xl font-extrabold text-gray-900 mb-1">€0</div>
            <div className="text-sm text-gray-400 mb-6">forever</div>
            <ul className="space-y-3 mb-8">
              {["1 template (Modern)", "All basic fields", "HTML copy/export", "Unlimited signatures"].map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <Link href="/editor" className="block text-center border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Get started free
            </Link>
          </div>
          <div className="border-2 border-indigo-600 rounded-2xl p-8 relative">
            <div className="absolute top-4 right-4 bg-indigo-600 text-white text-xs px-2 py-1 rounded-full font-medium">POPULAR</div>
            <div className="text-lg font-bold text-gray-900 mb-1">Pro</div>
            <div className="text-4xl font-extrabold text-gray-900 mb-1">€9<span className="text-lg font-normal text-gray-400">/mo</span></div>
            <div className="text-sm text-gray-400 mb-6">or €79/year</div>
            <ul className="space-y-3 mb-8">
              {["All 4 templates", "Custom colors & fonts", "Social media icons", "Banner/logo upload", "Remove branding", "Priority support"].map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-indigo-600 flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <Link href="/checkout" className="block text-center bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors">
              Start Pro — €9/mo
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: "Took me 2 minutes. My signature looks 10x more professional than before.", author: "Marc T., Freelance Developer" },
              { quote: "Finally a tool that just works. No sign-up, no fuss. I love it.", author: "Camille R., Marketing Manager" },
              { quote: "We use this for our entire team of 40 people. Worth every cent.", author: "Andres V., CEO at StartupLab" },
            ].map(({ quote, author }) => (
              <div key={author} className="bg-white rounded-2xl p-6 border border-gray-200">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">&ldquo;{quote}&rdquo;</p>
                <p className="text-xs text-gray-400 font-medium">{author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Ready to look more professional?</h2>
        <p className="text-gray-500 mb-8">Join thousands of professionals with a signature they&apos;re proud of.</p>
        <Link href="/editor" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
          Create My Signature — Free <ArrowRight className="w-5 h-5" />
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
            <a href="#" className="hover:text-gray-600">Privacy</a>
            <a href="#" className="hover:text-gray-600">Terms</a>
            <a href="mailto:hello@signaturepro.io" className="hover:text-gray-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
