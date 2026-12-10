import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown } from "lucide-react";
import { type CountryConfig, getAllCountries } from "../config/countries";
import { CountryFlag } from "./CountryFlag";

interface CountrySelectorProps {
  currentCountry: CountryConfig;
  onCountryChange: (country: CountryConfig) => void;
  /** Open the list above the button */
  placement?: "down" | "up";
  /** Colour scheme of the surface the selector sits on */
  tone?: "light" | "dark";
}

/**
 * Market selector (Bolt-style country switcher).
 */
export function CountrySelector({
  currentCountry,
  onCountryChange,
  placement = "down",
  tone = "light",
}: CountrySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const countries = getAllCountries();

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-medium transition-colors ${
          tone === "dark"
            ? "text-white/80 ring-1 ring-white/20 hover:bg-white/10"
            : "text-ink-soft hover:bg-stock"
        }`}
        aria-label={`Market: ${currentCountry.name}. Change market`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <CountryFlag
          countryCode={currentCountry.code}
          size={20}
          className="flex-shrink-0 rounded-[3px]"
          title={currentCountry.name}
        />
        <span>{currentCountry.name}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className={`absolute z-50 w-64 rounded-2xl bg-white p-2 text-ink shadow-[0_24px_60px_-20px_rgba(20,26,38,0.35)] ring-1 ring-stock-deep ${
            placement === "up" ? "bottom-full mb-3 left-0" : "top-full mt-3 right-0"
          }`}
        >
          {countries.map((country) => {
            const active = currentCountry.code === country.code;
            return (
              <button
                key={country.code}
                role="option"
                aria-selected={active}
                onClick={() => {
                  onCountryChange(country);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[0.95rem] transition-colors ${
                  active ? "bg-stock font-semibold" : "hover:bg-stock"
                }`}
              >
                <CountryFlag
                  countryCode={country.code}
                  size={22}
                  className="flex-shrink-0 rounded-[3px]"
                  title={country.name}
                />
                <span className="flex-1">{country.name}</span>
                {active && <Check className="h-4 w-4" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
