import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { CATEGORIES } from "@/components/categories";
import PhoneMockup from "@/components/PhoneMockup";
import FloatingBlobs from "@/components/FloatingBlobs";
import CategoryMarquee from "@/components/CategoryMarquee";

const FEATURES = [
  {
    emoji: "🛍️",
    title: "One App, Every Category",
    body: "Food & cakes, gifts, flowers, kids' picks, stationery, beauty essentials and seasonal specials — all from shops near you, in one place.",
  },
  {
    emoji: "🧾",
    title: "Transparent Pricing",
    body: "Every order shows a real, itemised breakdown — delivery fee, platform fee and applicable GST — clearly, before you pay.",
  },
  {
    emoji: "🛵",
    title: "Live Delivery Tracking",
    body: "Once a rider picks up your order, follow it in real time until it reaches your door.",
  },
  {
    emoji: "💳",
    title: "Secure Payments",
    body: "Payments are processed through a licensed, encrypted payment gateway — never handled in the open.",
  },
  {
    emoji: "🎁",
    title: "Wallet Rewards",
    body: "Earn wallet credit on multi-item orders and redeem it on what you order next.",
  },
  {
    emoji: "⭐",
    title: "Verified Shops & Riders",
    body: "Every shop and delivery partner is verified before they can go live on Shopal.",
  },
];

const STEPS = [
  { n: "01", title: "Browse nearby", body: "See real shops around you, across every category, sorted by distance." },
  { n: "02", title: "Order & pay securely", body: "Add items from one or more shops, review the full breakdown, and pay safely." },
  { n: "03", title: "Track it live", body: "Watch your order move from the shop to your door, in real time." },
];

export default function Home() {
  return (
    <main className="min-h-screen text-gray-900 overflow-x-hidden">
      <FloatingBlobs />
      <Navbar />

      {/* HERO */}
      <section className="grid md:grid-cols-2 gap-14 items-center px-6 sm:px-10 md:px-16 py-16 md:py-24 max-w-7xl mx-auto">
        <Reveal>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#AD1457]/10 text-[#AD1457] text-xs font-bold tracking-wide uppercase">
            Food • Gifts • Flowers • Kids • Stationery • Beauty • Seasonal
          </span>

          <h2 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-black leading-[1.05] tracking-tight">
            Your neighbourhood,
            <br />
            <span className="text-[#AD1457]">delivered.</span>
          </h2>

          <p className="mt-7 text-lg sm:text-xl text-gray-600 leading-8 max-w-xl">
            Shopal connects you with trusted local shops for cakes &amp; food, gifts, flowers, kids&apos; picks,
            stationery, beauty essentials and seasonal specials — ordered in minutes, tracked live to your door.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://play.google.com/store/apps/details?id=com.shopal.customer"
              target="_blank"
              rel="noreferrer"
              className="bg-[#AD1457] text-white px-8 py-4 rounded-2xl shadow-xl shadow-[#AD1457]/25 font-semibold hover:scale-105 hover:-translate-y-0.5 transition-transform"
            >
              📲 Download the App
            </a>
            <Link
              href="/shopkeeper"
              className="border-2 border-[#AD1457] text-[#AD1457] px-8 py-4 rounded-2xl font-semibold hover:bg-[#AD1457]/5 hover:scale-105 transition-transform"
            >
              🏪 List Your Shop
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {["Multi-Category", "Real-Time Tracking", "GST-Compliant Billing", "Verified Shops"].map((b) => (
              <span key={b} className="text-xs font-semibold px-3.5 py-2 rounded-full bg-white shadow-sm border border-pink-100 text-gray-700">
                {b}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <PhoneMockup />
        </Reveal>
      </section>

      {/* CATEGORY MARQUEE */}
      <CategoryMarquee />

      {/* HOW IT WORKS */}
      <section className="px-6 sm:px-10 md:px-16 py-24 max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h3 className="text-4xl sm:text-5xl font-black">How Shopal works</h3>
          <p className="mt-4 text-gray-600 text-lg">Three steps, from browsing to your doorstep.</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full hover:-translate-y-2 transition-transform">
                <span className="text-5xl font-black text-[#AD1457]/15">{s.n}</span>
                <h4 className="mt-3 text-2xl font-bold">{s.title}</h4>
                <p className="mt-3 text-gray-600 leading-7">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 sm:px-10 md:px-16 pb-24 max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h3 className="text-4xl sm:text-5xl font-black">Built to be trusted</h3>
          <p className="mt-4 text-gray-600 text-lg">Not just fast — honest, transparent and secure.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.1}>
              <div className="bg-white p-7 rounded-3xl shadow-md shadow-pink-100/60 border border-pink-50 h-full hover:-translate-y-1.5 hover:shadow-xl transition-all">
                <span className="text-4xl">{f.emoji}</span>
                <h4 className="mt-4 text-xl font-bold">{f.title}</h4>
                <p className="mt-2.5 text-gray-600 leading-7 text-sm">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* THE ECOSYSTEM */}
      <section className="bg-gradient-to-br from-[#AD1457] to-[#D81B60] text-white py-24 px-6 sm:px-10 md:px-16">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h3 className="text-4xl sm:text-5xl font-black">Three apps, one ecosystem</h3>
          <p className="mt-4 text-white/80 text-lg">Whichever side of Shopal you&apos;re on, there&apos;s an app for you.</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
          {[
            { emoji: "👤", title: "Customer", body: "Order from every category, track it live, pay securely.", href: "/customer", cta: "For customers →" },
            { emoji: "🏪", title: "Shopkeeper", body: "List your products, manage orders, grow with ads & offers.", href: "/shopkeeper", cta: "For shop owners →" },
            { emoji: "🛵", title: "Delivery Partner", body: "Get fair, nearby delivery requests and earn on your schedule.", href: "/delivery-partner", cta: "For riders →" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.12}>
              <Link
                href={c.href}
                className="block bg-white text-gray-900 rounded-3xl shadow-2xl p-8 h-full hover:-translate-y-2 hover:scale-[1.02] transition-transform"
              >
                <span className="text-5xl">{c.emoji}</span>
                <h4 className="mt-4 text-2xl font-bold">{c.title}</h4>
                <p className="mt-3 text-gray-600 leading-7">{c.body}</p>
                <span className="mt-5 inline-block text-[#AD1457] font-semibold">{c.cta}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
