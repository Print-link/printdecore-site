/**
 * Country and Locale Configuration
 * Similar to Bolt's approach: https://bolt.eu/en-gh/cities/accra/
 * Supports country-specific SEO, content, and routing
 */

export interface CountryConfig {
  code: string; // ISO 3166-1 alpha-2 (e.g., 'GH', 'NG', 'ZA')
  name: string;
  flag: string;
  locale: string; // e.g., 'en-gh', 'en-ng'
  currency: string; // ISO 4217 currency code
  currencyName: string;
  currencySymbol: string;
  phoneCode?: string; // International dialing code
  cities: {
    code: string;
    name: string;
    description?: string;
    landmarks?: string[]; // Local landmarks for SEO
  }[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
    popularSearches?: string[];
  };
  content: {
    hero: {
      headline: string;
      subheadline: string;
      cta: string;
    };
    trustIndicators?: {
      vendorCount?: string;
      deliveryTime?: string;
      coverage?: string;
    };
  };
}

export const COUNTRIES: Record<string, CountryConfig> = {
  GH: {
    code: "GH",
    name: "Ghana",
    flag: "🇬🇭",
    locale: "en-gh",
    currency: "GHS",
    currencyName: "Ghanaian Cedi",
    currencySymbol: "GH₵",
    phoneCode: "233",
    cities: [
      {
        code: "accra",
        name: "Accra",
        description:
          "Wherever you are in Accra, count on Printdecore for professional printing services in minutes! From Oyarifa to Ridge, from Kasoa to Spintex, professional prints are only a tap away.",
        landmarks: [
          "Oyarifa",
          "Ridge",
          "Kasoa",
          "Spintex",
          "Tema",
          "Labone",
          "East Legon",
          "Cantonments",
        ],
      },
      {
        code: "kumasi",
        name: "Kumasi",
        description:
          "Professional printing services across Kumasi. From Adum to Ahodwo, from Asokwa to Bantama, get quality prints delivered fast.",
        landmarks: ["Adum", "Ahodwo", "Asokwa", "Bantama", "Suame", "Santasi"],
      },
      {
        code: "tema",
        name: "Tema",
        description:
          "Fast and reliable printing services in Tema. Connect with top-rated local print vendors.",
        landmarks: ["Community 1", "Community 2", "Community 4", "Harbour"],
      },
    ],
    seo: {
      title:
        "Printdecore in Ghana - Professional Printing Services | Accra, Kumasi, Tema",
      description:
        "Professional printing services in Ghana. Connect with top-rated local print vendors in Accra, Kumasi, and Tema. Get quality prints delivered to your doorstep in 24 hours.",
      keywords: [
        "printing services Ghana",
        "print vendors Accra",
        "print shops Kumasi",
        "professional printing Ghana",
        "print delivery Accra",
        "local printers Ghana",
        "document printing Accra",
        "large format printing Ghana",
        "sticker printing Kumasi",
        "print marketplace Ghana",
      ],
      popularSearches: [
        "printing services Accra",
        "print vendors near me",
        "document printing Ghana",
        "poster printing Accra",
        "banner printing Kumasi",
      ],
    },
    content: {
      hero: {
        headline: "Print Smarter. Faster. Anywhere in Ghana.",
        subheadline:
          "Skip the queues, upload your designs, and get professional prints delivered to your doorstep in 24 hours.",
        cta: "Order a Print",
      },
      trustIndicators: {
        vendorCount: "Growing",
        deliveryTime: "Fast",
        coverage: "Accra, Kumasi, Tema",
      },
    },
  },
  NG: {
    code: "NG",
    name: "Nigeria",
    flag: "🇳🇬",
    locale: "en-ng",
    currency: "NGN",
    currencyName: "Nigerian Naira",
    currencySymbol: "₦",
    phoneCode: "234",
    cities: [
      {
        code: "lagos",
        name: "Lagos",
        description:
          "Wherever you are in Lagos, count on Printdecore for professional printing services in minutes! From Ikeja to Victoria Island, from Lekki to Surulere, professional prints are only a tap away.",
        landmarks: [
          "Ikeja",
          "Victoria Island",
          "Lekki",
          "Surulere",
          "Yaba",
          "Ikoyi",
          "Festac",
          "Agege",
        ],
      },
      {
        code: "abuja",
        name: "Abuja",
        description:
          "Professional printing services across Abuja. From Garki to Wuse, from Maitama to Asokoro, get quality prints delivered fast.",
        landmarks: ["Garki", "Wuse", "Maitama", "Asokoro", "Gwarinpa", "Kubwa"],
      },
      {
        code: "port-harcourt",
        name: "Port Harcourt",
        description:
          "Fast and reliable printing services in Port Harcourt. Connect with top-rated local print vendors.",
        landmarks: ["Rumuokoro", "GRA", "Oroworukwo", "Trans Amadi"],
      },
    ],
    seo: {
      title:
        "Printdecore in Nigeria - Professional Printing Services | Lagos, Abuja, Port Harcourt",
      description:
        "Professional printing services in Nigeria. Connect with top-rated local print vendors in Lagos, Abuja, and Port Harcourt. Get quality prints delivered to your doorstep in 24 hours.",
      keywords: [
        "printing services Nigeria",
        "print vendors Lagos",
        "print shops Abuja",
        "professional printing Nigeria",
        "print delivery Lagos",
        "local printers Nigeria",
        "document printing Lagos",
        "large format printing Nigeria",
        "sticker printing Abuja",
        "print marketplace Nigeria",
      ],
      popularSearches: [
        "printing services Lagos",
        "print vendors near me",
        "document printing Nigeria",
        "poster printing Lagos",
        "banner printing Abuja",
      ],
    },
    content: {
      hero: {
        headline: "Print Smarter. Faster. Anywhere in Nigeria.",
        subheadline:
          "The digital marketplace connecting you to top-rated local printing vendors across Lagos, Abuja, and Port Harcourt. Skip the queues, upload your designs, and get professional prints delivered to your doorstep in 24 hours.",
        cta: "Order a Print",
      },
      trustIndicators: {
        vendorCount: "Growing",
        deliveryTime: "Fast",
        coverage: "Lagos, Abuja, Port Harcourt",
      },
    },
  },
  ZA: {
    code: "ZA",
    name: "South Africa",
    flag: "🇿🇦",
    locale: "en-za",
    currency: "ZAR",
    currencyName: "South African Rand",
    currencySymbol: "R",
    phoneCode: "27",
    cities: [
      {
        code: "johannesburg",
        name: "Johannesburg",
        description:
          "Wherever you are in Johannesburg, count on Printdecore for professional printing services in minutes! From Sandton to Rosebank, from Midrand to Braamfontein, professional prints are only a tap away.",
        landmarks: [
          "Sandton",
          "Rosebank",
          "Midrand",
          "Braamfontein",
          "Melrose",
          "Parkhurst",
          "Fourways",
        ],
      },
      {
        code: "cape-town",
        name: "Cape Town",
        description:
          "Professional printing services across Cape Town. From City Bowl to Sea Point, from Woodstock to Claremont, get quality prints delivered fast.",
        landmarks: [
          "City Bowl",
          "Sea Point",
          "Woodstock",
          "Claremont",
          "Newlands",
          "Constantia",
        ],
      },
      {
        code: "durban",
        name: "Durban",
        description:
          "Fast and reliable printing services in Durban. Connect with top-rated local print vendors.",
        landmarks: ["Umhlanga", "Berea", "Glenwood", "Morningside"],
      },
    ],
    seo: {
      title:
        "Printdecore in South Africa - Professional Printing Services | Johannesburg, Cape Town, Durban",
      description:
        "Professional printing services in South Africa. Connect with top-rated local print vendors in Johannesburg, Cape Town, and Durban. Get quality prints delivered to your doorstep in 24 hours.",
      keywords: [
        "printing services South Africa",
        "print vendors Johannesburg",
        "print shops Cape Town",
        "professional printing South Africa",
        "print delivery Johannesburg",
        "local printers South Africa",
        "document printing Cape Town",
        "large format printing South Africa",
        "sticker printing Durban",
        "print marketplace South Africa",
      ],
      popularSearches: [
        "printing services Johannesburg",
        "print vendors near me",
        "document printing Cape Town",
        "poster printing Johannesburg",
        "banner printing Durban",
      ],
    },
    content: {
      hero: {
        headline: "Print Smarter. Faster. Anywhere in South Africa.",
        subheadline:
          "The digital marketplace connecting you to top-rated local printing vendors across Johannesburg, Cape Town, and Durban. Skip the queues, upload your designs, and get professional prints delivered to your doorstep in 24 hours.",
        cta: "Order a Print",
      },
      trustIndicators: {
        vendorCount: "Growing",
        deliveryTime: "Fast",
        coverage: "Johannesburg, Cape Town, Durban",
      },
    },
  },
  KE: {
    code: "KE",
    name: "Kenya",
    flag: "🇰🇪",
    locale: "en-ke",
    currency: "KES",
    currencyName: "Kenyan Shilling",
    currencySymbol: "KSh",
    phoneCode: "254",
    cities: [
      {
        code: "nairobi",
        name: "Nairobi",
        description:
          "Wherever you are in Nairobi, count on Printdecore for professional printing services in minutes! From Westlands to Kilimani, from Karen to Lavington, professional prints are only a tap away.",
        landmarks: [
          "Westlands",
          "Kilimani",
          "Karen",
          "Lavington",
          "Parklands",
          "Runda",
          "Hurlingham",
        ],
      },
      {
        code: "mombasa",
        name: "Mombasa",
        description:
          "Professional printing services across Mombasa. From Nyali to Bamburi, from Kizingo to Likoni, get quality prints delivered fast.",
        landmarks: ["Nyali", "Bamburi", "Kizingo", "Likoni", "Kisauni"],
      },
    ],
    seo: {
      title:
        "Printdecore in Kenya - Professional Printing Services | Nairobi, Mombasa",
      description:
        "Professional printing services in Kenya. Connect with top-rated local print vendors in Nairobi and Mombasa. Get quality prints delivered to your doorstep in 24 hours.",
      keywords: [
        "printing services Kenya",
        "print vendors Nairobi",
        "print shops Mombasa",
        "professional printing Kenya",
        "print delivery Nairobi",
        "local printers Kenya",
        "document printing Nairobi",
        "large format printing Kenya",
        "sticker printing Mombasa",
        "print marketplace Kenya",
      ],
      popularSearches: [
        "printing services Nairobi",
        "print vendors near me",
        "document printing Kenya",
        "poster printing Nairobi",
        "banner printing Mombasa",
      ],
    },
    content: {
      hero: {
        headline: "Print Smarter. Faster. Anywhere in Kenya.",
        subheadline:
          "The digital marketplace connecting you to top-rated local printing vendors across Nairobi and Mombasa. Skip the queues, upload your designs, and get professional prints delivered to your doorstep in 24 hours.",
        cta: "Order a Print",
      },
      trustIndicators: {
        vendorCount: "Growing",
        deliveryTime: "Fast",
        coverage: "Nairobi, Mombasa",
      },
    },
  },
};

/**
 * Get country config by code
 */
export function getCountryByCode(code: string): CountryConfig | undefined {
  return COUNTRIES[code.toUpperCase()];
}

/**
 * Get all supported countries
 */
export function getAllCountries(): CountryConfig[] {
  return Object.values(COUNTRIES);
}

/**
 * Get default country (Ghana)
 */
export function getDefaultCountry(): CountryConfig {
  return COUNTRIES.GH;
}

/**
 * Detect country from browser locale or default
 */
export function detectCountry(): CountryConfig {
  // Try to detect from browser
  if (typeof window !== "undefined") {
    const locale = navigator.language.toLowerCase();

    // Check for locale matches
    for (const country of Object.values(COUNTRIES)) {
      if (
        locale.includes(country.code.toLowerCase()) ||
        locale.includes(country.locale)
      ) {
        return country;
      }
    }

    // Try geoip or other detection methods
    // For now, default to Ghana
  }

  return getDefaultCountry();
}

/**
 * Format currency amount
 */
export function formatCurrency(amount: number, country: CountryConfig): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: country.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
