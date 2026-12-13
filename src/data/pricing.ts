// Tutoring plan prices for each country we offer.
// Used by the Pricing page and the booking (assessment) modal.

export interface PricingPlan {
  id: string;
  name: string;
  classesPerWeek: number;
  pricePerWeek: number;
  effectivePerClass: number;
  supportText: string;
  savePercentage?: number;
  isPopular?: boolean;
}

export interface CountryPricing {
  code: string;
  name: string;
  flagImage: string;
  currency: string;
  currencyPrefix: string;
  plans: PricingPlan[];
}

export const pricingData: CountryPricing[] = [
  {
    code: "gb",
    name: "United Kingdom",
    flagImage: "/images/flags/gb.svg",
    currency: "GBP",
    currencyPrefix: "£",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 30, effectivePerClass: 25, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 58, effectivePerClass: 24, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 86, effectivePerClass: 22.6, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 138, effectivePerClass: 21, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "us",
    name: "United States",
    flagImage: "/images/flags/us.svg",
    currency: "USD",
    currencyPrefix: "$",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 34, effectivePerClass: 35, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 66, effectivePerClass: 33, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 97, effectivePerClass: 30, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 156, effectivePerClass: 28, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "ae",
    name: "United Arab Emirates",
    flagImage: "/images/flags/ae.svg",
    currency: "AED",
    currencyPrefix: "AED ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 90, effectivePerClass: 75, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 175, effectivePerClass: 70, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 257, effectivePerClass: 65, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 414, effectivePerClass: 62, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "nz",
    name: "New Zealand",
    flagImage: "/images/flags/nz.svg",
    currency: "NZD",
    currencyPrefix: "NZD ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 51, effectivePerClass: 40, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 99, effectivePerClass: 37.5, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 145, effectivePerClass: 35, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 235, effectivePerClass: 33, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "au",
    name: "Australia",
    flagImage: "/images/flags/au.svg",
    currency: "AUD",
    currencyPrefix: "AUD ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 43, effectivePerClass: 45, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 83, effectivePerClass: 42.5, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 123, effectivePerClass: 38.3, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 198, effectivePerClass: 36, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "qa",
    name: "Qatar",
    flagImage: "/images/flags/qa.svg",
    currency: "QAR",
    currencyPrefix: "QAR ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 90, effectivePerClass: 130, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 175, effectivePerClass: 120, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 257, effectivePerClass: 110, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 414, effectivePerClass: 102, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "ca",
    name: "Canada",
    flagImage: "/images/flags/ca.svg",
    currency: "CAD",
    currencyPrefix: "CAD $",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 47, effectivePerClass: 40, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 91, effectivePerClass: 38, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 134, effectivePerClass: 35, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 216, effectivePerClass: 33, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "ie",
    name: "Ireland",
    flagImage: "/images/flags/ie.svg",
    currency: "EUR",
    currencyPrefix: "€",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 35, effectivePerClass: 30, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 68, effectivePerClass: 29, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 100, effectivePerClass: 27.3, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 161, effectivePerClass: 25, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
  {
    code: "sa",
    name: "Saudi Arabia",
    flagImage: "/images/flags/sa.svg",
    currency: "SAR",
    currencyPrefix: "SAR ",
    plans: [
      { id: "starter", name: "Starter", classesPerWeek: 1, pricePerWeek: 92, effectivePerClass: 80, supportText: "Basic support" },
      { id: "progress", name: "Progress", classesPerWeek: 2, pricePerWeek: 179, effectivePerClass: 75, supportText: "Regular learning" },
      { id: "accelerate", name: "Accelerate", classesPerWeek: 3, pricePerWeek: 262, effectivePerClass: 70, supportText: "Best progress", savePercentage: 14, isPopular: true },
      { id: "intensive", name: "Intensive", classesPerWeek: 5, pricePerWeek: 423, effectivePerClass: 66, supportText: "Intensive support", savePercentage: 20 },
    ],
  },
];

/** Pricing for a country, matched by country code or name. Defaults to the UK. */
export function getCountryPricing(codeOrName?: string | null): CountryPricing {
  const key = (codeOrName || "").trim().toLowerCase();
  return (
    pricingData.find((c) => c.code === key || c.name.toLowerCase() === key) ??
    pricingData[0]!
  );
}
