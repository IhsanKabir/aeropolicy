import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAirportByCode, getTaxesForAirport, getAllAirportCodes } from "@/data/airports";
import { getAirlinesForAirport, getRoutesForAirport } from "@/data/penalties";
import { AirportFlightSearch, HotelSearchCTA } from "@/components/monetization/AffiliateLinks";
import { breadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ code: string }>;
}

export async function generateStaticParams() {
  return getAllAirportCodes().map((code) => ({ code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const airport = getAirportByCode(code);
  if (!airport) return { title: "Airport Not Found" };

  return {
    title: `${airport.code} Airport Tax Rates — ${airport.name}`,
    description: `Complete tax breakdown for ${airport.name} (${airport.code}), ${airport.city}, ${airport.country}. Tax codes, amounts, categories, and status.`,
    alternates: { canonical: canonicalUrl(`/airports/${code.toUpperCase()}`) },
  };
}

export default async function AirportTaxPage({ params }: Props) {
  const { code } = await params;
  const airportCode = code.toUpperCase();

  if (!/^[A-Z]{3}$/.test(airportCode)) notFound();

  const airport = getAirportByCode(airportCode);
  if (!airport) notFound();

  const taxes = getTaxesForAirport(airportCode);
  const servingAirlines = getAirlinesForAirport(airportCode);
  const airportRoutes = getRoutesForAirport(airportCode);

  // Group taxes by category
  const grouped: Record<string, typeof taxes> = {};
  for (const tax of taxes) {
    const cat = tax.category ?? "Other";
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(tax);
  }

  // Calculate total
  const totalByCurrency: Record<string, number> = {};
  for (const tax of taxes.filter((t) => t.status === "current")) {
    const key = tax.currency;
    totalByCurrency[key] = (totalByCurrency[key] ?? 0) + tax.amount;
  }

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Airports", href: "/airports" },
    { name: `${airportCode} — ${airport.city}`, href: `/airports/${airportCode}` },
  ]);

  const airportJsonLd = {
    "@context": "https://schema.org",
    "@type": "Airport",
    name: airport.name,
    iataCode: airportCode,
    address: {
      "@type": "PostalAddress",
      addressLocality: airport.city,
      addressCountry: airport.country,
    },
  };

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(airportJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href="/airports" className="hover:text-foreground">Airports</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{airportCode}</span>
      </nav>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          <span className="font-mono text-accent">{airportCode}</span> Tax Rates
        </h1>
        <p className="text-muted mt-1">
          {airport.name} &middot; {airport.city}, {airport.country}
        </p>
      </div>

      {/* Total Summary */}
      {Object.entries(totalByCurrency).length > 0 && (
        <div className="rounded-xl border border-border bg-accent-light/50 p-5">
          <p className="text-sm font-semibold text-muted uppercase tracking-wider">Total Current Taxes</p>
          <div className="flex flex-wrap gap-4 mt-2">
            {Object.entries(totalByCurrency).map(([currency, total]) => (
              <p key={currency} className="text-2xl font-bold text-accent">
                {currency} {total.toFixed(2)}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Tax Table by Category */}
      {Object.entries(grouped).length > 0 ? (
        <div className="space-y-6">
          {Object.entries(grouped).map(([category, categoryTaxes]) => (
            <div key={category} className="rounded-xl border border-border bg-surface overflow-hidden">
              <div className="border-b border-border px-5 py-3 bg-gray-50">
                <h2 className="font-semibold text-sm uppercase tracking-wider text-muted">{category}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="px-5 py-3 font-medium text-muted">Code</th>
                      <th className="px-5 py-3 font-medium text-muted">Tax Name</th>
                      <th className="px-5 py-3 font-medium text-muted text-right">Amount</th>
                      <th className="px-5 py-3 font-medium text-muted">Currency</th>
                      <th className="px-5 py-3 font-medium text-muted">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {categoryTaxes.map((tax, i) => (
                      <tr key={i} className={tax.status === "expired" ? "opacity-50" : ""}>
                        <td className="px-5 py-3 font-mono font-semibold text-accent">{tax.taxCode}</td>
                        <td className="px-5 py-3">{tax.taxName}</td>
                        <td className="px-5 py-3 text-right font-mono">{tax.amount.toFixed(2)}</td>
                        <td className="px-5 py-3">{tax.currency}</td>
                        <td className="px-5 py-3">
                          <span
                            className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                              tax.status === "current"
                                ? "bg-green-100 text-green-700"
                                : tax.status === "future"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {tax.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-surface p-8 text-center">
          <p className="text-muted">
            Tax data for {airportCode} is being processed.
          </p>
        </div>
      )}

      {/* Flight Search Affiliate */}
      <AirportFlightSearch airportCode={airportCode} cityName={airport.city} />

      {/* Hotel Search Affiliates */}
      <HotelSearchCTA cityName={airport.city} airportCode={airportCode} />
      {/* Airlines serving this airport */}
      {servingAirlines.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-3">Airlines at {airportCode}</h2>
          <div className="flex flex-wrap gap-2">
            {servingAirlines.map((a) => (
              a.slug ? (
                <Link
                  key={a.code}
                  href={`/airlines/${a.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm hover:border-accent/30 transition-colors"
                >
                  <span className="font-mono text-accent font-semibold">{a.code}</span>
                  {a.name}
                </Link>
              ) : (
                <span
                  key={a.code}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm"
                >
                  <span className="font-mono text-muted font-semibold">{a.code}</span>
                  {a.name}
                </span>
              )
            ))}
          </div>
        </section>
      )}

      {/* Penalty routes from this airport */}
      {airportRoutes.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-3">Fare Penalty Routes from {airportCode}</h2>
          <div className="flex flex-wrap gap-2">
            {airportRoutes.map((r) => (
              <Link
                key={r.slug}
                href={`/penalties/${r.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm hover:border-accent/30 transition-colors"
              >
                <span className="font-mono text-accent font-semibold">{r.display}</span>
                <span className="text-muted">{r.carrierCount} airlines</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Source Note */}
      <p className="text-xs text-muted">
        Tax data extracted from Travelport GDS FTAX commands. Rates may vary by passenger type,
        route, and airline. Always verify with the airline or GDS for ticketing purposes.
      </p>
    </div>
  );
}
