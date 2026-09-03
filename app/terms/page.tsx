import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingBlobs from "@/components/FloatingBlobs";

export default function TermsPage() {
  return (
    <main className="min-h-screen text-gray-900 overflow-x-hidden">
      <FloatingBlobs />
      <Navbar />

      {/* Hero */}
      <section className="text-center px-6 py-20 max-w-4xl mx-auto">
        <Reveal>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black">Terms &amp; Conditions 📜</h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-8">
            Please read these Terms carefully before using Shopal&apos;s website or mobile applications.
          </p>
        </Reveal>
      </section>

      {/* Main Terms */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">
        <Reveal>
          {/* 🔧 founder: Ganga Kisan Enterprises mention #4 -- legal-entity
              disclosure, standard for a Terms page. Also generalized from
              "cake shops" to every category Shopal now covers. */}
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">📌 Platform Purpose</h2>
            <p className="leading-8 text-gray-700">
              Shopal is a digital marketplace operated by <span className="font-semibold">Ganga Kisan Enterprises</span>,
              connecting customers with nearby shops across food &amp; cakes, gifts, flowers, kids&apos; items,
              stationery, beauty essentials and seasonal specials. Shopal itself does not prepare, stock or
              manufacture any product listed.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">🏪 Shopkeeper Responsibility</h2>
            <p className="leading-8 text-gray-700">
              Shopkeepers are fully responsible for product quality, hygiene, freshness, pricing,
              preparation and accurate packaging of every order they confirm.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-orange-700 mb-4">🛵 Delivery Partner Responsibility</h2>
            <p className="leading-8 text-gray-700">
              Delivery partners are independent partners, not Shopal employees. They are responsible for
              picking up, handling and delivering orders safely, on time and with courtesy.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-red-600 mb-4">🚫 Prohibited Activity</h2>
            <ul className="space-y-2.5 leading-7 text-gray-700">
              <li>• Fake listings or copied photos</li>
              <li>• Misleading prices or descriptions</li>
              <li>• Expired or unsafe products</li>
              <li>• Fraudulent transactions</li>
              <li>• Harassment or abusive behaviour</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Safety Notice */}
      <section className="bg-gradient-to-br from-[#AD1457] to-[#D81B60] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl font-black">Important Notice</h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="bg-white text-gray-900 rounded-3xl p-8 sm:p-10 shadow-2xl mt-10 text-left leading-8">
              <p>Shopal is not directly responsible for disputes relating to:</p>
              <ul className="mt-4 space-y-2.5">
                <li>• Product quality or taste complaints</li>
                <li>• Delayed preparation by a shop</li>
                <li>• An incorrect product supplied</li>
                <li>• Damage caused after correct delivery</li>
              </ul>
              <p className="mt-6 text-[#AD1457] font-semibold">
                Such matters are first reviewed by our support team, and responsibility is assigned to the
                shop or delivery partner found at fault — reported disputes are actively investigated, not
                ignored.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Payments */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-8">
        <Reveal>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-green-700 mb-4">💳 Payments</h2>
            <p className="leading-8 text-gray-700">
              All payments are made through Shopal&apos;s secure, licensed payment gateway at checkout.
              Applicable GST and platform fees are shown as separate line items before you pay.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">🔐 User Accounts</h2>
            <p className="leading-8 text-gray-700">
              You must keep your login details secure. Any activity performed through your account is
              considered your responsibility.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Rights Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">
        <Reveal>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-orange-700 mb-4">🛡️ Platform Rights</h2>
            <p className="leading-8 text-gray-700">
              Shopal may suspend accounts, remove listings, update policies or restrict access where misuse
              or a violation of these Terms is detected.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">📅 Policy Updates</h2>
            <p className="leading-8 text-gray-700">
              These Terms may be updated from time to time. Continued use of Shopal after an update means
              you accept the latest version.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Contact */}
      <section className="text-center pb-20 px-6">
        <Reveal>
          <h2 className="text-4xl font-black text-[#AD1457]">📧 Need Help?</h2>
          <p className="mt-5 text-xl text-gray-700">shopal.admin@shopal.in</p>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
