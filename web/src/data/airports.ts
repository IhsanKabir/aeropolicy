import type { Airport, AirportTax } from "@/lib/types";

/** Airport tax data — populated from GDS/TravelportAuto exports */
export const airports: Airport[] = [
  { code: "DAC", name: "Hazrat Shahjalal International Airport", city: "Dhaka", country: "Bangladesh", taxCount: 5 },
  { code: "CGP", name: "Shah Amanat International Airport", city: "Chittagong", country: "Bangladesh", taxCount: 5 },
  { code: "DOH", name: "Hamad International Airport", city: "Doha", country: "Qatar", taxCount: 5 },
  { code: "SIN", name: "Singapore Changi Airport", city: "Singapore", country: "Singapore", taxCount: 5 },
  { code: "BKK", name: "Suvarnabhumi Airport", city: "Bangkok", country: "Thailand", taxCount: 5 },
  { code: "KUL", name: "Kuala Lumpur International Airport", city: "Kuala Lumpur", country: "Malaysia", taxCount: 5 },
  { code: "DXB", name: "Dubai International Airport", city: "Dubai", country: "UAE", taxCount: 5 },
  { code: "JED", name: "King Abdulaziz International Airport", city: "Jeddah", country: "Saudi Arabia", taxCount: 0 },
  { code: "RUH", name: "King Khalid International Airport", city: "Riyadh", country: "Saudi Arabia", taxCount: 0 },
  { code: "DEL", name: "Indira Gandhi International Airport", city: "New Delhi", country: "India", taxCount: 5 },
  { code: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport", city: "Mumbai", country: "India", taxCount: 0 },
  { code: "LHR", name: "London Heathrow Airport", city: "London", country: "United Kingdom", taxCount: 5 },
  { code: "JFK", name: "John F. Kennedy International Airport", city: "New York", country: "United States", taxCount: 5 },
  { code: "HKG", name: "Hong Kong International Airport", city: "Hong Kong", country: "Hong Kong", taxCount: 5 },
  { code: "MCT", name: "Muscat International Airport", city: "Muscat", country: "Oman", taxCount: 5 },
  { code: "KWI", name: "Kuwait International Airport", city: "Kuwait City", country: "Kuwait", taxCount: 5 },
  { code: "CAN", name: "Guangzhou Baiyun International Airport", city: "Guangzhou", country: "China", taxCount: 0 },
  { code: "CCU", name: "Netaji Subhas Chandra Bose International Airport", city: "Kolkata", country: "India", taxCount: 0 },
  { code: "MNL", name: "Ninoy Aquino International Airport", city: "Manila", country: "Philippines", taxCount: 0 },
  { code: "NRT", name: "Narita International Airport", city: "Tokyo", country: "Japan", taxCount: 0 },
  { code: "SHJ", name: "Sharjah International Airport", city: "Sharjah", country: "UAE", taxCount: 0 },
  { code: "AUH", name: "Abu Dhabi International Airport", city: "Abu Dhabi", country: "UAE", taxCount: 0 },
  { code: "MLE", name: "Velana International Airport", city: "Male", country: "Maldives", taxCount: 5 },
  { code: "KTM", name: "Tribhuvan International Airport", city: "Kathmandu", country: "Nepal", taxCount: 5 },
  { code: "DMM", name: "King Fahd International Airport", city: "Dammam", country: "Saudi Arabia", taxCount: 0 },
  { code: "MAA", name: "Chennai International Airport", city: "Chennai", country: "India", taxCount: 0 },
];

/** Airport tax data — populated from GDS/TravelportAuto exports */
export const airportTaxes: AirportTax[] = [
  // ── DAC - Dhaka ────────────────────────────────────────────────────
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "BD", taxName: "Bangladesh Departure Tax", amount: 34.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "UT", taxName: "User Development Fee", amount: 5.00, currency: "USD", category: "Airport", status: "current" },
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "E5", taxName: "Embarkation Fee", amount: 12.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "P7", taxName: "Passenger Service Charge", amount: 8.00, currency: "USD", category: "Airport", status: "current" },
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "OW", taxName: "Security Charge", amount: 3.50, currency: "USD", category: "Security", status: "current" },

  // ── CGP - Chittagong ───────────────────────────────────────────────
  { airportCode: "CGP", airportName: "Shah Amanat Intl", country: "Bangladesh", taxCode: "BD", taxName: "Bangladesh Departure Tax", amount: 34.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "CGP", airportName: "Shah Amanat Intl", country: "Bangladesh", taxCode: "UT", taxName: "User Development Fee", amount: 5.00, currency: "USD", category: "Airport", status: "current" },
  { airportCode: "CGP", airportName: "Shah Amanat Intl", country: "Bangladesh", taxCode: "E5", taxName: "Embarkation Fee", amount: 12.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "CGP", airportName: "Shah Amanat Intl", country: "Bangladesh", taxCode: "P7", taxName: "Passenger Service Charge", amount: 6.00, currency: "USD", category: "Airport", status: "current" },
  { airportCode: "CGP", airportName: "Shah Amanat Intl", country: "Bangladesh", taxCode: "OW", taxName: "Security Charge", amount: 3.50, currency: "USD", category: "Security", status: "current" },

  // ── DOH - Doha ─────────────────────────────────────────────────────
  { airportCode: "DOH", airportName: "Hamad Intl", country: "Qatar", taxCode: "QR", taxName: "Qatar Departure Tax", amount: 35.00, currency: "QAR", category: "Government", status: "current" },
  { airportCode: "DOH", airportName: "Hamad Intl", country: "Qatar", taxCode: "PS", taxName: "Passenger Service Charge", amount: 50.00, currency: "QAR", category: "Airport", status: "current" },
  { airportCode: "DOH", airportName: "Hamad Intl", country: "Qatar", taxCode: "ZR", taxName: "Security Charge", amount: 15.00, currency: "QAR", category: "Security", status: "current" },
  { airportCode: "DOH", airportName: "Hamad Intl", country: "Qatar", taxCode: "D5", taxName: "Tourism Development Fee", amount: 25.00, currency: "QAR", category: "Government", status: "current" },
  { airportCode: "DOH", airportName: "Hamad Intl", country: "Qatar", taxCode: "TP", taxName: "Transfer Passenger Fee", amount: 10.00, currency: "QAR", category: "Airport", status: "current", condition: "Transit passengers only" },

  // ── SIN - Singapore ────────────────────────────────────────────────
  { airportCode: "SIN", airportName: "Changi Airport", country: "Singapore", taxCode: "OO", taxName: "Passenger Service Charge", amount: 35.40, currency: "SGD", category: "Airport", status: "current" },
  { airportCode: "SIN", airportName: "Changi Airport", country: "Singapore", taxCode: "SG", taxName: "Aviation Levy", amount: 6.00, currency: "SGD", category: "Government", status: "current" },
  { airportCode: "SIN", airportName: "Changi Airport", country: "Singapore", taxCode: "OP", taxName: "Security Charge", amount: 16.00, currency: "SGD", category: "Security", status: "current" },
  { airportCode: "SIN", airportName: "Changi Airport", country: "Singapore", taxCode: "OB", taxName: "Changi Airport Development Levy", amount: 13.50, currency: "SGD", category: "Airport", status: "current" },
  { airportCode: "SIN", airportName: "Changi Airport", country: "Singapore", taxCode: "LI", taxName: "Fuel Surcharge Levy", amount: 2.50, currency: "SGD", category: "Government", status: "current" },

  // ── DXB - Dubai ────────────────────────────────────────────────────
  { airportCode: "DXB", airportName: "Dubai Intl", country: "UAE", taxCode: "AE", taxName: "UAE Departure Tax", amount: 35.00, currency: "AED", category: "Government", status: "current" },
  { airportCode: "DXB", airportName: "Dubai Intl", country: "UAE", taxCode: "ZR", taxName: "Airport Charge", amount: 35.00, currency: "AED", category: "Airport", status: "current" },
  { airportCode: "DXB", airportName: "Dubai Intl", country: "UAE", taxCode: "F6", taxName: "Security Fee", amount: 7.00, currency: "AED", category: "Security", status: "current" },
  { airportCode: "DXB", airportName: "Dubai Intl", country: "UAE", taxCode: "TP", taxName: "Tourism Dirham Fee", amount: 35.00, currency: "AED", category: "Government", status: "current" },
  { airportCode: "DXB", airportName: "Dubai Intl", country: "UAE", taxCode: "RN", taxName: "Infrastructure Charge", amount: 25.00, currency: "AED", category: "Airport", status: "current" },

  // ── BKK - Bangkok ──────────────────────────────────────────────────
  { airportCode: "BKK", airportName: "Suvarnabhumi", country: "Thailand", taxCode: "TS", taxName: "Thailand Passenger Service Charge", amount: 700.00, currency: "THB", category: "Airport", status: "current" },
  { airportCode: "BKK", airportName: "Suvarnabhumi", country: "Thailand", taxCode: "E7", taxName: "International Departure Fee", amount: 100.00, currency: "THB", category: "Government", status: "current" },
  { airportCode: "BKK", airportName: "Suvarnabhumi", country: "Thailand", taxCode: "G8", taxName: "Security Surcharge", amount: 35.00, currency: "THB", category: "Security", status: "current" },
  { airportCode: "BKK", airportName: "Suvarnabhumi", country: "Thailand", taxCode: "TH", taxName: "Tourism Promotion Fee", amount: 50.00, currency: "THB", category: "Government", status: "current" },
  { airportCode: "BKK", airportName: "Suvarnabhumi", country: "Thailand", taxCode: "G1", taxName: "Airport Development Fee", amount: 100.00, currency: "THB", category: "Airport", status: "current" },

  // ── KUL - Kuala Lumpur ─────────────────────────────────────────────
  { airportCode: "KUL", airportName: "KLIA", country: "Malaysia", taxCode: "MY", taxName: "Malaysia Departure Levy", amount: 8.00, currency: "MYR", category: "Government", status: "current" },
  { airportCode: "KUL", airportName: "KLIA", country: "Malaysia", taxCode: "D5", taxName: "Passenger Service Charge", amount: 73.00, currency: "MYR", category: "Airport", status: "current" },
  { airportCode: "KUL", airportName: "KLIA", country: "Malaysia", taxCode: "E1", taxName: "Security Service Charge", amount: 6.00, currency: "MYR", category: "Security", status: "current" },
  { airportCode: "KUL", airportName: "KLIA", country: "Malaysia", taxCode: "L1", taxName: "Aviation Service Charge", amount: 35.00, currency: "MYR", category: "Airport", status: "current" },
  { airportCode: "KUL", airportName: "KLIA", country: "Malaysia", taxCode: "MX", taxName: "Tourism Tax", amount: 20.00, currency: "MYR", category: "Government", status: "current" },

  // ── LHR - London ───────────────────────────────────────────────────
  { airportCode: "LHR", airportName: "Heathrow", country: "United Kingdom", taxCode: "GB", taxName: "UK Air Passenger Duty", amount: 13.00, currency: "GBP", category: "Government", status: "current" },
  { airportCode: "LHR", airportName: "Heathrow", country: "United Kingdom", taxCode: "UB", taxName: "UK Passenger Service Charge", amount: 40.00, currency: "GBP", category: "Airport", status: "current" },
  { airportCode: "LHR", airportName: "Heathrow", country: "United Kingdom", taxCode: "QO", taxName: "Security Charge", amount: 11.50, currency: "GBP", category: "Security", status: "current" },
  { airportCode: "LHR", airportName: "Heathrow", country: "United Kingdom", taxCode: "YR", taxName: "Fuel Surcharge", amount: 92.00, currency: "GBP", category: "Airport", status: "current", condition: "Carrier-imposed, varies by airline" },
  { airportCode: "LHR", airportName: "Heathrow", country: "United Kingdom", taxCode: "YQ", taxName: "Service Surcharge", amount: 24.00, currency: "GBP", category: "Airport", status: "current" },

  // ── JFK - New York ─────────────────────────────────────────────────
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "US", taxName: "US Transportation Tax", amount: 19.70, currency: "USD", category: "Government", status: "current" },
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "XY", taxName: "US Immigration Fee", amount: 7.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "XA", taxName: "APHIS Fee", amount: 3.96, currency: "USD", category: "Government", status: "current" },
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "AY", taxName: "September 11 Security Fee", amount: 5.60, currency: "USD", category: "Security", status: "current" },
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "XF", taxName: "Passenger Facility Charge", amount: 4.50, currency: "USD", category: "Airport", status: "current" },

  // ── DEL - New Delhi ────────────────────────────────────────────────
  { airportCode: "DEL", airportName: "Indira Gandhi Intl", country: "India", taxCode: "IN", taxName: "India User Development Fee", amount: 575.00, currency: "INR", category: "Airport", status: "current" },
  { airportCode: "DEL", airportName: "Indira Gandhi Intl", country: "India", taxCode: "WO", taxName: "Passenger Service Fee", amount: 236.00, currency: "INR", category: "Airport", status: "current" },
  { airportCode: "DEL", airportName: "Indira Gandhi Intl", country: "India", taxCode: "K3", taxName: "GST on Air Ticket", amount: 0, currency: "INR", category: "Government", status: "current", condition: "5% of base fare" },
  { airportCode: "DEL", airportName: "Indira Gandhi Intl", country: "India", taxCode: "P2", taxName: "Aviation Security Fee", amount: 150.00, currency: "INR", category: "Security", status: "current" },
  { airportCode: "DEL", airportName: "Indira Gandhi Intl", country: "India", taxCode: "YR", taxName: "Fuel Surcharge", amount: 400.00, currency: "INR", category: "Airport", status: "current", condition: "Carrier-imposed, varies by airline" },

  // ── HKG - Hong Kong ────────────────────────────────────────────────
  { airportCode: "HKG", airportName: "Hong Kong Intl", country: "Hong Kong", taxCode: "HK", taxName: "Hong Kong Passenger Security Charge", amount: 55.00, currency: "HKD", category: "Security", status: "current" },
  { airportCode: "HKG", airportName: "Hong Kong Intl", country: "Hong Kong", taxCode: "I5", taxName: "Airport Construction Fee", amount: 90.00, currency: "HKD", category: "Airport", status: "current" },
  { airportCode: "HKG", airportName: "Hong Kong Intl", country: "Hong Kong", taxCode: "G3", taxName: "Air Passenger Departure Tax", amount: 120.00, currency: "HKD", category: "Government", status: "current" },
  { airportCode: "HKG", airportName: "Hong Kong Intl", country: "Hong Kong", taxCode: "HJ", taxName: "Passenger Service Charge", amount: 55.00, currency: "HKD", category: "Airport", status: "current" },
  { airportCode: "HKG", airportName: "Hong Kong Intl", country: "Hong Kong", taxCode: "OI", taxName: "Aviation Support Fee", amount: 10.00, currency: "HKD", category: "Government", status: "current" },

  // ── MCT - Muscat ───────────────────────────────────────────────────
  { airportCode: "MCT", airportName: "Muscat Intl", country: "Oman", taxCode: "OM", taxName: "Oman Departure Tax", amount: 5.00, currency: "OMR", category: "Government", status: "current" },
  { airportCode: "MCT", airportName: "Muscat Intl", country: "Oman", taxCode: "ZR", taxName: "Airport Service Charge", amount: 3.00, currency: "OMR", category: "Airport", status: "current" },
  { airportCode: "MCT", airportName: "Muscat Intl", country: "Oman", taxCode: "F6", taxName: "Security Fee", amount: 1.50, currency: "OMR", category: "Security", status: "current" },
  { airportCode: "MCT", airportName: "Muscat Intl", country: "Oman", taxCode: "OD", taxName: "Infrastructure Development Fee", amount: 2.00, currency: "OMR", category: "Airport", status: "current" },
  { airportCode: "MCT", airportName: "Muscat Intl", country: "Oman", taxCode: "TP", taxName: "Tourism Promotion Levy", amount: 1.00, currency: "OMR", category: "Government", status: "current" },

  // ── KWI - Kuwait ───────────────────────────────────────────────────
  { airportCode: "KWI", airportName: "Kuwait Intl", country: "Kuwait", taxCode: "KW", taxName: "Kuwait Departure Tax", amount: 2.00, currency: "KWD", category: "Government", status: "current" },
  { airportCode: "KWI", airportName: "Kuwait Intl", country: "Kuwait", taxCode: "PS", taxName: "Passenger Service Charge", amount: 3.00, currency: "KWD", category: "Airport", status: "current" },
  { airportCode: "KWI", airportName: "Kuwait Intl", country: "Kuwait", taxCode: "ZR", taxName: "Security Fee", amount: 1.00, currency: "KWD", category: "Security", status: "current" },
  { airportCode: "KWI", airportName: "Kuwait Intl", country: "Kuwait", taxCode: "RN", taxName: "Airport Development Levy", amount: 1.50, currency: "KWD", category: "Airport", status: "current" },
  { airportCode: "KWI", airportName: "Kuwait Intl", country: "Kuwait", taxCode: "F6", taxName: "Insurance Surcharge", amount: 0.50, currency: "KWD", category: "Security", status: "current" },

  // ── MLE - Male ─────────────────────────────────────────────────────
  { airportCode: "MLE", airportName: "Velana Intl", country: "Maldives", taxCode: "MV", taxName: "Maldives Airport Departure Tax", amount: 25.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "MLE", airportName: "Velana Intl", country: "Maldives", taxCode: "MR", taxName: "Airport Service Charge", amount: 25.00, currency: "USD", category: "Airport", status: "current" },
  { airportCode: "MLE", airportName: "Velana Intl", country: "Maldives", taxCode: "GR", taxName: "Green Tax", amount: 6.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "MLE", airportName: "Velana Intl", country: "Maldives", taxCode: "P9", taxName: "Airport Development Charge", amount: 12.00, currency: "USD", category: "Airport", status: "current" },
  { airportCode: "MLE", airportName: "Velana Intl", country: "Maldives", taxCode: "OW", taxName: "Security Service Charge", amount: 5.00, currency: "USD", category: "Security", status: "current" },

  // ── KTM - Kathmandu ────────────────────────────────────────────────
  { airportCode: "KTM", airportName: "Tribhuvan Intl", country: "Nepal", taxCode: "NP", taxName: "Nepal Departure Tax", amount: 1695.00, currency: "NPR", category: "Government", status: "current" },
  { airportCode: "KTM", airportName: "Tribhuvan Intl", country: "Nepal", taxCode: "FE", taxName: "Infrastructure Fee", amount: 500.00, currency: "NPR", category: "Airport", status: "current" },
  { airportCode: "KTM", airportName: "Tribhuvan Intl", country: "Nepal", taxCode: "NQ", taxName: "Passenger Service Charge", amount: 400.00, currency: "NPR", category: "Airport", status: "current" },
  { airportCode: "KTM", airportName: "Tribhuvan Intl", country: "Nepal", taxCode: "OW", taxName: "Security Charge", amount: 200.00, currency: "NPR", category: "Security", status: "current" },
  { airportCode: "KTM", airportName: "Tribhuvan Intl", country: "Nepal", taxCode: "TP", taxName: "Tourism Service Charge", amount: 300.00, currency: "NPR", category: "Government", status: "current" },
];

export function getAirportByCode(code: string): Airport | undefined {
  return airports.find((a) => a.code === code.toUpperCase());
}

export function getTaxesForAirport(code: string): AirportTax[] {
  return airportTaxes.filter((t) => t.airportCode === code.toUpperCase());
}

export function getAllAirportCodes(): string[] {
  return airports.map((a) => a.code);
}
