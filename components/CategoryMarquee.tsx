"use client";

import { motion } from "framer-motion";
import { CATEGORIES } from "./categories";

// 🔹 doubled list for a seamless infinite scroll loop
const ROW = [...CATEGORIES, ...CATEGORIES];

export default function CategoryMarquee() {
  return (
    <div className="py-10 border-y border-pink-100 bg-white/60 backdrop-blur-sm overflow-hidden">
      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      >
        {ROW.map((c, i) => (
          <div
            key={`${c.label}-${i}`}
            className="flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-white shadow-sm border border-pink-100 shrink-0"
          >
            <span className="text-2xl">{c.emoji}</span>
            <span className="font-semibold text-gray-700 whitespace-nowrap">{c.label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
