// app/page.tsx

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-100 text-gray-900 overflow-hidden">

      {/* Floating Background */}
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute top-10 left-10 w-72 h-72 bg-red-300 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-pink-300 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-orange-200 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl shadow-md px-8 py-5 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-red-600 animate-pulse cursor-pointer">
          Shopal 🎂
        </h1>

        <div className="flex flex-wrap gap-4 text-sm md:text-base font-semibold">
          <a href="/" className="hover:text-red-500 hover:scale-110 transition">Home</a>
          <a href="/customer" className="hover:text-red-500 hover:scale-110 transition">Customer</a>
          <a href="/shopkeeper" className="hover:text-red-500 hover:scale-110 transition">Shopkeeper</a>
          <a href="/about" className="hover:text-red-500 hover:scale-110 transition">About</a>
          <a href="/terms" className="hover:text-red-500 hover:scale-110 transition">Terms</a>
          <a href="/policy" className="hover:text-red-500 hover:scale-110 transition">Policy</a>
          <a href="/contact" className="hover:text-red-500 hover:scale-110 transition">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="grid md:grid-cols-2 gap-10 items-center px-8 md:px-16 py-24">

        {/* Left */}
        <div>
          <h2 className="text-6xl md:text-7xl font-black text-red-600 leading-tight animate-bounce">
            Cake Delivery
            <br />
            Reimagined 🎂
          </h2>

          <p className="mt-8 text-xl text-gray-700 leading-8 max-w-2xl">
            Shopal is India’s premium local cake marketplace connecting customers
            with trusted bakeries for fresh cakes, birthday surprises,
            anniversary cakes and celebration products.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <a
              href="https://play.google.com/store/apps/details?id=com.shopal.customer"
              target="_blank"
              className="bg-red-600 text-white px-8 py-4 rounded-2xl shadow-xl hover:scale-110 hover:-translate-y-1 transition"
            >
              👤 Customer App
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=com.shopal.shopkeeper"
              target="_blank"
              className="border-2 border-red-600 text-red-600 px-8 py-4 rounded-2xl hover:bg-red-50 hover:scale-110 transition"
            >
              🏪 Shopkeeper App
            </a>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            <div className="bg-white p-5 rounded-2xl shadow-xl text-center">
              <h3 className="text-3xl font-bold text-red-600">10K+</h3>
              <p className="text-sm text-gray-500">Orders</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-xl text-center">
              <h3 className="text-3xl font-bold text-red-600">500+</h3>
              <p className="text-sm text-gray-500">Shops</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-xl text-center">
              <h3 className="text-3xl font-bold text-red-600">24x7</h3>
              <p className="text-sm text-gray-500">Support</p>
            </div>
          </div>

        </div>

        {/* Right Image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
            className="rounded-3xl shadow-2xl w-full hover:scale-105 transition duration-500"
          />

          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl animate-pulse">
            🎂 Fresh Cakes Daily
          </div>

          <div className="absolute top-5 -right-5 bg-red-600 text-white p-4 rounded-2xl shadow-xl animate-bounce">
            🚚 Fast Delivery
          </div>
        </div>

      </section>

      {/* Video Section */}
      <section className="px-8 md:px-16 pb-24">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-8 text-center">
            <h3 className="text-5xl font-bold text-red-600">
              Watch Shopal In Action 🎥
            </h3>

            <p className="mt-4 text-gray-600 text-lg">
              Experience modern cake ordering platform.
            </p>
          </div>

          <video
            autoPlay
            muted
            loop
            controls
            className="w-full"
          >
            <source
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 md:px-16 pb-24 grid md:grid-cols-3 gap-8">

        <div className="bg-white p-8 rounded-3xl shadow-xl hover:-translate-y-3 transition">
          <img
            src="https://images.unsplash.com/photo-1559620192-032c4bc4674e"
            className="rounded-2xl h-52 w-full object-cover"
          />
          <h3 className="text-2xl font-bold mt-5">🎂 Fresh Cakes</h3>
          <p className="mt-3 text-gray-600">
            Premium cakes from verified nearby bakeries.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl hover:-translate-y-3 transition">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f"
            className="rounded-2xl h-52 w-full object-cover"
          />
          <h3 className="text-2xl font-bold mt-5">🚚 Fast Delivery</h3>
          <p className="mt-3 text-gray-600">
            Same-day delivery for urgent celebrations.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl hover:-translate-y-3 transition">
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4"
            className="rounded-2xl h-52 w-full object-cover"
          />
          <h3 className="text-2xl font-bold mt-5">🏪 Grow Business</h3>
          <p className="mt-3 text-gray-600">
            Local shops receive more visibility & orders.
          </p>
        </div>

      </section>

      {/* Why Trust */}
      <section className="bg-red-600 text-white py-24 px-8">
        <h3 className="text-5xl font-bold text-center animate-pulse">
          Why Trust Shopal?
        </h3>

        <div className="grid md:grid-cols-3 gap-8 mt-14 max-w-6xl mx-auto">

          <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl hover:scale-105 transition">
            <h4 className="text-2xl font-bold">🏅 Verified Shops</h4>
            <p className="mt-3">Trusted bakeries with real presence.</p>
          </div>

          <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl hover:scale-105 transition">
            <h4 className="text-2xl font-bold">🔐 Safe Experience</h4>
            <p className="mt-3">Smooth & secure ordering flow.</p>
          </div>

          <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-xl hover:scale-105 transition">
            <h4 className="text-2xl font-bold">❤️ Celebration Ready</h4>
            <p className="mt-3">Birthdays & surprises made easy.</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-12">
        <h4 className="text-3xl font-bold">Shopal.in</h4>

        <div className="flex justify-center flex-wrap gap-5 mt-6 text-gray-300">
          <a href="/about" className="hover:text-white">About</a>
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