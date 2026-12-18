/**
 * Footer - Enterprise Redesign
 *
 * Comprehensive footer with newsletter, links, social, and legal.
 */

import logoArt from "../assets/optimized/logo-wordmark-light.png";
import { type CountryConfig } from "../config/countries";
import { AppStoreBadge } from "./brand/AppStoreBadge";

interface FooterProps {
  country?: CountryConfig;
}

const footerLinks = {
  customers: [
    { label: "Order a Print", href: "#" },
    { label: "Large Format Printing", href: "#services" },
    { label: "Document Printing", href: "#services" },
    { label: "Sticker Printing", href: "#services" },
    { label: "Custom Printing", href: "#services" },
    { label: "Pricing", href: "#" },
  ],
  vendors: [
    { label: "Become a Vendor", href: "{{locale}}/vendors" },
    { label: "Vendor Dashboard", href: "https://agents.printdecore.com/" },
    { label: "Commission & Payouts", href: "{{locale}}/commission-payouts" },
    { label: "Growth Plans", href: "{{locale}}/growth-plans" },
  ],
  company: [
    { label: "About Us", href: "{{locale}}/team" },
    // { label: "Careers", href: "#" },
    { label: "Blog", href: "{{locale}}/blog" },
    // { label: "Press", href: "#" },
    { label: "Contact", href: "{{locale}}/contact" },
  ],
  resources: [
    { label: "Help Center", href: "#" },
    // { label: "API Documentation", href: "#" },
    // { label: "File Guidelines", href: "#" },
    // { label: "Status", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "{{locale}}/privacy" },
    { label: "Terms of Service", href: "{{locale}}/terms" },
    { label: "Cookie Policy", href: "{{locale}}/privacy#cookies" },
    { label: "Refund Policy", href: "{{locale}}/refunds" },
  ],
};

const socialLinks = [
  //   { name: "Twitter", icon: "X", href: "#" },
  { name: "LinkedIn", icon: "in", href: "#" },
  { name: "Instagram", icon: "IG", href: "#" },
  { name: "Facebook", icon: "FB", href: "#" },
];

export function Footer({ country }: FooterProps) {
  const locale = `/${country?.locale || "en-gh"}`;
  const resolve = (href: string) => href.replace("{{locale}}", locale);

  const columns = [
    { title: "Customers", links: footerLinks.customers },
    { title: "Print shops", links: footerLinks.vendors },
    { title: "Company", links: [...footerLinks.company, ...footerLinks.resources] },
    { title: "Legal", links: footerLinks.legal },
  ];

  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div className="shell pt-20 lg:pt-24">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <img
              src={logoArt}
              alt="Printdecore"
              className="h-9 w-auto"
            />
            <p className="mt-5 max-w-xs leading-relaxed text-white/60">
              The marketplace for printing in Africa. We connect customers
              with verified local print shops and handle payment and delivery.
            </p>
            <AppStoreBadge tone="light" className="mt-7" />
            <div className="mt-6 flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white/70 ring-1 ring-white/20 transition-colors hover:bg-primary hover:text-ink hover:ring-primary"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <h2 className="text-sm text-white/45">{col.title}</h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => {
                  const href = resolve(link.href);
                  const external = href.startsWith("http");
                  return (
                    <li key={link.label}>
                      <a
                        href={href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="text-[0.975rem] text-white/80 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        {country && country.cities.length > 0 && (
          <div className="mt-16 border-t border-white/10 pt-8">
            <h2 className="text-sm text-white/45">Printdecore in {country.name}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {country.cities.map((city) => (
                <a
                  key={city.code}
                  href={`/${country.locale}/cities/${city.code}`}
                  className="rounded-full px-4 py-2 text-sm text-white/80 ring-1 ring-white/15 transition-colors hover:bg-white hover:text-ink"
                >
                  {city.name}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 py-7 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Printdecore. All rights reserved.</p>
          {country && (
            <p>
              Serving {country.name}
              {country.content.trustIndicators?.coverage
                ? `: ${country.content.trustIndicators.coverage}`
                : ""}
            </p>
          )}
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge like a bleed */}
      <div aria-hidden className="select-none">
        <p className="type-display -mb-[0.2em] whitespace-nowrap text-center text-[13.4vw] leading-[0.8] text-white/[0.06]">
          printdecore
        </p>
      </div>
    </footer>
  );
}
