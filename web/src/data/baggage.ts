/**
 * Structured baggage data per airline — allowances by cabin class,
 * carry-on dimensions, checked bag fees, and overweight/oversize fees.
 *
 * Data sourced from official airline websites and GDS BAGGAGE commands.
 */

export interface BaggageAllowance {
  cabin: "economy" | "business" | "first";
  fareFamily?: string;          // e.g. "Lite", "Flex", "Saver"
  checkedBags: number;          // number of free checked bags
  checkedWeightKg: number;      // per piece weight limit
  checkedWeightLb: number;
  totalWeightKg?: number;       // weight concept airlines (total allowance)
  extraBagFee?: string;         // e.g. "$75" or "BDT 5,000"
  extraBagCurrency?: string;
}

export interface CarryOn {
  pieces: number;
  weightKg: number;
  weightLb: number;
  dimensionsCm: string;        // e.g. "55 × 40 × 20"
  dimensionsIn: string;        // e.g. "22 × 16 × 8"
  personalItem: boolean;       // separate personal item allowed?
  personalItemDimensions?: string;
}

export interface OverweightFee {
  weightRangeKg: string;       // e.g. "23-32 kg"
  fee: string;                 // e.g. "$75"
  currency: string;
}

export interface OversizeFee {
  dimensionRange: string;      // e.g. "158-203 cm linear"
  fee: string;
  currency: string;
}

export interface AirlineBaggage {
  airlineSlug: string;
  iataCode: string;
  baggageSystem: "piece" | "weight";  // piece concept vs weight concept
  allowances: BaggageAllowance[];
  carryOn: CarryOn;
  overweightFees: OverweightFee[];
  oversizeFees: OversizeFee[];
  infantAllowance: string;
  sportEquipmentNote: string;
  lastVerified: string;
  sourceUrl?: string;
}

export const baggageData: AirlineBaggage[] = [
  // ── Qatar Airways ─────────────────────────────────────────────
  {
    airlineSlug: "qatar-airways",
    iataCode: "QR",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Lite", checkedBags: 1, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Classic", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Comfort", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
      { cabin: "first", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "50 × 37 × 25", dimensionsIn: "20 × 15 × 10", personalItem: true, personalItemDimensions: "Laptop bag or briefcase" },
    overweightFees: [
      { weightRangeKg: "24-32 kg", fee: "50-75", currency: "USD" },
      { weightRangeKg: "33-45 kg", fee: "150-200", currency: "USD" },
    ],
    oversizeFees: [
      { dimensionRange: "158-300 cm linear", fee: "150", currency: "USD" },
    ],
    infantAllowance: "1 checked bag up to 10 kg + collapsible stroller",
    sportEquipmentNote: "Golf, ski, and dive equipment accepted. Fees vary by route. Pre-booking recommended.",
    lastVerified: "2026-12-15",
  },

  // ── Emirates ──────────────────────────────────────────────────
  {
    airlineSlug: "emirates",
    iataCode: "EK",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Special", checkedBags: 1, checkedWeightKg: 20, checkedWeightLb: 44 },
      { cabin: "economy", fareFamily: "Saver", checkedBags: 1, checkedWeightKg: 25, checkedWeightLb: 55 },
      { cabin: "economy", fareFamily: "Flex", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Flex Plus", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
      { cabin: "first", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "55 × 38 × 20", dimensionsIn: "22 × 15 × 8", personalItem: true, personalItemDimensions: "Laptop bag, handbag, or briefcase" },
    overweightFees: [
      { weightRangeKg: "24-32 kg", fee: "50-75", currency: "USD" },
      { weightRangeKg: "33-45 kg", fee: "100-200", currency: "USD" },
    ],
    oversizeFees: [
      { dimensionRange: "Over 150 cm linear", fee: "100-300", currency: "USD" },
    ],
    infantAllowance: "1 checked bag up to 10 kg + collapsible stroller + car seat",
    sportEquipmentNote: "Golf, ski, surfboard, bicycle accepted. Fees based on route. Online pre-booking discounts available.",
    lastVerified: "2026-12-20",
  },

  // ── Singapore Airlines ────────────────────────────────────────
  {
    airlineSlug: "singapore-airlines",
    iataCode: "SQ",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Lite", checkedBags: 1, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Standard", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Flexi", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
      { cabin: "first", checkedBags: 3, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "55 × 40 × 20", dimensionsIn: "22 × 16 × 8", personalItem: true, personalItemDimensions: "Small personal item" },
    overweightFees: [
      { weightRangeKg: "24-32 kg", fee: "50-100", currency: "USD" },
    ],
    oversizeFees: [
      { dimensionRange: "Over 158 cm linear", fee: "150", currency: "USD" },
    ],
    infantAllowance: "1 checked bag up to 10 kg + collapsible stroller",
    sportEquipmentNote: "Sports equipment accepted as checked baggage. Excess fees apply if over allowance.",
    lastVerified: "2026-12-10",
  },

  // ── Thai Airways ──────────────────────────────────────────────
  {
    airlineSlug: "thai-airways",
    iataCode: "TG",
    baggageSystem: "weight",
    allowances: [
      { cabin: "economy", checkedBags: 1, checkedWeightKg: 20, checkedWeightLb: 44, totalWeightKg: 20 },
      { cabin: "economy", fareFamily: "Semi-Flex", checkedBags: 1, checkedWeightKg: 25, checkedWeightLb: 55, totalWeightKg: 25 },
      { cabin: "economy", fareFamily: "Full-Flex", checkedBags: 1, checkedWeightKg: 30, checkedWeightLb: 66, totalWeightKg: 30 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70, totalWeightKg: 40 },
      { cabin: "first", checkedBags: 3, checkedWeightKg: 32, checkedWeightLb: 70, totalWeightKg: 50 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "56 × 45 × 25", dimensionsIn: "22 × 18 × 10", personalItem: false },
    overweightFees: [
      { weightRangeKg: "Per extra kg", fee: "12-20", currency: "USD" },
    ],
    oversizeFees: [
      { dimensionRange: "Over 158 cm linear", fee: "100-200", currency: "USD" },
    ],
    infantAllowance: "10 kg checked allowance + collapsible stroller",
    sportEquipmentNote: "Golf and ski equipment count toward weight allowance. Excess weight fees apply.",
    lastVerified: "2026-12-10",
  },

  // ── Malaysia Airlines ─────────────────────────────────────────
  {
    airlineSlug: "malaysia-airlines",
    iataCode: "MH",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Lite", checkedBags: 0, checkedWeightKg: 0, checkedWeightLb: 0, extraBagFee: "MYR 60-250", extraBagCurrency: "MYR" },
      { cabin: "economy", fareFamily: "Basic", checkedBags: 1, checkedWeightKg: 25, checkedWeightLb: 55 },
      { cabin: "economy", fareFamily: "Flex", checkedBags: 2, checkedWeightKg: 25, checkedWeightLb: 55 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
      { cabin: "first", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "56 × 36 × 23", dimensionsIn: "22 × 14 × 9", personalItem: true, personalItemDimensions: "Laptop bag" },
    overweightFees: [
      { weightRangeKg: "26-32 kg", fee: "50-100", currency: "USD" },
    ],
    oversizeFees: [
      { dimensionRange: "Over 158 cm linear", fee: "150", currency: "USD" },
    ],
    infantAllowance: "1 checked bag up to 10 kg + collapsible stroller",
    sportEquipmentNote: "Golf bags and bicycles accepted. Must be pre-booked. Fees vary by route.",
    lastVerified: "2026-12-08",
  },

  // ── Biman Bangladesh ──────────────────────────────────────────
  {
    airlineSlug: "biman-bangladesh",
    iataCode: "BG",
    baggageSystem: "weight",
    allowances: [
      { cabin: "economy", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50, totalWeightKg: 30 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70, totalWeightKg: 40 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "55 × 40 × 20", dimensionsIn: "22 × 16 × 8", personalItem: false },
    overweightFees: [
      { weightRangeKg: "Per extra kg", fee: "5-15", currency: "USD" },
    ],
    oversizeFees: [],
    infantAllowance: "10 kg checked allowance + collapsible stroller",
    sportEquipmentNote: "Subject to excess baggage fees. Contact airline for pre-booking.",
    lastVerified: "2026-12-05",
  },

  // ── Saudi Arabian Airlines (Saudia) ───────────────────────────
  {
    airlineSlug: "saudi-arabian-airlines",
    iataCode: "SV",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Economy Promotional", checkedBags: 1, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Economy Flexible", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "business", fareFamily: "Business Guest", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
      { cabin: "business", fareFamily: "Business Full-Flex", checkedBags: 3, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "56 × 45 × 25", dimensionsIn: "22 × 18 × 10", personalItem: true, personalItemDimensions: "Laptop bag or handbag" },
    overweightFees: [
      { weightRangeKg: "24-32 kg", fee: "SAR 200-350", currency: "SAR" },
    ],
    oversizeFees: [
      { dimensionRange: "Over 158 cm linear", fee: "SAR 350", currency: "SAR" },
    ],
    infantAllowance: "1 checked bag up to 10 kg + collapsible stroller + car seat",
    sportEquipmentNote: "Golf, ski, and fishing equipment accepted. Must be pre-booked online.",
    lastVerified: "2026-12-12",
  },

  // ── flydubai ──────────────────────────────────────────────────
  {
    airlineSlug: "flydubai",
    iataCode: "FZ",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Lite", checkedBags: 0, checkedWeightKg: 0, checkedWeightLb: 0, extraBagFee: "From AED 85", extraBagCurrency: "AED" },
      { cabin: "economy", fareFamily: "Value", checkedBags: 1, checkedWeightKg: 20, checkedWeightLb: 44 },
      { cabin: "economy", fareFamily: "Flex", checkedBags: 1, checkedWeightKg: 30, checkedWeightLb: 66 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "55 × 38 × 20", dimensionsIn: "22 × 15 × 8", personalItem: false },
    overweightFees: [
      { weightRangeKg: "Per extra 5 kg", fee: "AED 85-250", currency: "AED" },
    ],
    oversizeFees: [],
    infantAllowance: "1 checked bag up to 10 kg",
    sportEquipmentNote: "Sports equipment accepted as checked baggage. Online pre-booking gets 20% discount.",
    lastVerified: "2026-12-07",
  },

  // ── Air India ─────────────────────────────────────────────────
  {
    airlineSlug: "air-india",
    iataCode: "AI",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Value", checkedBags: 1, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Classic", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Flex", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
      { cabin: "first", checkedBags: 3, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 8, weightLb: 18, dimensionsCm: "55 × 40 × 20", dimensionsIn: "22 × 16 × 8", personalItem: true, personalItemDimensions: "Laptop bag or purse" },
    overweightFees: [
      { weightRangeKg: "24-32 kg", fee: "INR 3,000-5,000", currency: "INR" },
    ],
    oversizeFees: [
      { dimensionRange: "Over 158 cm linear", fee: "INR 5,000", currency: "INR" },
    ],
    infantAllowance: "1 checked bag up to 10 kg + collapsible stroller",
    sportEquipmentNote: "Cricket, golf, and hockey equipment accepted. Must fit within baggage allowance or pay excess fees.",
    lastVerified: "2026-12-09",
  },

  // ── Cathay Pacific ────────────────────────────────────────────
  {
    airlineSlug: "cathay-pacific",
    iataCode: "CX",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Light", checkedBags: 1, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Essential", checkedBags: 1, checkedWeightKg: 25, checkedWeightLb: 55 },
      { cabin: "economy", fareFamily: "Choice", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
      { cabin: "first", checkedBags: 3, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "56 × 36 × 23", dimensionsIn: "22 × 14 × 9", personalItem: true, personalItemDimensions: "Small personal item" },
    overweightFees: [
      { weightRangeKg: "24-32 kg", fee: "HKD 390-780", currency: "HKD" },
    ],
    oversizeFees: [
      { dimensionRange: "Over 158 cm linear", fee: "HKD 1,000", currency: "HKD" },
    ],
    infantAllowance: "1 checked bag up to 10 kg + collapsible stroller",
    sportEquipmentNote: "Golf, ski, surfboard, bicycle accepted. Pre-booking required. Fees based on route.",
    lastVerified: "2026-12-06",
  },

  // ── Oman Air ──────────────────────────────────────────────────
  {
    airlineSlug: "oman-air",
    iataCode: "WY",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Economy Save", checkedBags: 1, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "economy", fareFamily: "Economy Flex", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "56 × 36 × 25", dimensionsIn: "22 × 14 × 10", personalItem: true, personalItemDimensions: "Laptop bag or handbag" },
    overweightFees: [
      { weightRangeKg: "24-32 kg", fee: "OMR 20-40", currency: "OMR" },
    ],
    oversizeFees: [],
    infantAllowance: "1 checked bag up to 10 kg + stroller",
    sportEquipmentNote: "Sports equipment accepted. Contact airline for fees.",
    lastVerified: "2026-12-03",
  },

  // ── US-Bangla Airlines ────────────────────────────────────────
  {
    airlineSlug: "us-bangla-airlines",
    iataCode: "BS",
    baggageSystem: "weight",
    allowances: [
      { cabin: "economy", checkedBags: 1, checkedWeightKg: 20, checkedWeightLb: 44, totalWeightKg: 20 },
      { cabin: "economy", fareFamily: "Comfort", checkedBags: 1, checkedWeightKg: 30, checkedWeightLb: 66, totalWeightKg: 30 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70, totalWeightKg: 40 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "55 × 40 × 20", dimensionsIn: "22 × 16 × 8", personalItem: false },
    overweightFees: [
      { weightRangeKg: "Per extra kg", fee: "BDT 350-500", currency: "BDT" },
    ],
    oversizeFees: [],
    infantAllowance: "10 kg checked allowance",
    sportEquipmentNote: "Subject to excess baggage charges at airport counter.",
    lastVerified: "2026-12-10",
  },

  // ── Vistara ───────────────────────────────────────────────────
  {
    airlineSlug: "vistara",
    iataCode: "UK",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Economy Lite", checkedBags: 1, checkedWeightKg: 15, checkedWeightLb: 33 },
      { cabin: "economy", fareFamily: "Economy Standard", checkedBags: 1, checkedWeightKg: 25, checkedWeightLb: 55 },
      { cabin: "economy", fareFamily: "Economy Flexi", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "55 × 40 × 20", dimensionsIn: "22 × 16 × 8", personalItem: true, personalItemDimensions: "Laptop bag or purse" },
    overweightFees: [
      { weightRangeKg: "Per extra kg", fee: "INR 500-750", currency: "INR" },
    ],
    oversizeFees: [],
    infantAllowance: "1 checked bag up to 10 kg",
    sportEquipmentNote: "Cricket and golf equipment accepted as checked baggage with standard excess fees.",
    lastVerified: "2026-12-02",
  },

  // ── Air Arabia ────────────────────────────────────────────────
  {
    airlineSlug: "air-arabia",
    iataCode: "G9",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Basic", checkedBags: 0, checkedWeightKg: 0, checkedWeightLb: 0, extraBagFee: "From AED 55", extraBagCurrency: "AED" },
      { cabin: "economy", fareFamily: "Value Pack", checkedBags: 1, checkedWeightKg: 20, checkedWeightLb: 44 },
      { cabin: "economy", fareFamily: "Premium Pack", checkedBags: 1, checkedWeightKg: 30, checkedWeightLb: 66 },
    ],
    carryOn: { pieces: 1, weightKg: 10, weightLb: 22, dimensionsCm: "55 × 40 × 20", dimensionsIn: "22 × 16 × 8", personalItem: false },
    overweightFees: [
      { weightRangeKg: "Per extra 5 kg block", fee: "AED 55-180", currency: "AED" },
    ],
    oversizeFees: [],
    infantAllowance: "1 checked bag up to 10 kg",
    sportEquipmentNote: "Sports equipment accepted. Must be pre-booked. Standard baggage fees apply.",
    lastVerified: "2026-12-14",
  },

  // ── IndiGo ────────────────────────────────────────────────────
  {
    airlineSlug: "indigo",
    iataCode: "6E",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Saver", checkedBags: 0, checkedWeightKg: 0, checkedWeightLb: 0, extraBagFee: "From INR 599", extraBagCurrency: "INR" },
      { cabin: "economy", fareFamily: "Flexi", checkedBags: 1, checkedWeightKg: 15, checkedWeightLb: 33 },
      { cabin: "economy", fareFamily: "Flexi Plus", checkedBags: 1, checkedWeightKg: 25, checkedWeightLb: 55 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "55 × 35 × 25", dimensionsIn: "22 × 14 × 10", personalItem: false },
    overweightFees: [
      { weightRangeKg: "Per extra 5 kg", fee: "INR 599-2,500", currency: "INR" },
    ],
    oversizeFees: [],
    infantAllowance: "No free checked baggage. 7 kg carry-on only.",
    sportEquipmentNote: "Sports equipment accepted as add-on purchase. Must be pre-booked online.",
    lastVerified: "2026-12-18",
  },

  // ── flynas ────────────────────────────────────────────────────
  {
    airlineSlug: "flynas",
    iataCode: "RX",
    baggageSystem: "piece",
    allowances: [
      { cabin: "economy", fareFamily: "Light", checkedBags: 0, checkedWeightKg: 0, checkedWeightLb: 0, extraBagFee: "From SAR 65", extraBagCurrency: "SAR" },
      { cabin: "economy", fareFamily: "Smart", checkedBags: 1, checkedWeightKg: 20, checkedWeightLb: 44 },
      { cabin: "economy", fareFamily: "Flex", checkedBags: 1, checkedWeightKg: 30, checkedWeightLb: 66 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "56 × 36 × 25", dimensionsIn: "22 × 14 × 10", personalItem: false },
    overweightFees: [
      { weightRangeKg: "Per extra 5 kg", fee: "SAR 65-200", currency: "SAR" },
    ],
    oversizeFees: [],
    infantAllowance: "1 checked bag up to 10 kg",
    sportEquipmentNote: "Sports equipment treated as standard checked baggage.",
    lastVerified: "2026-12-16",
  },

  // ── SriLankan Airlines ────────────────────────────────────────
  {
    airlineSlug: "srilankan-airlines",
    iataCode: "UL",
    baggageSystem: "weight",
    allowances: [
      { cabin: "economy", checkedBags: 1, checkedWeightKg: 20, checkedWeightLb: 44, totalWeightKg: 20 },
      { cabin: "economy", fareFamily: "Flexi", checkedBags: 2, checkedWeightKg: 23, checkedWeightLb: 50, totalWeightKg: 30 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70, totalWeightKg: 40 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "55 × 40 × 20", dimensionsIn: "22 × 16 × 8", personalItem: false },
    overweightFees: [
      { weightRangeKg: "Per extra kg", fee: "LKR 1,500-3,000", currency: "LKR" },
    ],
    oversizeFees: [],
    infantAllowance: "10 kg checked allowance + stroller",
    sportEquipmentNote: "Cricket and golf equipment accepted. Count toward weight allowance.",
    lastVerified: "2026-12-15",
  },

  // ── Himalaya Airlines ─────────────────────────────────────────
  {
    airlineSlug: "himalaya-airlines",
    iataCode: "H9",
    baggageSystem: "weight",
    allowances: [
      { cabin: "economy", checkedBags: 1, checkedWeightKg: 20, checkedWeightLb: 44, totalWeightKg: 20 },
      { cabin: "economy", fareFamily: "Flex", checkedBags: 1, checkedWeightKg: 30, checkedWeightLb: 66, totalWeightKg: 30 },
      { cabin: "business", checkedBags: 2, checkedWeightKg: 32, checkedWeightLb: 70, totalWeightKg: 40 },
    ],
    carryOn: { pieces: 1, weightKg: 7, weightLb: 15, dimensionsCm: "55 × 40 × 20", dimensionsIn: "22 × 16 × 8", personalItem: false },
    overweightFees: [
      { weightRangeKg: "Per extra kg", fee: "NPR 500-800", currency: "NPR" },
    ],
    oversizeFees: [],
    infantAllowance: "10 kg checked allowance",
    sportEquipmentNote: "Trekking and sports equipment accepted as checked baggage.",
    lastVerified: "2026-12-10",
  },
];

// ── Helpers ─────────────────────────────────────────────────────

export function getBaggageByAirline(airlineSlug: string): AirlineBaggage | undefined {
  return baggageData.find((b) => b.airlineSlug === airlineSlug);
}

export function getAllBaggageAirlineSlugs(): string[] {
  return baggageData.map((b) => b.airlineSlug);
}

export function getBaggageComparison(cabin: "economy" | "business" | "first") {
  return baggageData.map((b) => {
    const allowances = b.allowances.filter((a) => a.cabin === cabin);
    const best = allowances.reduce(
      (max, a) => (a.checkedWeightKg > max.checkedWeightKg ? a : max),
      allowances[0]
    );
    return {
      airlineSlug: b.airlineSlug,
      iataCode: b.iataCode,
      baggageSystem: b.baggageSystem,
      carryOnWeightKg: b.carryOn.weightKg,
      carryOnDimensionsCm: b.carryOn.dimensionsCm,
      personalItem: b.carryOn.personalItem,
      bestAllowance: best,
    };
  }).filter((b) => b.bestAllowance);
}
