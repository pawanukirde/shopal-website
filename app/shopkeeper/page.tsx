import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingBlobs from "@/components/FloatingBlobs";

export default function ShopkeeperPage() {
  return (
    <main className="min-h-screen text-gray-900 overflow-x-hidden">
      <FloatingBlobs />
      <Navbar />

      {/* Hero */}
      <section className="text-center px-6 py-20 max-w-4xl mx-auto">
        <Reveal>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black">Shopkeeper App 🏪</h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-8">
            List your shop — any category, not just cakes — receive nearby orders, and grow your business
            with Shopal.
          </p>
          <div className="mt-10">
            <a
              href="https://play.google.com/store/apps/details?id=com.shopal.shopkeeper"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-[#AD1457] text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:scale-105 transition-transform"
            >
              📲 Download Shopkeeper App
            </a>
          </div>
        </Reveal>
      </section>

      {/* Features */}
      <section className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 sm:px-10 md:px-16 pb-20 max-w-6xl mx-auto">
        {[
          { title: "🛍️ List Any Category", body: "Cakes & food, gifts, flowers, kids' items, stationery, beauty essentials or seasonal specials — list what you sell." },
          { title: "📦 Manage Orders Live", body: "Receive orders in real time, mark items available, and confirm or reject before a customer pays." },
          { title: "📈 Grow With Ads", body: "Boost visibility with in-app ads and offer posts, and build trust through customer reviews." },
        ].map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08}>
            <div className="bg-white p-7 rounded-3xl shadow-lg shadow-pink-100 h-full hover:-translate-y-2 transition-transform">
              <h3 className="text-xl font-bold">{f.title}</h3>
              <p className="mt-3 text-gray-600 leading-7">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Terms Section */}
      <section className="bg-gradient-to-br from-purple-600 to-[#AD1457] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl font-black text-center">Shopkeeper Basics</h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8 mt-14">
            <Reveal>
              <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl h-full">
                <h3 className="text-2xl font-bold text-purple-700">📸 Product Listing</h3>
                <p className="mt-4 leading-8">
                  Upload clear, genuine photos of your own products. Fake or copied images aren&apos;t
                  allowed. Mark an item unavailable the moment you&apos;re out of stock.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              {/* 🔧 founder: FSSAI is a FOOD safety licence -- was shown as a
                  blanket requirement for every shopkeeper; now scoped to food
                  shops only, matching how the app itself applies it. */}
              <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl h-full">
                <h3 className="text-2xl font-bold text-green-700">🏅 FSSAI (Food Shops)</h3>
                <p className="mt-4 leading-8">
                  If you sell food or bakery items, a valid FSSAI registration or licence is mandatory
                  before you can go live. Non-food shops don&apos;t need one to list on Shopal.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl h-full">
                <h3 className="text-2xl font-bold text-orange-700">🚚 Delivery</h3>
                <p className="mt-4 leading-8">
                  Once you confirm an order, a Shopal delivery partner picks it up and delivers it — hand
                  over exactly what was ordered, packed and ready on time.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl h-full">
                <h3 className="text-2xl font-bold text-blue-700">⭐ Reviews</h3>
                <p className="mt-4 leading-8">
                  Good service earns genuine customer reviews — ratings directly improve how often you&apos;re
                  shown to nearby customers.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Payments Section -- corrected */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-4xl sm:text-5xl font-black text-center text-[#AD1457]">Payments &amp; Payouts</h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          <Reveal>
            {/* 🔧 founder: old copy said "Collect payments directly via
                UPI/QR/cash, Shopal is not responsible for failed
                transactions" -- factually wrong for years now. Customer
                payment actually goes through Shopal's own payment gateway,
                not shop-collected cash/UPI. */}
            <div className="bg-white p-8 rounded-3xl shadow-lg shadow-pink-100 h-full">
              <h3 className="text-2xl font-bold text-[#AD1457]">💳 How Payment Works</h3>
              <p className="mt-4 leading-8 text-gray-700">
                Customers pay online through Shopal&apos;s secure payment gateway at checkout — you don&apos;t
                collect cash or UPI directly on the order. Your share, minus Shopal&apos;s commission, is
                settled to you.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="bg-white p-8 rounded-3xl shadow-lg shadow-pink-100 h-full">
              <h3 className="text-2xl font-bold text-gray-900">🧾 GST, Simplified</h3>
              <p className="mt-4 leading-8 text-gray-700">
                For food orders, Shopal handles the applicable GST directly as the platform. For other
                categories, your own pricing and GST registration apply as usual — Shopal just collects the
                small marketplace tax (TCS) the law requires.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Platform Role */}
      <section className="py-20 px-6 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl font-black text-center">Platform Role</h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8 mt-14">
            <Reveal>
              <div className="bg-white p-8 rounded-3xl shadow-lg shadow-pink-100 h-full">
                <h3 className="text-2xl font-bold text-[#AD1457]">📌 What We Do</h3>
                <p className="mt-4 leading-8 text-gray-700">
                  Shopal connects you with nearby customers and arranges delivery through our own riders.
                  We don&apos;t prepare, stock or pack your products for you.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="bg-white p-8 rounded-3xl shadow-lg shadow-pink-100 h-full">
                <h3 className="text-2xl font-bold text-orange-700">⚠️ Quality &amp; Responsibility</h3>
                <p className="mt-4 leading-8 text-gray-700">
                  Product quality, freshness and accuracy remain your responsibility as the seller. By
                  listing on Shopal, you agree to our full{" "}
                  <a href="/terms" className="underline hover:text-[#AD1457]">Terms &amp; Conditions</a>.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
