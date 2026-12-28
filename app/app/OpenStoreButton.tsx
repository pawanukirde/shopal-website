"use client";

import { useSyncExternalStore } from "react";

const PACKAGE = "com.shopal.customer";

const subscribe = () => () => {};

// /app?from=bio says which link the visitor used (bio, boost, qr, ...). The name
// is passed to the Play Store as a UTM campaign, so the Play Console can count
// each link separately.
function readFrom() {
  const from = new URLSearchParams(window.location.search).get("from") ?? "";
  return /^[a-z0-9_-]{1,30}$/i.test(from) ? from.toLowerCase() : "direct";
}

function storeQuery(from: string) {
  const tags = `utm_source=shopal_app_page&utm_campaign=${from}`;
  return `id=${PACKAGE}&${tags}&referrer=${encodeURIComponent(tags)}`;
}

export default function OpenStoreButton() {
  const isAndroid = useSyncExternalStore(
    subscribe,
    () => /Android/i.test(navigator.userAgent),
    () => false,
  );
  const from = useSyncExternalStore(subscribe, readFrom, () => "direct");

  const query = storeQuery(from);
  const web = `https://play.google.com/store/apps/details?${query}`;
  // In-app browsers (Instagram) often stay on a web page for a normal Play Store
  // link. An Android "intent" link asks the phone to open the Play Store app, and
  // falls back to the web page when that is not possible.
  const intent =
    `intent://details?${query}#Intent;scheme=market;package=com.android.vending;` +
    `S.browser_fallback_url=${encodeURIComponent(web)};end`;

  return (
    <a
      href={isAndroid ? intent : web}
      className="block w-full rounded-2xl bg-[#FCC21A] px-6 py-5 text-xl font-bold text-[#1d0a3d] shadow-lg"
    >
      Play Store वर उघडा
    </a>
  );
}
