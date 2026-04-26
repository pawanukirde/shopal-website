// app/terms/page.tsx

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50 text-gray-900">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md px-8 py-5 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-red-600 animate-pulse">
          Shopal 📜
        </h1>

        <div className="flex gap-4 text-sm md:text-base font-semibold">
          <a href="/" className="hover:text-red-500 transition">Home</a>
          <a href="/shopkeeper" className="hover:text-red-500 transition">Shopkeeper</a>
          <a href="/customer" className="hover:text-red-500 transition">Customer</a>
          <a href="/policy" className="hover:text-red-500 transition">Policy</a>
          <a href="/contact" className="hover:text-red-500 transition">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center px-6 py-20">
        <h1 className="text-6xl md:text-7xl font-bold text-red-600 animate-bounce">
          Terms & Conditions 📜
        </h1>

        <p className="mt-6 text-xl text-gray-700 max-w-4xl mx-auto leading-8">
          Please read these Terms carefully before using Shopal services,
          website or mobile applications.
        </p>
      </section>

      {/* Main Terms */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">

        <div className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition">
          <h2 className="text-3xl font-bold text-blue-700 mb-5">
            📌 Platform Purpose
          </h2>

          <p className="leading-8 text-gray-700">
            Shopal is a digital technology platform that connects customers
            with nearby cake shops and celebration product sellers.
            Shopal itself does not bake, cook or manufacture cakes.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition">
          <h2 className="text-3xl font-bold text-purple-700 mb-5">
            🏪 Shopkeeper Responsibility
          </h2>

          <p className="leading-8 text-gray-700">
            Shopkeepers are fully responsible for product quality,
            hygiene, freshness, pricing, preparation, packaging
            and timely delivery.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition">
          <h2 className="text-3xl font-bold text-red-600 mb-5">
            🚫 Prohibited Activity
          </h2>

          <ul className="space-y-3 leading-8 text-gray-700">
            <li>• Fake listings or copied photos</li>
            <li>• Misleading prices or descriptions</li>
            <li>• Expired / spoiled products</li>
            <li>• Fraudulent transactions</li>
            <li>• Harassment or abusive behavior</li>
          </ul>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition">
          <h2 className="text-3xl font-bold text-green-700 mb-5">
            🔐 User Accounts
          </h2>

          <p className="leading-8 text-gray-700">
            Users must keep login details secure.
            Any activity performed through your account
            is considered your responsibility.
          </p>
        </div>

      </section>

      {/* Safety Notice */}
      <section className="bg-red-600 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-5xl font-bold animate-pulse">
            ⚠️ Important Notice
          </h2>

          <div className="bg-white text-gray-900 rounded-3xl p-10 shadow-2xl mt-10 text-left leading-8">

            <p>
              Shopal is not directly responsible for disputes related to:
            </p>

            <ul className="mt-4 space-y-3">
              <li>• Food taste or quality complaints</li>
              <li>• Delayed delivery by shops</li>
              <li>• Incorrect product supplied</li>
              <li>• Refund/payment conflicts</li>
              <li>• Health issues caused by products</li>
            </ul>

            <p className="mt-6 text-red-600 font-semibold">
              Such matters remain the responsibility of the respective seller/shop.
            </p>

          </div>
        </div>
      </section>

      {/* Rights Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-8">

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-orange-700 mb-5">
            🛡️ Platform Rights
          </h2>

          <p className="leading-8 text-gray-700">
            Shopal may suspend accounts, remove listings,
            update policies, modify features or restrict access
            if misuse or violations are detected.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-blue-700 mb-5">
            📅 Policy Updates
          </h2>

          <p className="leading-8 text-gray-700">
            Terms may be updated anytime without prior notice.
            Continued use of Shopal means acceptance
            of the latest Terms & Conditions.
          </p>
        </div>

      </section>

      {/* Contact */}
      <section className="text-center pb-20 px-6">
        <h2 className="text-4xl font-bold text-red-600">
          📧 Need Help?
        </h2>

        <p className="mt-5 text-xl text-gray-700">
          shopal.admin@shopal.in
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-12">
        <h4 className="text-3xl font-bold">Shopal.in</h4>

        <div className="flex justify-center gap-5 flex-wrap mt-6 text-gray-300">
          <a href="/" className="hover:text-white">Home</a>
          <a href="/policy" className="hover:text-white">Policy</a>
          <a href="/contact" className="hover:text-white">Contact</a>
        </div>

        <p className="mt-6 text-gray-500">
          © 2026 Shopal. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}