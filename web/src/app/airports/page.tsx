import type { Metadata } from "next";
import Link from "next/link";
import { airports } from "@/data/airports";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Airport Tax Rates — All Airports",
  description:
    "Look up airport tax breakdowns for airports worldwide. Tax codes, amounts, categories, and effective dates extracted from GDS data.",
  alternates: { canonical: canonicalUrl("/airports") },
};

export default function AirportsPage() {
  const countries = [...new Set(airports.map((a) => a.country))].sort();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Airport Tax Rates</h1>
        <p className="mt-2 text-muted">
          Tax code breakdowns for {airports.length} airports worldwide.
          Data extracted from Travelport GDS FTAX commands.
        </p>
      </div>

      {countries.map((country) => {
        const countryAirports = airports
          .filter((a) => a.country === country)
          .sort((a, b) => a.code.localeCompare(b.code));

        return (
          <section key={country}>
            <h2 className="text-lg font-semibold mb-3 text-muted">{country}</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {countryAirports.map((airport) => (
                <Link
                  key={airport.code}
                  href={`/airports/${airport.code}`}
                  className="rounded-lg border border-border bg-surface p-4 hover:border-accent/30 hover:shadow-sm transition-all"
                >
                  <p className="font-mono font-bold text-xl text-accent">{airport.code}</p>
                  <p className="text-sm font-medium mt-1 truncate">{airport.name}</p>
                  <p className="text-xs text-muted mt-0.5">
                    {airport.city} &middot; {airport.taxCount} taxes
                  </p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
