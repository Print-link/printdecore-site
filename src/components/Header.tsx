/**
 * Header
 *
 * Quiet, Bolt-style bar: logo, a short nav, market + register on the right.
 * On mobile the menu opens as a full-height sheet with large type.
 */

import { useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoArt from "../assets/optimized/logo-wordmark.png";
import { CountrySelector } from "./CountrySelector";
import { RegisterDropdown } from "./RegisterDropdown";
import { type CountryConfig } from "../config/countries";
import { useScroll } from "../hooks/useScroll";

type Page = "home" | "vendors" | "how-it-works" | "about";

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  setCurrentPage: (page: Page) => void;
  country?: CountryConfig;
  onCountryChange?: (country: CountryConfig) => void;
}

type NavItem =
  | { label: string; kind: "anchor"; id: string; fallback: Page }
  | { label: string; kind: "page"; page: Page };

const NAV: NavItem[] = [
  { label: "What we print", kind: "anchor", id: "services", fallback: "home" },
  { label: "How it works", kind: "anchor", id: "how-it-works", fallback: "how-it-works" },
  { label: "Resources", kind: "anchor", id: "resources", fallback: "home" },
  { label: "For print shops", kind: "page", page: "vendors" },
  { label: "About", kind: "page", page: "about" },
];

export function Header({
  isMenuOpen,
  setIsMenuOpen,
  setCurrentPage,
  country,
  onCountryChange,
}: HeaderProps) {
  const { isScrolled } = useScroll(12);

  // Lock page scroll while the mobile sheet is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const go = (item: NavItem) => {
    setIsMenuOpen(false);
    if (item.kind === "page") {
      setCurrentPage(item.page);
      return;
    }
    const el = document.getElementById(item.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setCurrentPage(item.fallback);
    window.setTimeout(() => {
      document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
        isScrolled ? "shadow-[0_1px_0_#DFE2E6]" : ""
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <button
          onClick={() => {
            setIsMenuOpen(false);
            setCurrentPage("home");
          }}
          className="flex-shrink-0"
          aria-label="Printdecore home"
        >
          <img src={logoArt} alt="Printdecore" className="h-[30px] w-auto sm:h-[34px]" />
        </button>

        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {NAV.map((item) => (
            <button
              key={item.label}
              onClick={() => go(item)}
              className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-ink-soft transition-colors hover:bg-stock hover:text-ink"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {country && onCountryChange && (
            <CountrySelector
              currentCountry={country}
              onCountryChange={onCountryChange}
            />
          )}
          {country && <RegisterDropdown countryLocale={country.locale} />}
        </div>

        <button
          className="lg:hidden -mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-stock"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-white"
          aria-label="Mobile navigation"
        >
          <div className="shell flex min-h-full flex-col pb-10 pt-4">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.label} className="border-b border-stock-deep">
                  <button
                    onClick={() => go(item)}
                    className="type-title w-full py-5 text-left text-[1.75rem]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-4 pt-10">
              {country && onCountryChange && (
                <CountrySelector
                  currentCountry={country}
                  onCountryChange={onCountryChange}
                  placement="up"
                />
              )}
              {country && (
                <RegisterDropdown
                  countryLocale={country.locale}
                  placement="up"
                  block
                />
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
