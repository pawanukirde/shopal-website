import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shopal — Your Neighbourhood, Delivered",
  description:
    "Shopal connects you with nearby shops for food & cakes, gifts, flowers, kids' picks, stationery, beauty essentials and seasonal specials — ordered in minutes, delivered fast. A product of Ganga Kisan Enterprises.",
  icons: {
    // 🔹 Shopal1024.png (copied as shopal-icon.png) turned out to be a
    // white-on-white adaptive-icon foreground layer (invisible outside its
    // intended colored background) -- shopal-logo.png (the flat pink
    // cupcake+gift mark) is the one that actually reads at favicon size.
    icon: "/shopal-logo.png",
    apple: "/shopal-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFAF8]">{children}</body>
    </html>
  );
}
