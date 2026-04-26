// app/about/page.tsx

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50 text-gray-900">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md px-8 py-5 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-red-600 animate-pulse">
          Shopal 🎂
        </h1>

        <div className="flex gap-4 text-sm md:text-base font-semibold">
          <a href="/" className="hover:text-red-500 transition">Home</a>
          <a href="/shopkeeper" className="hover:text-red-500 transition">Shopkeeper</a>
          <a href="/customer" className="hover:text-red-500 transition">Customer</a>
          <a href="/terms" className="hover:text-red-500 transition">Terms</a>
          <a href="/contact" className="hover:text-red-500 transition">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center px-6 py-24">
        <h1 className="text-6xl md:text-7xl font-bold text-red-600 animate-bounce">
          About Shopal 🎂
        </h1>

        <p className="mt-8 text-xl text-gray-700 max-w-4xl mx-auto leading-8">
          Shopal is a modern digital marketplace connecting customers with
          trusted nearby cake shops and celebration stores.
          We make ordering cakes simple, fast and joyful.
        </p>
      </section>

      {/* Story Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">

        <div className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition duration-300">
          <h2 className="text-3xl font-bold text-blue-700 mb-5">
            🚀 Our Mission
          </h2>

          <p className="leading-8 text-gray-700">
            We help local cake shops grow digitally while helping customers
            easily discover fresh cakes, birthday specials, anniversary cakes,
            customised cakes and celebration items nearby.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition duration-300">
          <h2 className="text-3xl font-bold text-purple-700 mb-5">
            🎉 Celebrate Every Moment
          </h2>

          <p className="leading-8 text-gray-700">
            Birthdays, anniversaries, surprises, parties or small sweet moments —
            Shopal helps people celebrate life with happiness and convenience.
          </p>
        </div>

      </section>

      {/* Why Shopal */}
      <section className="bg-red-600 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-5xl font-bold text-center animate-pulse">
            ⭐ Why Choose Shopal?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-14">

            <div className="bg-white text-gray-900 rounded-3xl shadow-2xl p-8 hover:scale-105 transition">
              <h3 className="text-2xl font-bold text-red-600">
                ⚡ Fast Ordering
              </h3>

              <p className="mt-4 leading-8">
                Find nearby cake shops instantly and order in minutes.
              </p>
            </div>

            <div className="bg-white text-gray-900 rounded-3xl shadow-2xl p-8 hover:scale-105 transition">
              <h3 className="text-2xl font-bold text-green-700">
                🏪 Support Local Shops
              </h3>

              <p className="mt-4 leading-8">
                We empower local bakers and cake shops with digital growth.
              </p>
            </div>

            <div className="bg-white text-gray-900 rounded-3xl shadow-2xl p-8 hover:scale-105 transition">
              <h3 className="text-2xl font-bold text-blue-700">
                🔐 Safe Experience
              </h3>

              <p className="mt-4 leading-8">
                Verified shops, secure systems and transparent experience.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-8">

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-orange-700 mb-5">
            🌍 Our Vision
          </h2>

          <p className="leading-8 text-gray-700">
            To become India’s most loved local cake marketplace,
            bringing every celebration online with trust and speed.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-pink-700 mb-5">
            ❤️ Our Promise
          </h2>

          <p className="leading-8 text-gray-700">
            We continuously improve our platform to create better experiences
            for customers and shopkeepers every day.
          </p>
        </div>

      </section>

      {/* Download Apps */}
      <section className="text-center px-6 pb-20">
        <h2 className="text-4xl font-bold text-red-600">
          📱 Join Shopal Today
        </h2>

        <div className="flex flex-col md:flex-row justify-center gap-6 mt-10">

          <a
            href="https://play.google.com/store/apps/details?id=com.shopal.customer"
            target="_blank"
            className="bg-red-600 text-white px-8 py-4 rounded-2xl shadow-xl hover:scale-110 transition"
          >
            Customer App 👤
          </a>

          <a
            href="https://play.google.com/store/apps/details?id=com.shopal.shopkeeper"
            target="_blank"
            className="bg-black text-white px-8 py-4 rounded-2xl shadow-xl hover:scale-110 transition"
          >
            Shopkeeper App 🏪
          </a>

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

        <p className="mt-3 text-gray-500">
          © 2026 Shopal. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}