import type { Metadata } from "next";
import OpenStoreButton from "./OpenStoreButton";

export const metadata: Metadata = {
  title: "Shopal app download करा",
  description: "अहिल्यानगरचं आपलं Shopal app Play Store वरून download करा.",
};

export default function AppPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#440F8E] px-6 py-12 text-center text-white">
      <div className="w-full max-w-sm">
        <div className="relative mx-auto aspect-[331/108] w-64">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/shopal-wordmark-white.png" alt="Shopal" className="absolute inset-0 h-full w-full" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/shopal-pin.png" alt="" className="absolute inset-0 h-full w-full" />
        </div>

        <p className="mt-6 text-xl font-bold">आपल्या अहिल्यानगरचं app</p>
        <p className="mt-2 mb-10 text-[#d9ccff]">जवळच्या दुकानातून order करा, घरपोच मिळवा.</p>

        <OpenStoreButton />

        <p className="mt-8 text-sm text-[#d9ccff]">
          उघडत नसेल तर वर उजवीकडचे <span className="font-bold text-white">⋮</span> दाबा आणि{" "}
          <span className="font-bold text-white">Open in Chrome</span> निवडा.
        </p>
        <p className="mt-4 text-sm text-[#d9ccff]">सध्या app फक्त Android phone साठी आहे.</p>
      </div>
    </main>
  );
}
