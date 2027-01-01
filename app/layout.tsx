import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { NavBar } from "@/components/NavBar";
import { SISTER } from "@/components/SisterSite";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const fredokaOne = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: "400",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://flag-explorer.org'),
  title: "Flag Explorer | Learn World Flags",
  description: "A fun and interactive way for students grades 1-6 to learn world flags, capitals, and geography.",
  // Tells search engines each page's one true address, whichever address it was opened from
  alternates: { canonical: './' },
  keywords: ["flags", "geography", "education", "countries", "kids", "quiz"],
  openGraph: {
    title: "Flag Explorer | Learn World Flags",
    description: "A fun and interactive way for students grades 1-6 to learn world flags, capitals, and geography.",
    url: "./",
    siteName: "Flag Explorer",
    type: "website",
  },
  verification: {
    google: 'MExSqziAIRcuJCMALtJXPocQbIBLHY_9QOc4e29vHPQ',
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
      className={`${fredokaOne.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" style={{ background: '#0f172a', color: '#f8fafc', fontFamily: 'var(--font-nunito, Nunito, sans-serif)' }}>
        <NavBar />
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t border-white/5 py-6 text-center text-white/30 text-sm px-4">
          <p className="mb-5">
            <a href={SISTER.url} className="inline-block bg-white/10 hover:bg-white/20 text-white text-base font-bold px-6 py-3 rounded-2xl transition-all">
              ⭐ Visit our sister site, {SISTER.name}
            </a>
          </p>
          <p>⛵ Flag Explorer — Discover the World, One Flag at a Time!</p>
          <p className="mt-2"><Link href="/privacy" className="inline-block p-2 text-white/70 underline hover:text-white">Privacy</Link></p>
        </footer>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
