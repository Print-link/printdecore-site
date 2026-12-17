import { Helmet } from "react-helmet-async";
import { type CountryConfig } from "../config/countries";
import { StructuredData } from "./StructuredData";

interface SEOHeadProps {
  country: CountryConfig;
  city?: { code: string; name: string };
  page?:
    | "home"
    | "vendors"
    | "how-it-works"
    | "about"
    | "commission-payouts"
    | "growth-plans"
    | "contact"
    | "blog"
    | "privacy"
    | "terms"
    | "refunds";
  canonical?: string;
}

export function SEOHead({
  country,
  city,
  page = "home",
  canonical,
}: SEOHeadProps) {
  // Generate page-specific titles and descriptions
  const getPageSEO = () => {
    const baseTitle = city
      ? `Printdecore in ${city.name}, ${country.name} - Professional Printing Services`
      : `Printdecore in ${country.name} - Professional Printing Services`;

    const baseDescription = city
      ? `Professional printing services in ${city.name}, ${country.name}. Connect with top-rated local print vendors and get quality prints delivered in 24 hours.`
      : `Professional printing services in ${country.name}. Connect with top-rated local print vendors across ${country.cities.map((c) => c.name).join(", ")} and get quality prints delivered in 24 hours.`;

    switch (page) {
      case "vendors":
        return {
          title: `Become a Print Vendor in ${country.name} | Printdecore`,
          description: `Join Printdecore's network of professional print vendors in ${country.name}. Get access to thousands of customers and grow your printing business.`,
          keywords: [
            "become a print vendor",
            "print partner program",
            "printing business opportunities",
            `print vendors ${country.name.toLowerCase()}`,
            "join print marketplace",
          ],
        };
      case "how-it-works":
        return {
          title: `How Printdecore Works | ${country.name} Printing Services`,
          description: `Learn how Printdecore connects you with top-rated local print vendors in ${country.name}. Simple 3-step process to get professional prints delivered.`,
          keywords: [
            "how printdecore works",
            "printing process",
            "order prints online",
            "print delivery service",
            "printing platform guide",
          ],
        };
      case "about":
        return {
          title: `About Printdecore | ${country.name}'s Leading Printing Marketplace`,
          description: `Learn about Printdecore's mission to revolutionize printing services in ${country.name}. Connect with local vendors and get quality prints delivered.`,
          keywords: [
            "about printdecore",
            "printing marketplace",
            "print company",
            `printing services ${country.name.toLowerCase()}`,
            "local print vendors",
          ],
        };
      case "privacy":
        return {
          title: "Privacy Policy | Printdecore",
          description:
            "What Printdecore collects, why we need it, who sees it and how to delete your account.",
          keywords: ["printdecore privacy policy", "delete printdecore account"],
        };
      case "terms":
        return {
          title: "Terms of Service | Printdecore",
          description: "The agreement between you and Printdecore when you order printing through us.",
          keywords: ["printdecore terms of service"],
        };
      case "refunds":
        return {
          title: "Refund Policy | Printdecore",
          description: "When you can cancel a Printdecore order, when you get your money back and how to report a problem.",
          keywords: ["printdecore refund policy", "cancel print order"],
        };
      default:
        return {
          title: baseTitle,
          description: baseDescription,
          keywords: [
            ...country.seo.keywords,
            ...(city
              ? [city.name.toLowerCase(), `${city.name.toLowerCase()} printers`]
              : []),
          ],
        };
    }
  };

  const seo = getPageSEO();
  const legal = page === "privacy" || page === "terms" || page === "refunds";
  const currentUrl =
    canonical ||
    (legal ? `https://printdecore.com/${country.locale}/${page}` : undefined) ||
    `https://printdecore.com${city ? `/${country.locale}/cities/${city.code}` : `/${country.locale}`}`;

  return (
    <>
      <Helmet>
        {/* Primary Meta Tags */}
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords.join(", ")} />

        {/* Canonical URL */}
        <link rel="canonical" href={currentUrl} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:site_name" content="Printdecore" />
        <meta
          property="og:image"
          content="https://printdecore.com/og-image.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={seo.title} />
        <meta property="og:locale" content="en_US" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@printdecore" />
        <meta name="twitter:creator" content="@printdecore" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta
          name="twitter:image"
          content="https://printdecore.com/twitter-image.jpg"
        />
        <meta name="twitter:image:alt" content={seo.title} />

        {/* Additional SEO Meta */}
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="googlebot" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="geo.region" content={country.code} />
        <meta
          name="geo.placename"
          content={city?.name || country.cities[0]?.name || country.name}
        />

        {/* Alternate Languages */}
        <link
          rel="alternate"
          hrefLang="en-gh"
          href="https://printdecore.com/en-gh"
        />
        <link
          rel="alternate"
          hrefLang="en-ng"
          href="https://printdecore.com/en-ng"
        />
        <link
          rel="alternate"
          hrefLang="en-za"
          href="https://printdecore.com/en-za"
        />
        <link
          rel="alternate"
          hrefLang="en-ke"
          href="https://printdecore.com/en-ke"
        />
        <link
          rel="alternate"
          hrefLang="x-default"
          href="https://printdecore.com"
        />

        {/* Language and Region */}
        <html lang={country.locale.split("-")[0]} />
      </Helmet>

      {/* Enhanced Structured Data */}
      <StructuredData country={country} city={city} page={page as any} />
    </>
  );
}
