import type { Metadata } from "next";
import Link from "next/link";
import { airlines } from "@/data/airlines";
import { airports } from "@/data/airports";
import { routes, penalties } from "@/data/penalties";
import { POLICY_TYPES } from "@/lib/types";
import { AdUnit } from "@/components/monetization/AdSense";
import { organizationJsonLd, websiteJsonLd, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "FareDecode — Airline Policies, Airport Taxes & Fare Penalties",
  description:
    "Look up verified airline ADM rules, name change fees, refund policies, airport tax breakdowns, and fare penalties. Sourced from official airline publications and GDS data.",
  alternates: {
    canonical: canonicalUrl("/"),
  },
};

export default function HomePage() {
  const airlineCount = airlines.length;
  const airportCount = airports.length;

  return (
    <div className="space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />

      {/* Hero */}
      <section className="text-center pt-8 pb-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Airline Policies,{" "}
          <span className="text-accent">Verified & Structured</span>
        </h1>
        <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
          Stop digging through scattered PDFs and outdated blog posts.
          Find exact airline ADM rules, name change fees, refund policies,
          airport taxes, and fare penalties — all in one place.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/airlines"
            className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
          >
            Browse {airlineCount} Airlines
          </Link>
          <Link
            href="/airports"
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold hover:bg-surface-hover transition-colors"
          >
            Airport Tax Lookup
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: "Airlines Covered", value: airlineCount.toString() },
          { label: "Airport Tax Profiles", value: airportCount.toString() },
          { label: "Fare Penalty Rules", value: penalties.length.toString() },
          { label: "Policy Types", value: POLICY_TYPES.length.toString() },
          { label: "Data Verified", value: "Dec 2026" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-surface p-4 text-center"
          >
            <p className="text-2xl font-bold text-accent">{stat.value}</p>
            <p className="text-xs text-muted mt-1">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Policy Types Grid */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Policy Categories</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POLICY_TYPES.map((pt) => (
            <Link
              key={pt.slug}
              href={`/compare/${pt.slug}`}
              className="group rounded-xl border border-border bg-surface p-5 hover:border-accent/30 hover:shadow-sm transition-all"
            >
              <span className="text-2xl">{pt.icon}</span>
              <h3 className="mt-2 font-semibold group-hover:text-accent transition-colors">
                {pt.label}
              </h3>
              <p className="mt-1 text-sm text-muted line-clamp-2">
                {pt.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Ad Unit — mid page */}
      <AdUnit slot="home-mid" format="horizontal" className="my-2" />

      {/* Airlines Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Airlines</h2>
          <Link href="/airlines" className="text-sm text-accent hover:underline">
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {airlines.slice(0, 9).map((airline) => (
            <Link
              key={airline.slug}
              href={`/airlines/${airline.slug}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4 hover:border-accent/30 hover:shadow-sm transition-all"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light text-accent font-bold text-sm shrink-0">
                {airline.iataCode}
              </div>
              <div className="min-w-0">
                <p className="font-medium truncate">{airline.name}</p>
                <p className="text-xs text-muted">
                  {airline.policyTypes.length} policies &middot; {airline.region}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Airport Taxes Preview */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Popular Airport Tax Lookups</h2>
          <Link href="/airports" className="text-sm text-accent hover:underline">
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {airports.slice(0, 10).map((airport) => (
            <Link
              key={airport.code}
              href={`/airports/${airport.code}`}
              className="rounded-lg border border-border bg-surface p-3 text-center hover:border-accent/30 hover:shadow-sm transition-all"
            >
              <p className="font-mono font-bold text-lg text-accent">{airport.code}</p>
              <p className="text-xs text-muted mt-1 truncate">{airport.city}</p>
              <p className="text-xs text-muted">{airport.taxCount} taxes</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Fare Penalties */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Fare Penalties by Route</h2>
          <Link href="/penalties" className="text-sm text-accent hover:underline">
            View all {routes.length} routes &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {routes.slice(0, 8).map((route) => (
            <Link
              key={route.slug}
              href={`/penalties/${route.slug}`}
              className="rounded-lg border border-border bg-surface p-3 text-center hover:border-accent/30 hover:shadow-sm transition-all"
            >
              <p className="font-mono font-bold text-lg text-accent">{route.display}</p>
              <p className="text-xs text-muted mt-1">{route.carrierCount} airlines</p>
              <p className="text-xs text-muted">{route.penaltyCount} fare rules</p>
            </Link>
          ))}
        </div>
      </section>

      {/* SEO Content */}
      <section className="rounded-xl border border-border bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-bold mb-4">Why FareDecode?</h2>
        <div className="space-y-3 text-sm text-muted leading-relaxed">
          <p>
            FareDecode provides <strong className="text-foreground">structured, verified airline policy data</strong> sourced
            directly from official airline publications, GDS terminals, and industry circulars.
            Unlike generic blog posts, every policy rule on FareDecode includes the specific
            fee amounts, timeframes, conditions, and source documents.
          </p>
          <p>
            Whether you&apos;re a <strong className="text-foreground">travel agent</strong> checking ADM thresholds before
            processing a booking, a <strong className="text-foreground">traveler</strong> looking up name change fees, or a
            <strong className="text-foreground"> developer</strong> building travel technology — FareDecode gives you the exact
            data you need in seconds.
          </p>
        </div>
      </section>
    </div>
  );
}
