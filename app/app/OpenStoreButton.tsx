"use client";

import { useSyncExternalStore } from "react";

const WEB = "https://play.google.com/store/apps/details?id=com.shopal.customer";

// In-app browsers (Instagram) often stay on a web page for a normal Play Store
// link. An Android "intent" link asks the phone to open the Play Store app, and
// falls back to the web page when that is not possible.
const INTENT =
  "intent://details?id=com.shopal.customer#Intent;scheme=market;package=com.android.vending;" +
  `S.browser_fallback_url=${encodeURIComponent(WEB)};end`;

const subscribe = () => () => {};

export default function OpenStoreButton() {
  const isAndroid = useSyncExternalStore(
    subscribe,
    () => /Android/i.test(navigator.userAgent),
    () => false,
  );

  return (
    <a
      href={isAndroid ? INTENT : WEB}
      className="block w-full rounded-2xl bg-[#FCC21A] px-6 py-5 text-xl font-bold text-[#1d0a3d] shadow-lg"
    >
      Play Store वर उघडा
    </a>
  );
}
