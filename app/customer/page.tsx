import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingBlobs from "@/components/FloatingBlobs";
import CategoryMarquee from "@/components/CategoryMarquee";

export default function CustomerPage() {
  return (
    <main className="min-h-screen text-gray-900 overflow-x-hidden">
      <FloatingBlobs />
      <Navbar />

      {/* Hero */}
      <section className="text-center px-6 py-20 max-w-4xl mx-auto">
        <Reveal>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black">Customer App 👤</h2>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-8">
            Browse nearby shops for food &amp; cakes, gifts, flowers, kids&apos; picks, stationery,
            beauty essentials and seasonal specials — order in a few taps, tracked live.
          </p>
          <div className="mt-10">
            <a
              href="https://play.google.com/store/apps/details?id=com.shopal.customer"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-[#AD1457] text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:scale-105 transition-transform"
            >
              📲 Download Customer App
            </a>
          </div>
        </Reveal>
      </section>

      <CategoryMarquee />

      {/* Feature grid */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-8">
        {[
          {
            title: "🛍️ Everything Nearby",
            body: "Discover shops near you across every category — not just cakes — and order from more than one shop at once.",
            color: "text-purple-700",
          },
          {
            title: "🧾 Clear, Honest Billing",
            body: "Every order shows item price, delivery fee, platform fee and applicable GST as separate, itemised lines — never a hidden markup.",
            color: "text-blue-700",
          },
          {
            title: "🛵 Live Tracking",
            body: "Once a shop confirms and a rider picks up your order, track its journey in real time until it reaches you.",
            color: "text-orange-700",
          },
          {
            title: "🎁 Wallet Rewards",
            body: "Multi-item orders earn wallet credit automatically — redeem it on a future order before it expires.",
            color: "text-pink-700",
          },
        ].map((f) => (
          <Reveal key={f.title}>
            <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full hover:-translate-y-2 transition-transform">
              <h3 className={`text-2xl font-bold ${f.color}`}>{f.title}</h3>
              <p className="mt-4 text-gray-700 leading-8">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Safety */}
      <section className="bg-gradient-to-br from-[#AD1457] to-[#D81B60] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h3 className="text-4xl sm:text-5xl font-black text-center">Your Safety Matters</h3>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-white text-gray-900 rounded-3xl shadow-2xl p-8 sm:p-10 mt-12 leading-8 space-y-4">
              <p>
                🏅 Every food shop on Shopal is required to hold a valid <b>FSSAI</b> registration or licence
                before it can go live.
              </p>
              <p>
                💳 Payments are handled through a licensed, encrypted payment gateway — Shopal never sees or
                stores your card/UPI details.
              </p>
              <p>
                🔐 Your personal data is protected and never shared without consent.
              </p>
              <p className="text-[#AD1457] font-semibold">
                Shopal is a marketplace that connects you with independent shops and delivery partners — it
                does not itself prepare, stock or manufacture any product listed. Product quality, freshness
                and accuracy of an order is the responsibility of the shop that fulfilled it.
              </p>
              <p className="text-gray-600 text-sm">
                Reported issues are reviewed, and may lead to a warning or removal of a shop or delivery
                partner from the platform. See our{" "}
                <a href="/terms" className="underline hover:text-[#AD1457]">Terms</a> and{" "}
                <a href="/policy" className="underline hover:text-[#AD1457]">Privacy Policy</a> for full details.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
