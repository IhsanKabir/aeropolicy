import type { Airport, AirportTax } from "@/lib/types";

/** Sample airport tax data — will be populated from TravelportAuto exports */
export const airports: Airport[] = [
  { code: "DAC", name: "Hazrat Shahjalal International Airport", city: "Dhaka", country: "Bangladesh", taxCount: 8 },
  { code: "CGP", name: "Shah Amanat International Airport", city: "Chittagong", country: "Bangladesh", taxCount: 6 },
  { code: "DOH", name: "Hamad International Airport", city: "Doha", country: "Qatar", taxCount: 5 },
  { code: "SIN", name: "Singapore Changi Airport", city: "Singapore", country: "Singapore", taxCount: 7 },
  { code: "BKK", name: "Suvarnabhumi Airport", city: "Bangkok", country: "Thailand", taxCount: 9 },
  { code: "KUL", name: "Kuala Lumpur International Airport", city: "Kuala Lumpur", country: "Malaysia", taxCount: 6 },
  { code: "DXB", name: "Dubai International Airport", city: "Dubai", country: "UAE", taxCount: 8 },
  { code: "JED", name: "King Abdulaziz International Airport", city: "Jeddah", country: "Saudi Arabia", taxCount: 7 },
  { code: "RUH", name: "King Khalid International Airport", city: "Riyadh", country: "Saudi Arabia", taxCount: 7 },
  { code: "DEL", name: "Indira Gandhi International Airport", city: "New Delhi", country: "India", taxCount: 10 },
  { code: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport", city: "Mumbai", country: "India", taxCount: 9 },
  { code: "LHR", name: "London Heathrow Airport", city: "London", country: "United Kingdom", taxCount: 12 },
  { code: "JFK", name: "John F. Kennedy International Airport", city: "New York", country: "United States", taxCount: 14 },
  { code: "HKG", name: "Hong Kong International Airport", city: "Hong Kong", country: "Hong Kong", taxCount: 6 },
  { code: "MCT", name: "Muscat International Airport", city: "Muscat", country: "Oman", taxCount: 5 },
  { code: "KWI", name: "Kuwait International Airport", city: "Kuwait City", country: "Kuwait", taxCount: 5 },
  { code: "CAN", name: "Guangzhou Baiyun International Airport", city: "Guangzhou", country: "China", taxCount: 6 },
  { code: "CCU", name: "Netaji Subhas Chandra Bose International Airport", city: "Kolkata", country: "India", taxCount: 8 },
  { code: "MNL", name: "Ninoy Aquino International Airport", city: "Manila", country: "Philippines", taxCount: 11 },
  { code: "NRT", name: "Narita International Airport", city: "Tokyo", country: "Japan", taxCount: 8 },
  { code: "SHJ", name: "Sharjah International Airport", city: "Sharjah", country: "UAE", taxCount: 5 },
  { code: "AUH", name: "Abu Dhabi International Airport", city: "Abu Dhabi", country: "UAE", taxCount: 7 },
  { code: "MLE", name: "Velana International Airport", city: "Male", country: "Maldives", taxCount: 5 },
  { code: "KTM", name: "Tribhuvan International Airport", city: "Kathmandu", country: "Nepal", taxCount: 6 },
  { code: "DMM", name: "King Fahd International Airport", city: "Dammam", country: "Saudi Arabia", taxCount: 7 },
  { code: "MAA", name: "Chennai International Airport", city: "Chennai", country: "India", taxCount: 8 },
];

/** Sample tax data for key airports */
export const airportTaxes: AirportTax[] = [
  // DAC - Dhaka
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "BD", taxName: "Bangladesh Departure Tax", amount: 34.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "UT", taxName: "User Development Fee", amount: 5.00, currency: "USD", category: "Airport", status: "current" },
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "E5", taxName: "Embarkation Fee", amount: 12.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "P7", taxName: "Passenger Service Charge", amount: 8.00, currency: "USD", category: "Airport", status: "current" },
  { airportCode: "DAC", airportName: "Hazrat Shahjalal Intl", country: "Bangladesh", taxCode: "OW", taxName: "Security Charge", amount: 3.50, currency: "USD", category: "Security", status: "current" },

  // DOH - Doha
  { airportCode: "DOH", airportName: "Hamad Intl", country: "Qatar", taxCode: "QR", taxName: "Qatar Departure Tax", amount: 35.00, currency: "QAR", category: "Government", status: "current" },
  { airportCode: "DOH", airportName: "Hamad Intl", country: "Qatar", taxCode: "PS", taxName: "Passenger Service Charge", amount: 50.00, currency: "QAR", category: "Airport", status: "current" },
  { airportCode: "DOH", airportName: "Hamad Intl", country: "Qatar", taxCode: "ZR", taxName: "Security Charge", amount: 15.00, currency: "QAR", category: "Security", status: "current" },

  // SIN - Singapore
  { airportCode: "SIN", airportName: "Changi Airport", country: "Singapore", taxCode: "OO", taxName: "Passenger Service Charge", amount: 35.40, currency: "SGD", category: "Airport", status: "current" },
  { airportCode: "SIN", airportName: "Changi Airport", country: "Singapore", taxCode: "SG", taxName: "Aviation Levy", amount: 6.00, currency: "SGD", category: "Government", status: "current" },
  { airportCode: "SIN", airportName: "Changi Airport", country: "Singapore", taxCode: "OP", taxName: "Security Charge", amount: 16.00, currency: "SGD", category: "Security", status: "current" },

  // DXB - Dubai
  { airportCode: "DXB", airportName: "Dubai Intl", country: "UAE", taxCode: "AE", taxName: "UAE Departure Tax", amount: 35.00, currency: "AED", category: "Government", status: "current" },
  { airportCode: "DXB", airportName: "Dubai Intl", country: "UAE", taxCode: "ZR", taxName: "Airport Charge", amount: 35.00, currency: "AED", category: "Airport", status: "current" },
  { airportCode: "DXB", airportName: "Dubai Intl", country: "UAE", taxCode: "F6", taxName: "Security Fee", amount: 7.00, currency: "AED", category: "Security", status: "current" },

  // BKK - Bangkok
  { airportCode: "BKK", airportName: "Suvarnabhumi", country: "Thailand", taxCode: "TS", taxName: "Thailand Passenger Service Charge", amount: 700.00, currency: "THB", category: "Airport", status: "current" },
  { airportCode: "BKK", airportName: "Suvarnabhumi", country: "Thailand", taxCode: "E7", taxName: "International Departure Fee", amount: 100.00, currency: "THB", category: "Government", status: "current" },
  { airportCode: "BKK", airportName: "Suvarnabhumi", country: "Thailand", taxCode: "G8", taxName: "Security Surcharge", amount: 35.00, currency: "THB", category: "Security", status: "current" },

  // LHR - London
  { airportCode: "LHR", airportName: "Heathrow", country: "United Kingdom", taxCode: "GB", taxName: "UK Air Passenger Duty", amount: 13.00, currency: "GBP", category: "Government", status: "current" },
  { airportCode: "LHR", airportName: "Heathrow", country: "United Kingdom", taxCode: "UB", taxName: "UK Passenger Service Charge", amount: 40.00, currency: "GBP", category: "Airport", status: "current" },
  { airportCode: "LHR", airportName: "Heathrow", country: "United Kingdom", taxCode: "QO", taxName: "Security Charge", amount: 11.50, currency: "GBP", category: "Security", status: "current" },

  // JFK - New York
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "US", taxName: "US Transportation Tax", amount: 19.70, currency: "USD", category: "Government", status: "current" },
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "XY", taxName: "US Immigration Fee", amount: 7.00, currency: "USD", category: "Government", status: "current" },
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "XA", taxName: "APHIS Fee", amount: 3.96, currency: "USD", category: "Government", status: "current" },
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "AY", taxName: "September 11 Security Fee", amount: 5.60, currency: "USD", category: "Security", status: "current" },
  { airportCode: "JFK", airportName: "JFK Intl", country: "United States", taxCode: "XF", taxName: "Passenger Facility Charge", amount: 4.50, currency: "USD", category: "Airport", status: "current" },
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
