import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingBlobs from "@/components/FloatingBlobs";

function PolicyCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 h-full">
        <h2 className="text-2xl font-bold text-[#AD1457]">{title}</h2>
        <div className="mt-4 text-gray-700 leading-8 space-y-3">{children}</div>
      </div>
    </Reveal>
  );
}

export default function PolicyPage() {
  return (
    <main className="min-h-screen text-gray-900 overflow-x-hidden">
      <FloatingBlobs />
      <Navbar />

      <section className="text-center px-6 py-20 max-w-3xl mx-auto">
        <Reveal>
          <h1 className="text-5xl sm:text-6xl font-black">Privacy Policy 🔐</h1>
          <p className="mt-6 text-gray-600 leading-8">
            {/* 🔧 founder: Ganga Kisan Enterprises mention #3 -- standard
                legal-entity disclosure for a privacy policy. */}
            This policy explains what Shopal (operated by Ganga Kisan Enterprises, &quot;we&quot;, &quot;us&quot;) collects,
            how it&apos;s used, and your rights.
          </p>
        </Reveal>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-2 gap-6">
        <PolicyCard title="📋 What We Collect">
          <p>Name, phone number and delivery address you provide at signup or checkout.</p>
          <p>Location (GPS) while placing or tracking an order, and for delivery partners while on duty.</p>
          <p>Order history, ratings and reviews you submit.</p>
        </PolicyCard>

        <PolicyCard title="💳 Payment Data">
          <p>
            Payments are processed by our licensed payment gateway partner. Shopal does not see, store or
            handle your full card, UPI PIN or bank credentials directly.
          </p>
        </PolicyCard>

        <PolicyCard title="🔄 How It&apos;s Shared">
          <p>
            Your name, phone number and delivery address are shared only with the specific shop and
            delivery partner assigned to your order — solely to fulfil it.
          </p>
          <p>We do not sell your personal data to third parties.</p>
        </PolicyCard>

        <PolicyCard title="🗑️ Your Rights">
          <p>You can request access to, correction of, or deletion of your personal data by writing to us.</p>
          <p>You may delete your account from within the app at any time.</p>
        </PolicyCard>

        <PolicyCard title="🏅 Shop &amp; Partner Verification">
          <p>Food shops must hold a valid FSSAI registration/licence before listing. All shops and delivery partners are verified before going live.</p>
        </PolicyCard>

        <PolicyCard title="📢 Grievances &amp; Complaints">
          <p>
            Complaints about a shop, delivery partner or the platform can be reported in-app or by writing
            to us below. Reported issues are reviewed and may lead to a warning or removal from the platform.
          </p>
        </PolicyCard>
      </section>

      <section className="text-center pb-24 px-6">
        <Reveal>
          <h2 className="text-3xl font-bold">Questions or a complaint?</h2>
          <p className="mt-4 text-xl text-[#AD1457] font-semibold">shopal.admin@shopal.in</p>
          <p className="mt-3 text-gray-500 text-sm">This policy may be updated from time to time; continued use of Shopal means you accept the latest version.</p>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
