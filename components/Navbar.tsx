"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/customer", label: "Customer" },
  { href: "/shopkeeper", label: "Shopkeeper" },
  { href: "/delivery-partner", label: "Delivery Partner" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/75 backdrop-blur-xl border-b border-pink-100 px-5 sm:px-8 py-4 flex justify-between items-center">
      <Link href="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
        <Image src="/shopal-logo.png" alt="Shopal" width={36} height={36} className="rounded-xl" priority />
        <span className="text-2xl font-black tracking-tight text-[#AD1457]">Shopal</span>
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex flex-wrap gap-6 lg:gap-8 text-sm font-semibold text-gray-700">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="relative group transition-colors hover:text-[#AD1457]">
            {l.label}
            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#AD1457] transition-all duration-300 group-hover:w-full" />
          </Link>
        ))}
      </div>

      {/* Mobile toggle */}
      <button
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
        className="md:hidden flex flex-col gap-1.5 p-2"
      >
        <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }} className="block h-0.5 w-6 bg-[#AD1457]" />
        <motion.span animate={{ opacity: open ? 0 : 1 }} className="block h-0.5 w-6 bg-[#AD1457]" />
        <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }} className="block h-0.5 w-6 bg-[#AD1457]" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-pink-100 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4 text-base font-semibold text-gray-700">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="hover:text-[#AD1457]">
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
