import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FloatingBlobs from "@/components/FloatingBlobs";

export const metadata: Metadata = {
  title: "Privacy Policy - Shopal",
  description: "What the Shopal apps collect, who can see it, and how to delete your account.",
};

function PolicyCard({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div id={id} className="bg-white rounded-3xl shadow-lg shadow-pink-100 p-8 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#AD1457]">{title}</h2>
        <div className="mt-4 text-gray-700 leading-8 space-y-3">{children}</div>
      </div>
    </Reveal>
  );
}

function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-5 space-y-2">{children}</ul>;
}

export default function PolicyPage() {
  return (
    <main className="min-h-screen text-gray-900 overflow-x-hidden">
      <FloatingBlobs />
      <Navbar />

      <section className="text-center px-6 py-20 max-w-3xl mx-auto">
        <Reveal>
          <h1 className="text-5xl sm:text-6xl font-black">Privacy Policy 🔐</h1>
          <p className="mt-4 text-gray-500 text-sm">Effective 26 December 2026</p>
          <p className="mt-6 text-gray-600 leading-8">
            {/* 🔧 founder: Ganga Kisan Enterprises mention #3 -- standard
                legal-entity disclosure for a privacy policy. */}
            This policy explains what Shopal (operated by Ganga Kisan Enterprises, &quot;we&quot;, &quot;us&quot;) collects,
            why, who can see it and how you can delete it. It applies to this website and to three Android apps:
            Shopal for customers (com.shopal.customer), Shopal Shopkeeper (com.shopal.shopkeeper) and Shopal
            Delivery Partner (com.shopal.delivery).
          </p>
          <p className="mt-4">
            <a href="#delete-account" className="text-[#AD1457] font-semibold underline">
              How to delete your account
            </a>
          </p>
        </Reveal>
      </section>

      <section className="max-w-3xl mx-auto px-6 pb-24 space-y-6">
        <PolicyCard title="📋 Customers: What We Collect">
          <List>
            <li>From Google Sign-In: your name, email address, profile picture and account ID.</li>
            <li>Your name, phone number and delivery addresses, including the point you mark on the map.</li>
            <li>Cart, favourites, rewards and offers you use.</li>
            <li>Orders: items, messages or notes for the shop, amounts, discounts, time, delivery address and status.</li>
            <li>Payment status and transaction reference.</li>
            <li>Ratings, reviews, complaints and Help Center messages, including any photo you choose to attach.</li>
            <li>A notification token, to send you order updates and offers.</li>
            <li>
              Your phone&apos;s Android ID (a device identifier), only when you use a first-order offer or a referral
              code, to stop the same offer being used again and again.
            </li>
            <li>A short diagnostic record if something goes wrong with your cart.</li>
            <li>Technical information such as the IP address, received by our service providers when you connect.</li>
          </List>
          <p>
            <strong>Location:</strong> with your permission, the customer app reads your phone&apos;s precise or
            approximate location while you are using it, to fill in your address, show shops near you and work out
            delivery distance and charges. It does not collect your location in the background. You can refuse the
            permission and search for your address instead.
          </p>
          <p>
            <strong>Problem reports:</strong> when you report a problem with an order, a picture of that order screen and,
            if you have allowed location, your location at that moment are attached to the report.
          </p>
          <p>
            The customer app does not read your contacts, SMS, call logs or microphone, sees only the photos you pick,
            and does not use the advertising ID.
          </p>
        </PolicyCard>

        <PolicyCard title="🏪 Shops: What We Collect">
          <List>
            <li>
              Sign-in: your Google account name and email address. A web password, if you set one, is handled by Google
              Firebase Authentication and we cannot see it.
            </li>
            <li>Shop name, owner name, phone number, email, address, shop map location, timings, menu, prices and photos.</li>
            <li>FSSAI or other licence numbers, expiry dates, licence photos and GSTIN, where they apply.</li>
            <li>Bank details (account holder name, account number and IFSC), used to pay the shop.</li>
            <li>Names and phone numbers of staff who use the app, sign-in times, and who changed the shop&apos;s timings or Open/Closed switch.</li>
            <li>Location when you set your shop&apos;s location (not in the background).</li>
            <li>Camera or photos only when you choose to take or pick a photo, and Bluetooth to print kitchen slips.</li>
            <li>
              Notification tokens and a device identifier, used to ring the shop&apos;s phones. Payment and Google
              measurement libraries in the app may also collect device information, app activity and identifiers,
              including the advertising ID.
            </li>
          </List>
          <p>
            Shops see the customer&apos;s name, phone number, delivery address and order details only to fulfil the
            order, and must not use them for anything else.
          </p>
        </PolicyCard>

        <PolicyCard title="🛵 Delivery Partners: What We Collect">
          <List>
            <li>Name, phone number, email address, your photo and your vehicle number.</li>
            <li>A masked copy of your Aadhaar (front and back), your driving licence (front and back) and licence number, to verify you.</li>
            <li>Bank details, used to pay you.</li>
            <li>Deliveries, earnings, cash collected, ratings and complaints.</li>
            <li>A notification token, to ring you for new orders.</li>
          </List>
          <p>
            <strong>Background location:</strong> while you are online, the Delivery Partner app collects your precise
            location about every 10 seconds, also when the app is in the background or the screen is off, and shows a
            notification while it does so. While you are offline, the app may read your location while it is open or
            was recently used, to notice that you entered a delivery area and switch you online.
          </p>
          <p>
            Location is used to offer you nearby orders, confirm that you have reached the shop or the customer, show
            your position to the customer during a delivery, and work out distance and pay.
          </p>
        </PolicyCard>

        <PolicyCard title="🧭 How We Use Information">
          <List>
            <li>To create and protect accounts, and to verify shops and delivery partners.</li>
            <li>To take, prepare and deliver orders, and to show the right shops and delivery charges.</li>
            <li>To take payments and to pay shops and delivery partners.</li>
            <li>To send order updates and offers. Customers can turn offer notifications off in their Profile.</li>
            <li>To answer questions, handle complaints, fix problems and prevent fraud.</li>
            <li>To keep the accounts and tax records the law requires.</li>
          </List>
        </PolicyCard>

        <PolicyCard title="🔄 How It&apos;s Shared">
          <p>
            <strong>We do not sell your personal data to third parties.</strong> It is shared only as follows:
          </p>
          <List>
            <li>The shop you order from sees your order, name, phone number and delivery address and location.</li>
            <li>The delivery partner (Shopal&apos;s or the shop&apos;s own) sees what is needed to deliver your order.</li>
            <li>
              The customer of an order sees the delivery partner&apos;s name, phone number, photo and location during the
              delivery. The shop sees the delivery partner&apos;s name and phone number.
            </li>
            <li>Other users see your name, rating, comment and photo when you post a review.</li>
            <li>Customers see a shop&apos;s name, address, location, contact number, photos, menu, prices, timings and ratings.</li>
            <li>Shopal staff use information to run the service and give support. Identity and bank documents are for authorised staff only.</li>
            <li>
              Service providers who process it for us: Google (Firebase sign-in, database, file storage, servers and
              notifications; Google Maps, address search and road distance), Cashfree (online payments), Cloudflare
              (photo storage) and Vercel (hosts this website).
            </li>
            <li>Authorities, when the law requires it.</li>
          </List>
          <p>
            See{" "}
            <a href="https://policies.google.com/privacy" className="text-[#AD1457] underline">
              Google&apos;s privacy policy
            </a>
            .
          </p>
        </PolicyCard>

        <PolicyCard title="💳 Payment Data">
          <p>
            Online payments are processed by Cashfree Payments. It receives the payer&apos;s name, phone number, email
            and the amount. Shopal does not see, store or handle your full card, UPI PIN or bank login.
          </p>
        </PolicyCard>

        <PolicyCard title="🔒 Security">
          <p>
            Information is sent over encrypted (HTTPS) connections and stored with established cloud providers, with
            rules that limit who can read it. No system is completely secure, but we work to protect your information.
          </p>
        </PolicyCard>

        <PolicyCard id="delete-account" title="🗑️ Keeping and Deleting Your Data">
          <p>We keep your information while you have an account and use the service.</p>
          <p>
            <strong>Delete your account:</strong> in the customer app or the Delivery Partner app, open{" "}
            <strong>Profile → Delete my account</strong>. If you cannot use the app, or for a shop account, email{" "}
            <a href="mailto:shopal.admin@shopal.in?subject=Delete%20my%20Shopal%20account" className="text-[#AD1457] underline">
              shopal.admin@shopal.in
            </a>{" "}
            with the subject &quot;Delete my Shopal account&quot; and tell us whether you are a customer, a shop or a
            delivery partner. We may check that the request is really from you, and we complete it within 30 days.
          </p>
          <List>
            <li>
              <strong>Customers, deleted:</strong> profile, name, phone number, email, saved addresses, cart,
              favourites, rewards, Help Center messages and login. An account cannot be deleted while an order is in
              progress.
            </li>
            <li>
              <strong>Customers, kept without your identity:</strong> past order records needed for accounts, tax,
              payouts and disputes; your ratings and comments, shown as &quot;Deleted customer&quot;.
            </li>
            <li>
              <strong>Delivery partners, deleted:</strong> profile, identity and licence photos, bank details and login.
              An account cannot be deleted while a delivery is in progress or money is still to be settled.
            </li>
            <li>
              <strong>Delivery partners, kept:</strong> delivery and payment records, including the account a payment
              was sent to.
            </li>
            <li><strong>Shops, kept:</strong> order, payment and invoice records for as long as tax and accounting law requires.</li>
            <li>
              <strong>Kept to prevent fraud:</strong> a record of a phone number or device that already used a one-time
              offer or reward, or that belongs to a blocked account.
            </li>
            <li><strong>Photos</strong> you attached are removed from the app. To have stored image files erased as well, email us.</li>
          </List>
          <p>
            If one Google account is used for more than one Shopal app, deleting one role keeps the sign-in for the
            other roles.
          </p>
        </PolicyCard>

        <PolicyCard title="⚙️ Your Rights and Choices">
          <List>
            <li>You can ask to see, correct or delete your personal data by writing to us.</li>
            <li>You can turn location or notification permission off in your phone&apos;s settings.</li>
            <li>You can correct your name, phone number and addresses in the app.</li>
          </List>
        </PolicyCard>

        <PolicyCard title="🔞 Children">
          <p>Shopal is only for people aged 18 and over. We do not knowingly collect information from anyone under 18.</p>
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
          <p className="mt-2 text-gray-600">shopal9275@gmail.com</p>
          <p className="mt-2 text-gray-600">Ganga Kisan Enterprises, Ahilyanagar, Maharashtra, India</p>
          <p className="mt-3 text-gray-500 text-sm">When we change this policy we update the date above, and the new text applies from that date.</p>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
