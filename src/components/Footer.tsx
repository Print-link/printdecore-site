/**
 * Footer - Enterprise Redesign
 *
 * Comprehensive footer with newsletter, links, social, and legal.
 */

import logoArt from "../assets/LogoArt.png";
import { type CountryConfig } from "../config/countries";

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
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
    { label: "Cookie Policy", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
};

const socialLinks = [
  //   { name: "Twitter", icon: "X", href: "#" },
  { name: "LinkedIn", icon: "in", href: "#" },
  { name: "Instagram", icon: "IG", href: "#" },
  { name: "Facebook", icon: "FB", href: "#" },
];

export function Footer({ country }: FooterProps) {
  return (
    <footer className="bg-[#181611] dark:bg-[#0a0906] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-7 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2">
            <img
              src={logoArt}
              alt="Printdecore Logo"
              className="h-16 w-auto mb-4"
            />
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              The digital marketplace for professional printing services.
              Connecting businesses with verified local print vendors across
              Africa.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="h-9 w-9 rounded-lg bg-gray-800 hover:bg-primary hover:text-[#181611] flex items-center justify-center text-xs font-bold text-gray-400 transition-all duration-200"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Customer Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wide mb-4">
              For Customers
            </h4>
            <ul className="space-y-3">
              {footerLinks.customers.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Vendor Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wide mb-4">
              For Vendors
            </h4>
            <ul className="space-y-3">
              {footerLinks.vendors.map((link) => {
                const href = link.href.includes("{{locale}}")
                  ? link.href.replace(
                      "{{locale}}",
                      `/${country?.locale || "en-gh"}`,
                    )
                  : link.href;
                return (
                  <li key={link.label}>
                    <a
                      href={href}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-sm text-gray-400 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wide mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => {
                const href = link.href.includes("{{locale}}")
                  ? link.href.replace("{{locale}}", `/${country?.locale || "en-gh"}`)
                  : link.href;
                return (
                  <li key={link.label}>
                    <a
                      href={href}
                      className="text-sm text-gray-400 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wide mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wide mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* City Links Bar - Bolt-style */}
      {country && country.cities.length > 0 && (
        <div className="border-t border-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">
              Printdecore in {country.name}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {country.cities.map((city) => (
                <a
                  key={city.code}
                  href={`/${country.locale}/cities/${city.code}/`}
                  className="text-sm text-gray-400 hover:text-primary transition-colors"
                >
                  {city.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Printdecore. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {country && (
              <p className="text-sm text-gray-500 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">
                  location_on
                </span>
                Serving {country.name} &middot;{" "}
                {country.content.trustIndicators?.coverage || "Nationwide"}
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
