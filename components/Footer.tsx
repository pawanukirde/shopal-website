import Image from "next/image";
import Link from "next/link";

const APP_LINKS = [
  { href: "https://play.google.com/store/apps/details?id=com.shopal.customer", label: "Customer App" },
  { href: "https://play.google.com/store/apps/details?id=com.shopal.shopkeeper", label: "Shopkeeper App" },
  { href: "https://play.google.com/store/apps/details?id=com.shopal.delivery", label: "Delivery Partner App" },
];

const LEGAL_LINKS = [
  { href: "/about", label: "About" },
  { href: "/terms", label: "Terms" },
  { href: "/policy", label: "Privacy Policy" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a0b13] text-white pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/shopal-logo.png" alt="Shopal" width={34} height={34} className="rounded-lg" />
            <span className="text-2xl font-black">Shopal</span>
          </div>
          <p className="mt-4 text-sm text-white/60 leading-6 max-w-xs">
            Your neighbourhood, delivered — cakes &amp; food, gifts, flowers, kids&apos; picks, stationery,
            beauty essentials and seasonal specials from shops near you.
          </p>
        </div>

        <div>
          <h5 className="text-xs font-bold tracking-widest text-white/40 uppercase">Get the apps</h5>
          <div className="mt-4 flex flex-col gap-2.5 text-sm text-white/70">
            {APP_LINKS.map((a) => (
              <a key={a.href} href={a.href} target="_blank" rel="noreferrer" className="hover:text-white transition-colors w-fit">
                {a.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h5 className="text-xs font-bold tracking-widest text-white/40 uppercase">Company</h5>
          <div className="mt-4 flex flex-col gap-2.5 text-sm text-white/70">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white transition-colors w-fit">
                {l.label}
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm text-white/70">shopal.admin@shopal.in</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/40">
        <p>© {new Date().getFullYear()} Shopal. All rights reserved.</p>
        {/* 🔧 founder: "Ganga Kisan Enterprises tya website mdhe 3-4 thikani
            add kar ki shopal hya company cha bhag ahe" -- this footer line
            is the one that appears on every page, so it's the highest-
            visibility of the 3-4 placements (about/terms/policy carry the
            other 3). */}
        <p>Shopal is a product of Ganga Kisan Enterprises.</p>
      </div>
    </footer>
  );
}
