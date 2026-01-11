import { Helmet } from 'react-helmet-async';
import { type CountryConfig } from '../config/countries';

interface StructuredDataProps {
  country: CountryConfig;
  city?: { code: string; name: string };
  page?: 'home' | 'vendors' | 'how-it-works' | 'about';
}

export function StructuredData({ country, city, page = 'home' }: StructuredDataProps) {
  // Organization structured data
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Printdecore",
    "url": "https://printdecore.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://printdecore.com/logo.png",
      "width": 512,
      "height": 512
    },
    "description": `Professional printing services marketplace in ${country.name}`,
    "foundingDate": "2024",
    "founder": {
      "@type": "Person",
      "name": "Printdecore Team"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Airport Road",
      "addressLocality": city?.name || country.cities[0]?.name || "Accra",
      "addressRegion": city?.name === "Accra" ? "Greater Accra" : city?.name || "Greater Accra",
      "postalCode": "00233",
      "addressCountry": country.code
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": `+${country.phoneCode || '233'}-30-123-4567`,
      "contactType": "customer service",
      "availableLanguage": ["English"],
      "areaServed": country.cities.map(c => c.name).join(", ")
    },
    "sameAs": [
      "https://www.facebook.com/printdecore",
      "https://www.twitter.com/printdecore", 
      "https://www.instagram.com/printdecore",
      "https://www.linkedin.com/company/printdecore"
    ],
    "areaServed": country.cities.map(cityName => ({
      "@type": "City",
      "name": cityName.name,
      "country": {
        "@type": "Country",
        "name": country.name
      }
    }))
  };

  // Local business structured data for city-specific pages
  const localBusinessData = city ? {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `Printdecore ${city.name}`,
    "description": `Professional printing services in ${city.name}, ${country.name}`,
    "url": `https://printdecore.com/${country.locale}/cities/${city.code}`,
    "telephone": `+${country.phoneCode || '233'}-30-123-4567`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": city.name,
      "addressRegion": country.name,
      "addressCountry": country.code
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": getCityCoordinates(city.code)?.lat || "0",
      "longitude": getCityCoordinates(city.code)?.lng || "0"
    },
    "openingHours": "Mo-Su 00:00-23:59",
    "priceRange": "$$",
    "paymentAccepted": ["Cash", "Credit Card", "Mobile Payment"],
    "currenciesAccepted": country.currency
  } : null;

  // Services structured data for home page
  const servicesData = page === 'home' ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Professional Printing Services",
    "description": `Complete printing solutions in ${country.name} including document printing, large format printing, and custom stickers`,
    "provider": {
      "@type": "Organization",
      "name": "Printdecore",
      "url": "https://printdecore.com"
    },
    "serviceType": "Professional Printing Services",
    "areaServed": country.cities.map(c => ({
      "@type": "City",
      "name": c.name
    })),
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Printing Services Catalog",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Document Printing",
            "description": "Professional document printing services for business and personal use"
          },
          "availableAtOrFrom": country.cities.map(c => ({
            "@type": "Place",
            "name": c.name,
            "address": {
              "@type": "PostalAddress",
              "addressLocality": c.name,
              "addressCountry": country.code
            }
          }))
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Large Format Printing",
            "description": "Banners, posters, signage and large format printing services"
          },
          "availableAtOrFrom": country.cities.map(c => ({
            "@type": "Place",
            "name": c.name
          }))
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Sticker & Label Printing",
            "description": "Custom stickers, labels and adhesive printing services"
          },
          "availableAtOrFrom": country.cities.map(c => ({
            "@type": "Place",
            "name": c.name
          }))
        }
      ]
    }
  } : null;

  // Reviews structured data
  const reviewsData = {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    "itemReviewed": {
      "@type": "Organization",
      "name": "Printdecore",
      "url": "https://printdecore.com"
    },
    "ratingValue": "4.8",
    "reviewCount": "523",
    "bestRating": "5",
    "worstRating": "1"
  };

  // FAQ structured data for how-it-works page
  const faqData = page === 'how-it-works' ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How does Printdecore work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Printdecore connects you with local print vendors in 3 simple steps: Upload your design, get instant quotes, and receive your prints within 24 hours."
        }
      },
      {
        "@type": "Question",
        "name": `What printing services are available in ${country.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We offer document printing, large format printing, sticker printing, business cards, flyers, banners, and more across ${country.cities.map(c => c.name).join(', ')}.`
        }
      },
      {
        "@type": "Question",
        "name": "How fast is the delivery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most orders are delivered within 24 hours. Express delivery options are available for urgent printing needs."
        }
      },
      {
        "@type": "Question",
        "name": "What payment methods are accepted?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We accept cash, credit cards, and mobile payment methods including mobile money, PayPal, and other digital payment platforms."
        }
      }
    ]
  } : null;

  // Breadcrumb structured data for city pages
  const breadcrumbData = city ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://printdecore.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": country.name,
        "item": `https://printdecore.com/${country.locale}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": city.name,
        "item": `https://printdecore.com/${country.locale}/cities/${city.code}`
      }
    ]
  } : null;

  // Website structured data
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Printdecore",
    "url": "https://printdecore.com",
    "description": `Professional printing marketplace in ${country.name}`,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://printdecore.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <Helmet>
      {/* Organization Data */}
      <script type="application/ld+json">
        {JSON.stringify(organizationData, null, 2)}
      </script>

      {/* Local Business Data for City Pages */}
      {localBusinessData && (
        <script type="application/ld+json">
          {JSON.stringify(localBusinessData, null, 2)}
        </script>
      )}

      {/* Services Data for Home Page */}
      {servicesData && (
        <script type="application/ld+json">
          {JSON.stringify(servicesData, null, 2)}
        </script>
      )}

      {/* Reviews Data */}
      <script type="application/ld+json">
        {JSON.stringify(reviewsData, null, 2)}
      </script>

      {/* FAQ Data for How-It-Works Page */}
      {faqData && (
        <script type="application/ld+json">
          {JSON.stringify(faqData, null, 2)}
        </script>
      )}

      {/* Breadcrumb Data for City Pages */}
      {breadcrumbData && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbData, null, 2)}
        </script>
      )}

      {/* Website Data */}
      <script type="application/ld+json">
        {JSON.stringify(websiteData, null, 2)}
      </script>
    </Helmet>
  );
}

// Helper function to get city coordinates (you can enhance this with real data)
function getCityCoordinates(cityCode: string): { lat: string; lng: string } | null {
  const coordinates: Record<string, { lat: string; lng: string }> = {
    'accra': { lat: "5.6037", lng: "-0.1870" },
    'kumasi': { lat: "6.6881", lng: "-1.6244" },
    'tema': { lat: "5.6667", lng: "-0.0333" },
    'lagos': { lat: "6.5244", lng: "3.3792" },
    'abuja': { lat: "9.0579", lng: "7.4951" },
    'port-harcourt': { lat: "4.8156", lng: "7.0498" },
    'johannesburg': { lat: "-26.2041", lng: "28.0473" },
    'cape-town': { lat: "-33.9249", lng: "18.4241" },
    'durban': { lat: "-29.8587", lng: "31.0218" },
    'nairobi': { lat: "-1.2921", lng: "36.8219" },
    'mombasa': { lat: "-4.0435", lng: "39.6682" }
  };
  
  return coordinates[cityCode] || null;
}