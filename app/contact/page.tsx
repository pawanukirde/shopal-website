import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingBlobs from "@/components/FloatingBlobs";

export default function ContactPage() {
  return (
    <main className="min-h-screen text-gray-900 overflow-x-hidden">
      <FloatingBlobs />
      <Navbar />

      <section className="text-center px-6 py-24 max-w-3xl mx-auto">
        <Reveal>
          <h1 className="text-5xl sm:text-6xl font-black">Contact Us 📧</h1>
          <p className="mt-6 text-lg text-gray-600 leading-8">
            Questions about an order, a shop listing, becoming a delivery partner, or a partnership —
            we&apos;d love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 bg-white rounded-3xl shadow-xl shadow-pink-100 p-10">
            <p className="text-2xl font-bold text-[#AD1457]">shopal.admin@shopal.in</p>
            <p className="mt-4 text-gray-500">
              For support, app issues, shop registration, delivery partner queries or partnerships.
            </p>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
