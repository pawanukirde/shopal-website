import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingBlobs from "@/components/FloatingBlobs";

export default function AboutPage() {
  return (
    <main className="min-h-screen text-gray-900 overflow-x-hidden">
      <FloatingBlobs />
      <Navbar />

      {/* Hero */}
      <section className="text-center px-6 py-24 max-w-4xl mx-auto">
        <Reveal>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black">
            About <span className="text-[#AD1457]">Shopal</span>
          </h1>
          <p className="mt-8 text-xl text-gray-600 max-w-3xl mx-auto leading-8">
            Shopal is a local marketplace connecting customers with nearby shops — for food &amp; cakes,
            gifts, flowers, kids&apos; picks, stationery, beauty essentials and seasonal specials — and
            getting it all delivered fast.
          </p>
        </Reveal>
      </section>

      {/* Story Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">
        <Reveal>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full hover:-translate-y-2 transition-transform">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">🚀 Our Mission</h2>
            <p className="leading-8 text-gray-700">
              We help local shops — from bakeries to gift stores, florists to stationers — grow digitally,
              while helping customers discover and order from them in minutes.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full hover:-translate-y-2 transition-transform">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">🎉 Every Moment, Covered</h2>
            <p className="leading-8 text-gray-700">
              Birthdays, festivals, everyday essentials or a last-minute gift — Shopal brings your
              neighbourhood&apos;s shops to your doorstep, whatever the occasion.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Why Shopal */}
      <section className="bg-gradient-to-br from-[#AD1457] to-[#D81B60] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl font-black text-center">Why Choose Shopal?</h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {[
              { title: "⚡ Fast Ordering", body: "Find nearby shops instantly and order in minutes, across every category." },
              { title: "🏪 Supporting Local Shops", body: "We help local shop owners grow with digital tools, ads and real visibility." },
              { title: "🔐 Safe & Transparent", body: "Verified shops, secure payments and a clear, itemised bill on every order." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <div className="bg-white text-gray-900 rounded-3xl shadow-2xl p-8 h-full hover:scale-105 transition-transform">
                  <h3 className="text-2xl font-bold">{c.title}</h3>
                  <p className="mt-4 leading-8 text-gray-700">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision + Company */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-8">
        <Reveal>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-orange-700 mb-4">🌍 Our Vision</h2>
            <p className="leading-8 text-gray-700">
              To become India&apos;s most trusted neighbourhood marketplace — bringing every local shop,
              across every category, online with speed and honesty.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          {/* 🔧 founder: Ganga Kisan Enterprises mention #2 -- the company page */}
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-pink-700 mb-4">🏢 The Company</h2>
            <p className="leading-8 text-gray-700">
              Shopal is owned and operated by <span className="font-semibold text-gray-900">Ganga Kisan Enterprises</span>.
              We continuously improve the platform to build a better experience for customers,
              shop owners and delivery partners alike.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Download Apps */}
      <section className="text-center px-6 pb-24">
        <Reveal>
          <h2 className="text-4xl font-black">📱 Join Shopal Today</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">
            <Link href="/customer" className="bg-[#AD1457] text-white px-8 py-4 rounded-2xl shadow-xl font-semibold hover:scale-105 transition-transform">
              Customer App 👤
            </Link>
            <Link href="/shopkeeper" className="bg-gray-900 text-white px-8 py-4 rounded-2xl shadow-xl font-semibold hover:scale-105 transition-transform">
              Shopkeeper App 🏪
            </Link>
            <Link href="/delivery-partner" className="border-2 border-[#AD1457] text-[#AD1457] px-8 py-4 rounded-2xl font-semibold hover:bg-[#AD1457]/5 hover:scale-105 transition-transform">
              Delivery Partner 🛵
            </Link>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
