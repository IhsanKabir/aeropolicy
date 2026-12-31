import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllRouteSlugs,
  getRouteBySlug,
  getPenaltiesForRoute,
  getCarrierName,
  getCarrierSlug,
} from "@/data/penalties";
import { getAirportByCode } from "@/data/airports";
import { AdUnit } from "@/components/monetization/AdSense";
import { TravelInsuranceCTA, RouteFlightSearch, TripComCTA, BookingPartnerStrip } from "@/components/monetization/AffiliateLinks";
import { breadcrumbJsonLd, canonicalUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ route: string }>;
}

export async function generateStaticParams() {
  return getAllRouteSlugs().map((route) => ({ route }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { route: routeSlug } = await params;
  const route = getRouteBySlug(routeSlug);
  if (!route) return { title: "Not Found" };

  return {
    title: `${route.origin}-${route.destination} Fare Penalties — Reissue & Refund by Airline`,
    description: `Compare reissue and refund penalties for ${route.origin} to ${route.destination} across ${route.carrierCount} airlines. Before-24h, within-24h, and no-show penalty amounts by fare class.`,
    alternates: { canonical: canonicalUrl(`/penalties/${routeSlug}`) },
  };
}

export default async function RoutePenaltyPage({ params }: Props) {
  const { route: routeSlug } = await params;
  const route = getRouteBySlug(routeSlug);
  if (!route) notFound();

  const allPenalties = getPenaltiesForRoute(routeSlug);

  // Split into two directions
  const outbound = allPenalties.filter(
    (p) => p.origin === route.origin && p.destination === route.destination
  );
  const inbound = allPenalties.filter(
    (p) => p.origin === route.destination && p.destination === route.origin
  );

  const originAirport = getAirportByCode(route.origin);
  const destAirport = getAirportByCode(route.destination);

  // JSON-LD
  const pageUrl = canonicalUrl(`/penalties/${routeSlug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${route.origin}-${route.destination} Fare Penalties`,
    description: `Reissue and refund penalty comparison for ${route.origin} to ${route.destination}`,
    dateModified: "2026-12-31",
    url: pageUrl,
    author: { "@type": "Organization", name: "FareDecode" },
    publisher: { "@type": "Organization", name: "FareDecode" },
  };

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Fare Penalties", href: "/penalties" },
    { name: route.display, href: `/penalties/${routeSlug}` },
  ]);

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <Link href="/penalties" className="hover:text-foreground">Fare Penalties</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{route.display}</span>
      </nav>

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          {route.origin} ↔ {route.destination} Fare Penalties
        </h1>
        <p className="mt-2 text-muted">
          {originAirport ? `${originAirport.city} (${originAirport.code})` : route.origin}
          {" → "}
          {destAirport ? `${destAirport.city} (${destAirport.code})` : route.destination}
          {" · "}
          {route.carrierCount} airlines · {route.penaltyCount} fare rules
        </p>
      </div>

      {/* Legend */}
      <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
        <p className="text-sm font-medium text-blue-800 mb-1">Reading This Table</p>
        <div className="text-xs text-blue-700 space-y-0.5">
          <p><strong>B24</strong> = Before 24 hours of departure</p>
          <p><strong>W24</strong> = Within 24 hours of departure</p>
          <p><strong>NS</strong> = No-show (after departure)</p>
          <p><strong>RBDs</strong> = Reservation Booking Designator (fare classes)</p>
        </div>
      </div>

      {/* Outbound Direction */}
      {outbound.length > 0 && (
        <DirectionTable
          title={`${route.origin} → ${route.destination}`}
          penalties={outbound}
        />
      )}

      {/* Inbound Direction */}
      {inbound.length > 0 && (
        <DirectionTable
          title={`${route.destination} → ${route.origin}`}
          penalties={inbound}
        />
      )}

      {/* Route Flight Search Affiliate */}
      <RouteFlightSearch
        origin={route.origin}
        destination={route.destination}
        originCity={originAirport?.city}
        destCity={destAirport?.city}
      />

      {/* Trip.com CTA */}
      <TripComCTA
        origin={route.origin}
        destination={route.destination}
        originCity={originAirport?.city}
        destCity={destAirport?.city}
      />

      {/* Multi-partner comparison */}
      <BookingPartnerStrip origin={route.origin} destination={route.destination} />

      {/* Ad Unit */}
      <AdUnit slot="penalty-mid" format="horizontal" className="my-2" />

      {/* Travel Insurance — relevant for penalty pages */}
      <TravelInsuranceCTA />

      {/* Related Routes */}
      <section>
        <h2 className="text-lg font-semibold mb-3">Other Routes</h2>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/penalties"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm hover:border-accent/30 transition-colors"
          >
            View All Routes &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}

function DirectionTable({
  title,
  penalties,
}: {
  title: string;
  penalties: Array<{
    id: string;
    carrier: string;
    rbds: string;
    currency: string;
    reissue_b24: string;
    reissue_w24: string;
    reissue_ns: string;
    refund_b24: string;
    refund_w24: string;
    refund_ns: string;
  }>;
}) {
  // Group by carrier
  const carriers = [...new Set(penalties.map((p) => p.carrier))];
  const currency = penalties[0]?.currency ?? "USD";

  return (
    <section>
      <h2 className="text-xl font-bold mb-1">{title}</h2>
      <p className="text-xs text-muted mb-4">Currency: {currency}</p>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-surface border-b border-border">
              <th className="px-3 py-2.5 text-left font-semibold">Airline</th>
              <th className="px-3 py-2.5 text-left font-semibold">RBDs</th>
              <th className="px-2 py-2.5 text-center font-semibold text-green-700" colSpan={3}>
                Reissue
              </th>
              <th className="px-2 py-2.5 text-center font-semibold text-red-700" colSpan={3}>
                Refund
              </th>
            </tr>
            <tr className="bg-surface/50 border-b border-border text-xs text-muted">
              <th className="px-3 py-1.5"></th>
              <th className="px-3 py-1.5"></th>
              <th className="px-2 py-1.5 text-center">B24</th>
              <th className="px-2 py-1.5 text-center">W24</th>
              <th className="px-2 py-1.5 text-center">NS</th>
              <th className="px-2 py-1.5 text-center">B24</th>
              <th className="px-2 py-1.5 text-center">W24</th>
              <th className="px-2 py-1.5 text-center">NS</th>
            </tr>
          </thead>
          <tbody>
            {carriers.map((carrier) => {
              const carrierPenalties = penalties.filter((p) => p.carrier === carrier);
              const slug = getCarrierSlug(carrier);
              return carrierPenalties.map((p, idx) => (
                <tr
                  key={p.id}
                  className="border-b border-border last:border-0 hover:bg-surface/80"
                >
                  {idx === 0 && (
                    <td
                      className="px-3 py-2 font-medium align-top"
                      rowSpan={carrierPenalties.length}
                    >
                      {slug ? (
                        <Link href={`/airlines/${slug}`} className="text-accent hover:underline">
                          {carrier}
                        </Link>
                      ) : (
                        <span className="font-mono">{carrier}</span>
                      )}
                      <span className="block text-xs text-muted">{getCarrierName(carrier)}</span>
                    </td>
                  )}
                  <td className="px-3 py-2 text-xs font-mono">{p.rbds}</td>
                  <td className="px-2 py-2 text-center text-xs">{p.reissue_b24}</td>
                  <td className="px-2 py-2 text-center text-xs">{p.reissue_w24}</td>
                  <td className="px-2 py-2 text-center text-xs">{p.reissue_ns}</td>
                  <td className="px-2 py-2 text-center text-xs">{p.refund_b24}</td>
                  <td className="px-2 py-2 text-center text-xs">{p.refund_w24}</td>
                  <td className="px-2 py-2 text-center text-xs">{p.refund_ns}</td>
                </tr>
              ));
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
