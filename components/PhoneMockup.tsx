"use client";

import { motion } from "framer-motion";

// 🔹 no real app screenshots were available to drop in here, and the old
// site used generic Unsplash cake photos + a stock w3schools sample video
// captioned "Watch Shopal In Action" -- neither was actually Shopal. This
// is an illustrated, animated phone mockup instead: honest (doesn't claim
// to be a screenshot) and still visually rich/"fancy" per the founder's ask.
export default function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-sm h-[520px]">
      {/* Phone frame */}
      <div className="absolute inset-0 rounded-[2.5rem] bg-white shadow-2xl shadow-pink-200 border-[10px] border-gray-900 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-900 rounded-b-2xl z-10" />

        <div className="h-full bg-gradient-to-b from-pink-50 to-white p-5 pt-9">
          <div className="flex items-center justify-between">
            <span className="text-sm font-black text-[#AD1457]">Shopal</span>
            <span className="text-xs text-gray-400">📍 Near you</span>
          </div>

          <div className="mt-5 flex gap-2 overflow-hidden">
            {["🍽️", "🎂", "🎁", "💐", "🧸"].map((e, i) => (
              <motion.div
                key={i}
                className="w-11 h-11 rounded-2xl bg-white shadow-sm border border-pink-100 flex items-center justify-center text-lg shrink-0"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
              >
                {e}
              </motion.div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-white shadow-sm border border-pink-100 p-4">
            <div className="h-20 rounded-xl bg-gradient-to-br from-pink-200 to-orange-100" />
            <div className="mt-3 h-3 w-3/4 rounded bg-gray-200" />
            <div className="mt-2 h-3 w-1/2 rounded bg-gray-100" />
          </div>

          <div className="mt-4 rounded-2xl bg-white shadow-sm border border-pink-100 p-4">
            <div className="h-20 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100" />
            <div className="mt-3 h-3 w-2/3 rounded bg-gray-200" />
            <div className="mt-2 h-3 w-1/3 rounded bg-gray-100" />
          </div>
        </div>
      </div>

      {/* Floating status cards */}
      <motion.div
        className="absolute -left-8 top-16 bg-white rounded-2xl shadow-xl p-3.5 flex items-center gap-2.5 border border-pink-100"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-2xl">🛵</span>
        <div>
          <p className="text-xs font-bold">On the way</p>
          <p className="text-[10px] text-gray-500">Arriving in 12 min</p>
        </div>
      </motion.div>

      <motion.div
        className="absolute -right-6 bottom-24 bg-white rounded-2xl shadow-xl p-3.5 flex items-center gap-2.5 border border-pink-100"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <span className="text-2xl">✅</span>
        <div>
          <p className="text-xs font-bold">Order confirmed</p>
          <p className="text-[10px] text-gray-500">Shop is preparing it</p>
        </div>
      </motion.div>

      <motion.div
        className="absolute -right-4 top-6 bg-white rounded-full shadow-xl px-3.5 py-2 flex items-center gap-1.5 border border-pink-100"
        animate={{ rotate: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-yellow-500">★★★★★</span>
      </motion.div>
    </div>
  );
}
