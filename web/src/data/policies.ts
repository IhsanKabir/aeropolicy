import type { PolicyRule } from "@/lib/types";

/**
 * Seed policy rules — extracted from user's 17 airline PDFs + Excel data.
 * This is a representative subset; full data will come from the ingestion pipeline.
 */
export const policyRules: PolicyRule[] = [
  // ── Qatar Airways ──────────────────────────────────────────────────
  {
    id: "qr-adm-001",
    airlineSlug: "qatar-airways",
    policyType: "adm",
    title: "Duplicate Booking ADM",
    description: "ADM issued for duplicate bookings (same passenger, same route, same date) if not resolved within the specified timeframe.",
    conditions: ["Same passenger name", "Same route", "Same travel date", "Multiple PNRs"],
    penaltyAmount: 50,
    penaltyCurrency: "USD",
    penaltyType: "fixed",
    timeWindow: "Must cancel duplicate within 24 hours of creation",
    exceptions: ["Codeshare bookings with different marketing carriers"],
    sourceDocument: "Qatar-Airways-Partner-Agency-Policies-v1.1.pdf",
    lastVerified: "2026-12-15",
    confidence: 0.9,
  },
  {
    id: "qr-adm-002",
    airlineSlug: "qatar-airways",
    policyType: "adm",
    title: "Churning/Speculative Booking ADM",
    description: "ADM for repeated booking and cancellation of the same itinerary (churning). Applies when segments are booked and cancelled more than the allowed threshold.",
    conditions: ["Same route booked and cancelled repeatedly", "Exceeds threshold within monitoring period"],
    penaltyAmount: 100,
    penaltyCurrency: "USD",
    penaltyType: "fixed",
    exceptions: ["Schedule changes by airline"],
    sourceDocument: "Qatar-Airways-Partner-Agency-Policies-v1.1.pdf",
    lastVerified: "2026-12-15",
    confidence: 0.85,
  },
  {
    id: "qr-name-001",
    airlineSlug: "qatar-airways",
    policyType: "name-change",
    title: "Passenger Name Correction",
    description: "Minor name corrections (up to 3 characters) permitted free of charge. Full name changes require ticket cancellation and rebooking.",
    conditions: ["Minor correction: up to 3 characters", "Must be same passenger"],
    penaltyType: "free",
    timeWindow: "Before departure",
    beforeAfterDeparture: "before",
    exceptions: ["Full name changes not permitted — must cancel and rebook"],
    sourceDocument: "Qatar-Airways-Partner-Agency-Policies-v1.1.pdf",
    lastVerified: "2026-12-15",
    confidence: 0.9,
  },
  {
    id: "qr-cancel-001",
    airlineSlug: "qatar-airways",
    policyType: "cancellation",
    title: "Ticket Cancellation Policy",
    description: "Cancellation permitted per fare rules. Refundable tickets: full refund minus cancellation fee. Non-refundable: taxes only.",
    conditions: ["Fare rules apply", "Must cancel before departure"],
    penaltyType: "fare_difference",
    beforeAfterDeparture: "before",
    exceptions: ["24-hour free cancellation on tickets purchased 7+ days before departure"],
    sourceDocument: "Qatar-Airways-Partner-Agency-Policies-v1.1.pdf",
    lastVerified: "2026-12-15",
    confidence: 0.85,
  },

  // ── Singapore Airlines ─────────────────────────────────────────────
  {
    id: "sq-booking-001",
    airlineSlug: "singapore-airlines",
    policyType: "booking",
    title: "GDS Booking Policy",
    description: "All bookings must be ticketed within the specified time limit. Unticketed bookings will be automatically cancelled.",
    conditions: ["Ticket time limit per fare rules", "Valid contact information required", "OSI/SSR for special services"],
    exceptions: ["Group bookings have separate policies"],
    sourceDocument: "Singapore Airlines-GDS-Booking-Policy.pdf",
    lastVerified: "2026-12-10",
    confidence: 0.9,
  },
  {
    id: "sq-name-001",
    airlineSlug: "singapore-airlines",
    policyType: "name-change",
    title: "Name Change Policy",
    description: "Name corrections for minor spelling errors permitted. Name transfers between passengers are not allowed.",
    conditions: ["Minor spelling corrections only", "Same passenger identity"],
    penaltyType: "free",
    exceptions: ["Name transfers not permitted", "Legal name changes require documentation"],
    sourceDocument: "Singapore Airlines-GDS-Booking-Policy.pdf",
    lastVerified: "2026-12-10",
    confidence: 0.85,
  },

  // ── Biman Bangladesh ───────────────────────────────────────────────
  {
    id: "bg-adm-001",
    airlineSlug: "biman-bangladesh",
    policyType: "adm",
    title: "Inactive Segment ADM",
    description: "ADM issued for segments held without ticketing beyond the permitted time limit.",
    conditions: ["Segments not ticketed within time limit", "No valid ticket number in PNR"],
    penaltyAmount: 30,
    penaltyCurrency: "USD",
    penaltyType: "fixed",
    sourceDocument: "BIMAN BANGLADESH Booking-Policy.pdf",
    lastVerified: "2026-12-05",
    confidence: 0.85,
  },
  {
    id: "bg-booking-001",
    airlineSlug: "biman-bangladesh",
    policyType: "booking",
    title: "GDS Booking Rules",
    description: "All GDS bookings must comply with ticketing time limits. Passive segments and fictitious bookings are strictly prohibited.",
    conditions: ["Ticket within time limit", "No passive segments", "No fictitious names"],
    exceptions: [],
    sourceDocument: "BIMAN BANGLADESH Booking-Policy.pdf",
    lastVerified: "2026-12-05",
    confidence: 0.9,
  },

  // ── Saudi Arabian Airlines ─────────────────────────────────────────
  {
    id: "sv-adm-001",
    airlineSlug: "saudi-arabian-airlines",
    policyType: "adm",
    title: "GDS Policy Violation ADM",
    description: "ADM issued for violations including churning, duplicate segments, fictitious bookings, and passive segments.",
    conditions: ["Churning detected", "Duplicate segments", "Fictitious bookings", "Passive segments in PNR"],
    penaltyAmount: 75,
    penaltyCurrency: "USD",
    penaltyType: "fixed",
    sourceDocument: "Saudi Arabian Airlines GDS Policy.pdf",
    lastVerified: "2026-12-12",
    confidence: 0.85,
  },
  {
    id: "sv-noshow-001",
    airlineSlug: "saudi-arabian-airlines",
    policyType: "no-show",
    title: "No-Show Policy",
    description: "No-show passengers forfeit the ticket value. Rebooking may be possible with applicable fees depending on fare type.",
    conditions: ["Passenger did not board", "No prior cancellation"],
    penaltyType: "forfeiture",
    exceptions: ["Flex fares may allow rebooking with fee"],
    sourceDocument: "Saudi Arabian Airlines GDS Policy.pdf",
    lastVerified: "2026-12-12",
    confidence: 0.8,
  },

  // ── flydubai ───────────────────────────────────────────────────────
  {
    id: "fz-adm-001",
    airlineSlug: "flydubai",
    policyType: "adm",
    title: "ADM Policy",
    description: "ADM issued for booking policy violations. Admin fee applies per violation incident.",
    conditions: ["Duplicate bookings", "Churning", "Inactive segments", "Passive segments"],
    penaltyAmount: 50,
    penaltyCurrency: "USD",
    penaltyType: "fixed",
    sourceDocument: "flydubai-ADM-Policy_tcm8-51848.pdf",
    lastVerified: "2026-12-07",
    confidence: 0.85,
  },

  // ── Cathay Pacific ─────────────────────────────────────────────────
  {
    id: "cx-adm-001",
    airlineSlug: "cathay-pacific",
    policyType: "adm",
    title: "ADCM Policy",
    description: "Agency Debit/Credit Memo policy for booking violations. Covers duplicate, fictitious, and churning violations.",
    conditions: ["Duplicate bookings across GDS", "Fictitious bookings", "Churning activity"],
    penaltyAmount: 50,
    penaltyCurrency: "USD",
    penaltyType: "fixed",
    sourceDocument: "Cathay Pacific Airways Limited_BD_ADCM.pdf",
    lastVerified: "2026-12-06",
    confidence: 0.85,
  },

  // ── China Southern ─────────────────────────────────────────────────
  {
    id: "cz-adm-001",
    airlineSlug: "china-southern",
    policyType: "adm",
    title: "ADM Policy",
    description: "ADM for GDS booking violations including duplicate bookings and policy non-compliance.",
    conditions: ["Duplicate bookings", "Policy violations"],
    penaltyAmount: 60,
    penaltyCurrency: "USD",
    penaltyType: "fixed",
    sourceDocument: "China Southern Airlines Updated ADM POLICY-CZ.pdf",
    lastVerified: "2026-12-04",
    confidence: 0.8,
  },

  // ── Kuwait Airways ─────────────────────────────────────────────────
  {
    id: "ku-adm-001",
    airlineSlug: "kuwait-airways",
    policyType: "adm",
    title: "ADM Policy",
    description: "ADM for booking policy violations including churning, duplicate, and fictitious bookings.",
    conditions: ["Churning", "Duplicate segments", "Fictitious bookings"],
    penaltyAmount: 50,
    penaltyCurrency: "USD",
    penaltyType: "fixed",
    sourceDocument: "KUWAIT AIRWAYS-ADM-POLICY.pdf",
    lastVerified: "2026-12-01",
    confidence: 0.85,
  },

  // ── Oman Air ───────────────────────────────────────────────────────
  {
    id: "wy-adm-001",
    airlineSlug: "oman-air",
    policyType: "adm",
    title: "ADM Policy",
    description: "ADM issued for violations of GDS booking policies including but not limited to duplicate and speculative bookings.",
    conditions: ["Duplicate bookings", "Speculative bookings", "Passive segments"],
    penaltyAmount: 50,
    penaltyCurrency: "USD",
    penaltyType: "fixed",
    sourceDocument: "oman-air-ADM-Policy.pdf",
    lastVerified: "2026-12-03",
    confidence: 0.85,
  },

  // ── Thai Airways ───────────────────────────────────────────────────
  {
    id: "tg-booking-001",
    airlineSlug: "thai-airways",
    policyType: "booking",
    title: "GDS Booking Policy",
    description: "All bookings must comply with Thai Airways GDS policies. Violations subject to ADM.",
    conditions: ["Ticket within time limit", "No churning", "No duplicate segments", "No passive segments"],
    sourceDocument: "THAI AIRWAYS-GDS-Booking-Policy-eff01JUL24.pdf",
    lastVerified: "2026-12-10",
    confidence: 0.9,
  },

  // ── Malaysia Airlines ──────────────────────────────────────────────
  {
    id: "mh-booking-001",
    airlineSlug: "malaysia-airlines",
    policyType: "booking",
    title: "GDS Booking Policy",
    description: "Malaysia Airlines booking policy requiring compliance with ticketing deadlines and booking integrity rules.",
    conditions: ["Ticket time limit compliance", "No speculative bookings", "Accurate passenger data"],
    sourceDocument: "MALAYSIA AIRLINES_booking_Policy.pdf",
    lastVerified: "2026-12-08",
    confidence: 0.9,
  },

  // ── Air India ──────────────────────────────────────────────────────
  {
    id: "ai-booking-001",
    airlineSlug: "air-india",
    policyType: "booking",
    title: "General Booking Policy",
    description: "Air India general booking policies covering ticketing requirements and GDS usage rules.",
    conditions: ["Comply with ticketing time limits", "Valid passenger information"],
    sourceDocument: "air-india-general-booking-policies.pdf",
    lastVerified: "2026-12-09",
    confidence: 0.85,
  },

  // ── Jazeera Airways ────────────────────────────────────────────────
  {
    id: "j9-booking-001",
    airlineSlug: "jazeera-airways",
    policyType: "booking",
    title: "Booking Policy",
    description: "Jazeera Airways booking and ticketing policy for GDS channels.",
    conditions: ["Ticket within specified time limit", "No duplicate bookings"],
    sourceDocument: "JAZEERA AIRWAYS Booking Policy.pdf",
    lastVerified: "2026-12-01",
    confidence: 0.85,
  },
];

export function getPoliciesForAirline(airlineSlug: string): PolicyRule[] {
  return policyRules.filter((p) => p.airlineSlug === airlineSlug);
}

export function getPoliciesByType(airlineSlug: string, policyType: string): PolicyRule[] {
  return policyRules.filter((p) => p.airlineSlug === airlineSlug && p.policyType === policyType);
}

export function getAllPoliciesByType(policyType: string): PolicyRule[] {
  return policyRules.filter((p) => p.policyType === policyType);
}
