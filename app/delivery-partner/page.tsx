import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingBlobs from "@/components/FloatingBlobs";

// 🔧 founder: "Delivery Partner app" had no page on the website at all --
// only Customer and Shopkeeper existed, even though it's one of the 3 real
// apps (com.shopal.delivery).
export default function DeliveryPartnerPage() {
  return (
    <main className="min-h-screen text-gray-900 overflow-x-hidden">
      <FloatingBlobs />
      <Navbar />

      {/* Hero */}
      <section className="text-center px-6 py-20 max-w-4xl mx-auto">
        <Reveal>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black">Delivery Partner 🛵</h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-8">
            Ride for Shopal — get nearby delivery requests, earn per delivery plus tips, and work on your
            own schedule.
          </p>
          <div className="mt-10">
            <a
              href="https://play.google.com/store/apps/details?id=com.shopal.delivery"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-[#AD1457] text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:scale-105 transition-transform"
            >
              📲 Download Delivery Partner App
            </a>
          </div>
        </Reveal>
      </section>

      {/* Features */}
      <section className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 sm:px-10 md:px-16 pb-20 max-w-6xl mx-auto">
        {[
          { title: "📍 Nearby Requests Only", body: "You're only rung for deliveries close to you — no long, unfair rides across the city." },
          { title: "⚖️ Fair, Rotating Dispatch", body: "New orders go to whoever has completed the fewest deliveries in your area first, so requests are shared fairly." },
          { title: "💰 Earnings + Tips", body: "See your delivery fee and any customer tips broken down clearly in your Earnings tab." },
          { title: "🗺️ Live Navigation", body: "Turn-by-turn directions to the shop and then to the customer, right in the app." },
          { title: "⭐ Ratings That Matter", body: "Build your rating with every delivery — it's visible on your own profile and history." },
          { title: "🕒 Work Your Hours", body: "Go online and offline whenever suits you — there's no fixed shift." },
        ].map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.08}>
            <div className="bg-white p-7 rounded-3xl shadow-lg shadow-pink-100 h-full hover:-translate-y-2 transition-transform">
              <h3 className="text-xl font-bold">{f.title}</h3>
              <p className="mt-3 text-gray-600 leading-7 text-sm">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* How to join */}
      <section className="bg-gradient-to-br from-[#AD1457] to-[#D81B60] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl font-black">Getting Started</h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8 mt-14 text-left">
            {[
              { n: "01", title: "Sign up & verify", body: "Download the app and complete a quick verification before you can go online." },
              { n: "02", title: "Go online nearby", body: "Turn on availability and start receiving requests near your current location." },
              { n: "03", title: "Deliver & earn", body: "Accept a request, pick up from the shop, deliver, and see your earnings update instantly." },
            ].map((s) => (
              <Reveal key={s.n} delay={0.08}>
                <div className="bg-white text-gray-900 rounded-3xl shadow-2xl p-7 h-full">
                  <span className="text-4xl font-black text-[#AD1457]/20">{s.n}</span>
                  <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-gray-600 leading-7 text-sm">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
