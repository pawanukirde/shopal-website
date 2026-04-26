// app/shopkeeper/page.tsx

export default function ShopkeeperPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 text-gray-900">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md px-8 py-5 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-red-600 animate-pulse">
          Shopal 🏪
        </h1>

        <div className="flex gap-4 text-sm md:text-base font-semibold">
          <a href="/" className="hover:text-red-500 transition">Home</a>
          <a href="/terms" className="hover:text-red-500 transition">Terms</a>
          <a href="/policy" className="hover:text-red-500 transition">Policy</a>
          <a href="/contact" className="hover:text-red-500 transition">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center px-6 py-20">
        <h1 className="text-6xl md:text-7xl font-bold text-red-600 animate-bounce">
          Shopkeeper App 🏪
        </h1>

        <p className="mt-6 text-xl text-gray-700 max-w-4xl mx-auto leading-8">
          Manage your cake shop, receive nearby customer orders,
          upload cakes, grow business and build trust with Shopal.
        </p>

        <div className="mt-10">
          <a
            href="https://play.google.com/store/apps/details?id=com.shopal.shopkeeper"
            target="_blank"
            className="bg-red-600 text-white px-8 py-4 rounded-2xl shadow-xl hover:scale-110 transition duration-300"
          >
            Download Shopkeeper App
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8 px-8 pb-20">

        <div className="bg-white p-8 rounded-3xl shadow-xl hover:-translate-y-2 transition">
          <h3 className="text-2xl font-bold">🎂 Upload Products</h3>
          <p className="mt-3 text-gray-600">
            Add cakes, candles, balloons and celebration items easily.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl hover:-translate-y-2 transition">
          <h3 className="text-2xl font-bold">📦 Manage Orders</h3>
          <p className="mt-3 text-gray-600">
            Receive customer orders and manage availability live.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl hover:-translate-y-2 transition">
          <h3 className="text-2xl font-bold">📈 Grow Sales</h3>
          <p className="mt-3 text-gray-600">
            Gain reviews, visibility and increase local sales.
          </p>
        </div>

      </section>

      {/* Terms Section */}
      <section className="bg-purple-600 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center animate-pulse">
            📜 Shopkeeper Terms
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mt-12">

            <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-purple-700">🎂 Product Listing</h3>
              <p className="mt-4 leading-8">
                Upload clear genuine cake photos only.
                Fake or copied images are prohibited.
                Turn OFF unavailable items immediately.
              </p>
            </div>

            <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-green-700">🏅 FSSAI Required</h3>
              <p className="mt-4 leading-8">
                Valid FSSAI certificate is mandatory.
                Expired license may lead to blocking or removal.
              </p>
            </div>

            <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-orange-700">🚚 Delivery Rules</h3>
              <p className="mt-4 leading-8">
                Deliver fresh, safe and exact ordered cakes.
                Behave politely with customers.
              </p>
            </div>

            <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-blue-700">⭐ Reviews</h3>
              <p className="mt-4 leading-8">
                Encourage customer reviews.
                Positive ratings improve ranking and visibility.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Policy Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-5xl font-bold text-center text-red-600">
            🔐 Shopkeeper Policy
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mt-12">

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-red-600">📌 Platform Role</h3>
              <p className="mt-4 leading-8 text-gray-700">
                Shopal connects local customers and shops only.
                Shopal does not handle preparation or delivery.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-green-700">💳 Payments</h3>
              <p className="mt-4 leading-8 text-gray-700">
                Collect payments directly via UPI / QR / cash.
                Shopal is not responsible for failed transactions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-orange-700">🎂 Quality Liability</h3>
              <p className="mt-4 leading-8 text-gray-700">
                Stale or poor-quality cakes are prohibited.
                Legal responsibility remains with shop owner.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold text-blue-700">⚠️ Final Note</h3>
              <p className="mt-4 leading-8 text-gray-700">
                By using Shopal, you agree to follow all platform rules,
                laws and responsibilities.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-12">
        <h4 className="text-3xl font-bold">Shopal.in</h4>

        <div className="flex justify-center gap-5 flex-wrap mt-6 text-gray-300">
          <a href="/" className="hover:text-white">Home</a>
          <a href="/terms" className="hover:text-white">Terms</a>
          <a href="/policy" className="hover:text-white">Policy</a>
          <a href="/contact" className="hover:text-white">Contact</a>
        </div>

        <p className="mt-6">📧 shopal.admin@shopal.in</p>
        <p className="mt-3 text-gray-500">© 2026 Shopal. All Rights Reserved.</p>
      </footer>

    </main>
  );
}