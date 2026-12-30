/**
 * Affiliate link components for travel partners.
 *
 * Skyscanner/Travelpayouts: Flight booking CTA on airline pages
 * Amazon: Luggage recommendations on baggage pages
 *
 * All links use rel="nofollow sponsored" per Google guidelines.
 * Affiliate IDs configured via env vars — renders without them in dev.
 */

const TRAVELPAYOUTS_MARKER = process.env.NEXT_PUBLIC_TRAVELPAYOUTS_MARKER ?? "";
const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG ?? "";

/**
 * "Search flights" CTA linking to Skyscanner via Travelpayouts.
 * Falls back to a generic Skyscanner link if no affiliate marker set.
 */
export function FlightSearchCTA({
  airlineName,
  iataCode,
}: {
  airlineName: string;
  iataCode: string;
}) {
  const baseUrl = TRAVELPAYOUTS_MARKER
    ? `https://www.travelpayouts.com/click?shmarker=${TRAVELPAYOUTS_MARKER}&prg=skyscanner&campaign_id=1&trs=airline&airline=${iataCode}`
    : `https://www.skyscanner.com/transport/flights/?carrier=${iataCode}`;

  return (
    <div className="rounded-xl border border-accent/20 bg-gradient-to-r from-accent-light/50 to-blue-50 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="font-semibold">Book {airlineName} Flights</p>
          <p className="text-sm text-muted mt-0.5">
            Compare prices across booking sites
          </p>
        </div>
        <a
          href={baseUrl}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 transition-colors shrink-0"
        >
          Search Flights
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <p className="text-[10px] text-muted mt-2">
        We may earn a commission when you book through our links. This helps keep FareDecode free.
      </p>
    </div>
  );
}

/**
 * Inline flight link — smaller, for embedding within content.
 */
export function FlightLink({
  airlineName,
  iataCode,
  children,
}: {
  airlineName: string;
  iataCode: string;
  children?: React.ReactNode;
}) {
  const baseUrl = TRAVELPAYOUTS_MARKER
    ? `https://www.travelpayouts.com/click?shmarker=${TRAVELPAYOUTS_MARKER}&prg=skyscanner&campaign_id=1&trs=airline&airline=${iataCode}`
    : `https://www.skyscanner.com/transport/flights/?carrier=${iataCode}`;

  return (
    <a
      href={baseUrl}
      target="_blank"
      rel="nofollow sponsored noopener"
      className="text-accent hover:underline"
    >
      {children ?? `Book ${airlineName} flights`}
    </a>
  );
}

/**
 * Luggage product recommendation for baggage pages.
 * Links to Amazon search with affiliate tag.
 */
export function LuggageAffiliate({
  cabinSize,
}: {
  cabinSize?: string;
}) {
  const searchQuery = cabinSize
    ? `carry on luggage ${cabinSize}`
    : "carry on luggage cabin approved";

  const amazonUrl = AMAZON_TAG
    ? `https://www.amazon.com/s?k=${encodeURIComponent(searchQuery)}&tag=${AMAZON_TAG}`
    : `https://www.amazon.com/s?k=${encodeURIComponent(searchQuery)}`;

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <p className="font-semibold mb-1">Need Cabin-Approved Luggage?</p>
      <p className="text-sm text-muted">
        Find carry-on bags that meet {cabinSize ? `the ${cabinSize} size limit` : "airline size requirements"}.
      </p>
      <a
        href={amazonUrl}
        target="_blank"
        rel="nofollow sponsored noopener"
        className="inline-flex items-center gap-1.5 mt-3 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:border-accent/30 hover:shadow-sm transition-all"
      >
        Shop Carry-On Bags
        <span aria-hidden="true">&rarr;</span>
      </a>
      <p className="text-[10px] text-muted mt-2">
        As an Amazon Associate, we earn from qualifying purchases.
      </p>
    </div>
  );
}

/**
 * Travel insurance affiliate CTA — relevant on cancellation/refund pages.
 */
export function TravelInsuranceCTA() {
  return (
    <div className="rounded-xl border border-green-200 bg-green-50 p-5">
      <p className="font-semibold text-green-900 mb-1">Protect Your Trip</p>
      <p className="text-sm text-green-800">
        Travel insurance can cover cancellation fees, medical emergencies, and lost baggage.
        Compare plans from top providers.
      </p>
      <a
        href="https://www.skyscanner.com/travel-insurance"
        target="_blank"
        rel="nofollow sponsored noopener"
        className="inline-flex items-center gap-1.5 mt-3 rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800 transition-colors"
      >
        Compare Insurance Plans
        <span aria-hidden="true">&rarr;</span>
      </a>
      <p className="text-[10px] text-green-700 mt-2">
        We may earn a commission from partner links.
      </p>
    </div>
  );
}

/**
 * Airport flight search — "Find flights from DAC" CTA for airport tax pages.
 */
export function AirportFlightSearch({
  airportCode,
  cityName,
}: {
  airportCode: string;
  cityName: string;
}) {
  const url = TRAVELPAYOUTS_MARKER
    ? `https://www.travelpayouts.com/click?shmarker=${TRAVELPAYOUTS_MARKER}&prg=skyscanner&campaign_id=1&trs=airport&origin=${airportCode}`
    : `https://www.skyscanner.com/transport/flights/${airportCode.toLowerCase()}/`;

  return (
    <div className="rounded-xl border border-accent/20 bg-gradient-to-r from-accent-light/50 to-blue-50 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="font-semibold">Flights from {cityName} ({airportCode})</p>
          <p className="text-sm text-muted mt-0.5">
            Compare prices to hundreds of destinations
          </p>
        </div>
        <a
          href={url}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 transition-colors shrink-0"
        >
          Search Flights
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <p className="text-[10px] text-muted mt-2">
        We may earn a commission when you book through our links.
      </p>
    </div>
  );
}

/**
 * Route flight search — "Find flights DAC → DXB" CTA for penalty pages.
 */
export function RouteFlightSearch({
  origin,
  destination,
  originCity,
  destCity,
}: {
  origin: string;
  destination: string;
  originCity?: string;
  destCity?: string;
}) {
  const url = TRAVELPAYOUTS_MARKER
    ? `https://www.travelpayouts.com/click?shmarker=${TRAVELPAYOUTS_MARKER}&prg=skyscanner&campaign_id=1&trs=route&origin=${origin}&destination=${destination}`
    : `https://www.skyscanner.com/transport/flights/${origin.toLowerCase()}/${destination.toLowerCase()}/`;

  const displayOrigin = originCity ? `${originCity} (${origin})` : origin;
  const displayDest = destCity ? `${destCity} (${destination})` : destination;

  return (
    <div className="rounded-xl border border-accent/20 bg-gradient-to-r from-accent-light/50 to-blue-50 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="font-semibold">{displayOrigin} → {displayDest}</p>
          <p className="text-sm text-muted mt-0.5">
            Compare fares across airlines for this route
          </p>
        </div>
        <a
          href={url}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 transition-colors shrink-0"
        >
          Compare Fares
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <p className="text-[10px] text-muted mt-2">
        We may earn a commission when you book through our links.
      </p>
    </div>
  );
}

/**
 * Hotel booking CTA — for airport pages linking to Booking.com via Travelpayouts.
 */
export function HotelSearchCTA({
  cityName,
  airportCode,
}: {
  cityName: string;
  airportCode: string;
}) {
  const url = TRAVELPAYOUTS_MARKER
    ? `https://www.travelpayouts.com/click?shmarker=${TRAVELPAYOUTS_MARKER}&prg=booking&campaign_id=1&trs=hotel&city=${encodeURIComponent(cityName)}`
    : `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(cityName + " airport")}`;

  return (
    <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="font-semibold text-purple-900">Hotels near {airportCode}</p>
          <p className="text-sm text-purple-700 mt-0.5">
            Find accommodation near {cityName} airport
          </p>
        </div>
        <a
          href={url}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-purple-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-800 transition-colors shrink-0"
        >
          Find Hotels
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <p className="text-[10px] text-purple-600 mt-2">
        We may earn a commission when you book through our links.
      </p>
    </div>
  );
}
