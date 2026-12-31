import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { AdSenseScript } from "@/components/monetization/AdSense";
import { GoogleAnalytics, TravelpayoutsDrive } from "@/components/monetization/Analytics";
import { MobileNav } from "@/components/MobileNav";
import { SearchBar } from "@/components/SearchBar";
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
  title: {
    default: "FareDecode — Airline Policies, Airport Taxes & Fare Rules",
    template: "%s | FareDecode",
  },
  description:
    "Structured, verified airline policy data: ADM rules, name change fees, refund policies, cancellation terms, airport taxes, and fare penalties for 50+ airlines worldwide.",
  keywords: [
    "airline policy",
    "ADM policy",
    "airline name change policy",
    "flight cancellation policy",
    "airport tax",
    "fare rules",
    "airline baggage policy",
    "refund policy",
    "travel agent resources",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "FareDecode",
    title: "FareDecode — Airline Policies, Airport Taxes & Fare Rules",
    description:
      "Structured, verified airline policy data for travel professionals and travelers worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FareDecode — Airline Policies, Airport Taxes & Fare Rules",
    description:
      "Structured, verified airline policy data for travel professionals and travelers worldwide.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? undefined,
  },
};

function Header() {
  return (
    <header className="border-b border-border bg-surface sticky top-0 z-50 relative">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight shrink-0">
          <span className="text-accent text-2xl">✈</span>
          <span>FareDecode</span>
        </Link>
        <SearchBar />
        <div className="hidden sm:flex items-center gap-6 text-sm font-medium">
          <Link href="/airlines" className="text-muted hover:text-foreground transition-colors">
            Airlines
          </Link>
          <Link href="/airports" className="text-muted hover:text-foreground transition-colors">
            Airport Taxes
          </Link>
          <Link href="/penalties" className="text-muted hover:text-foreground transition-colors">
            Fare Penalties
          </Link>
          <Link href="/compare" className="text-muted hover:text-foreground transition-colors">
            Compare
          </Link>
        </div>
        <MobileNav />
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <p className="font-semibold mb-2">FareDecode</p>
            <p className="text-sm text-muted">
              Structured, verified airline policy data for travel professionals worldwide.
            </p>
          </div>
          <div>
            <p className="font-semibold mb-2">Resources</p>
            <ul className="space-y-1 text-sm text-muted">
              <li><Link href="/airlines" className="hover:text-foreground">All Airlines</Link></li>
              <li><Link href="/airports" className="hover:text-foreground">Airport Taxes</Link></li>
              <li><Link href="/penalties" className="hover:text-foreground">Fare Penalties</Link></li>
              <li><Link href="/compare" className="hover:text-foreground">Policy Comparison</Link></li>
              <li><Link href="/about" className="hover:text-foreground">About & Methodology</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-2">Policy Types</p>
            <ul className="space-y-1 text-sm text-muted">
              <li><Link href="/compare/adm" className="hover:text-foreground">ADM Policies</Link></li>
              <li><Link href="/compare/name-change" className="hover:text-foreground">Name Change</Link></li>
              <li><Link href="/compare/cancellation" className="hover:text-foreground">Cancellation</Link></li>
              <li><Link href="/compare/refund" className="hover:text-foreground">Refund</Link></li>
              <li><Link href="/compare/baggage" className="hover:text-foreground">Baggage</Link></li>
              <li><Link href="/compare/booking" className="hover:text-foreground">Booking Rules</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-4 text-center text-xs text-muted">
          <p>Data sourced from official airline publications and GDS systems. Last updated December 2026.</p>
          <p className="mt-1">
            &copy; 2026 FareDecode. All rights reserved.
            {" · "}
            <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
          </p>
          <p className="mt-1 text-[10px]">
            FareDecode contains affiliate links. We may earn commissions from qualifying purchases at no cost to you.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <AdSenseScript />
        <GoogleAnalytics />
        <TravelpayoutsDrive />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
