// app/customer/page.tsx

export default function CustomerPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50 text-gray-900">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md px-8 py-5 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-red-600 animate-pulse">
          Shopal 🎂
        </h1>

        <div className="flex gap-4 font-semibold text-sm md:text-base">
          <a href="/" className="hover:text-red-500 transition">Home</a>
          <a href="/about" className="hover:text-red-500 transition">About</a>
          <a href="/terms" className="hover:text-red-500 transition">Terms</a>
          <a href="/policy" className="hover:text-red-500 transition">Policy</a>
          <a href="/contact" className="hover:text-red-500 transition">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center px-6 py-20">
        <h2 className="text-6xl md:text-7xl font-bold text-red-600 animate-bounce">
          Customer App 👤
        </h2>

        <p className="mt-6 text-xl text-gray-700 max-w-3xl mx-auto leading-8">
          Browse nearby cake shops, order fresh cakes, birthday specials,
          anniversary cakes and celebration items instantly with Shopal.
        </p>

        <div className="mt-10">
          <a
            href="https://play.google.com/store/apps/details?id=com.shopal.customer"
            target="_blank"
            className="bg-red-600 text-white px-8 py-4 rounded-2xl text-lg shadow-xl hover:scale-110 transition duration-300"
          >
            Download Customer App
          </a>
        </div>
      </section>

      {/* Safety Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">

        <div className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition">
          <h3 className="text-3xl font-bold text-blue-700 mb-5">
            ⭐ Your Safety Matters
          </h3>

          <p className="text-gray-700 leading-8">
            All partner cake shops are FSSAI-certified 🏅 and verified before listing.
            Your personal data is securely protected 🔐.
            Trusted payment systems help provide a safe experience.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition">
          <h3 className="text-3xl font-bold text-purple-700 mb-5">
            🎂 Smart Cake Ordering
          </h3>

          <p className="text-gray-700 leading-8">
            Find cakes near your location, compare shops, order birthday cakes,
            anniversary cakes, custom cakes and celebration products instantly.
          </p>
        </div>

      </section>

      {/* Important Note */}
      <section className="bg-red-600 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto">

          <h3 className="text-5xl font-bold text-center mb-10 animate-pulse">
            📌 Important Notice
          </h3>

          <div className="bg-white text-gray-900 rounded-3xl shadow-2xl p-8 leading-8">

            <p>
              Shopal is a digital platform that connects customers with local cake shops 🏪.
              We do NOT bake or directly handle cakes ourselves 🎂.
            </p>

            <p className="mt-5">
              Before placing an order, always review shop details and choose a trusted local bakery 🏘️.
            </p>

            <p className="mt-5 text-red-600 font-semibold">
              If issues occur such as food quality concerns 🤢, delivery disputes 🚚
              or inappropriate behavior, responsibility lies with the respective shop.
            </p>

            <p className="mt-5 text-blue-700 font-semibold">
              However, your safety matters to us ❤️.
              Reported issues may lead to warnings ⚠️ or removal from our platform ❌.
            </p>

            <p className="mt-5 text-gray-700">
              Shopal has no direct connection with cake preparation or delivery.
              We are not responsible for food damage, poisoning or disputes caused by shops.
            </p>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-12">
        <h4 className="text-3xl font-bold">Shopal.in</h4>

        <div className="flex justify-center flex-wrap gap-5 mt-6 text-gray-300">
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