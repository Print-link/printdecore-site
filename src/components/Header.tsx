/**
 * Header
 *
 * At the top of the page the bar sits flat across the width. Once you
 * scroll, it settles into a floating, frosted pill. On mobile the menu opens
 * as a full-height sheet (rendered in a portal so the blur can't trap it).
 */

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { scrollToId } from "./motion/SmoothScroll";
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
  // { label: "What we print", kind: "anchor", id: "services", fallback: "home" },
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
    if (scrollToId(item.id)) return;
    setCurrentPage(item.fallback);
    window.setTimeout(() => {
      scrollToId(item.id);
    }, 120);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`mx-auto transition-[max-width,margin,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isScrolled && !isMenuOpen ? "max-w-[76rem] px-3 pt-3" : "max-w-full px-0 pt-0"
          }`}
      >
        <div
          className={`transition-[background-color,box-shadow,border-radius] duration-500 ${isScrolled && !isMenuOpen
            ? "rounded-full bg-white/80 shadow-[0_10px_30px_-12px_rgba(20,26,38,0.25),0_0_0_1px_rgba(20,26,38,0.06)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-white"
            }`}
        >
          <div className={`flex items-center justify-between gap-6 transition-[height,padding] duration-500 ${isScrolled && !isMenuOpen ? "h-[60px] pl-5 pr-2 sm:pl-6" : "shell h-[72px]"}`}>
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
              className="hidden xl:flex items-center gap-1"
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

            <div className="hidden xl:flex items-center gap-2">
              {country && onCountryChange && (
                <CountrySelector
                  currentCountry={country}
                  onCountryChange={onCountryChange}
                />
              )}
              {country && <RegisterDropdown countryLocale={country.locale} />}
            </div>

            <button
              className="xl:hidden -mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-stock"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {isMenuOpen && createPortal(
        <nav
          className="xl:hidden fixed inset-x-0 top-[72px] bottom-0 z-[60] overflow-y-auto bg-white"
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
        , document.body)}
    </header>
  );
}
