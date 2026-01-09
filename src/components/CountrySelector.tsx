import { useState, useRef, useEffect } from 'react';
import { type CountryConfig, getAllCountries } from '../config/countries';
import { CountryFlag } from './CountryFlag';

interface CountrySelectorProps {
  currentCountry: CountryConfig;
  onCountryChange: (country: CountryConfig) => void;
}

/**
 * Country Selector Component
 * Similar to Bolt's country/language selector in header
 */
export function CountrySelector({ currentCountry, onCountryChange }: CountrySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const countries = getAllCountries();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleCountrySelect = (country: CountryConfig) => {
    onCountryChange(country);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium text-gray-700 dark:text-gray-300"
        aria-label="Select country"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <CountryFlag 
          countryCode={currentCountry.code} 
          size={20}
          className="flex-shrink-0"
          title={currentCountry.name}
        />
        <span className="hidden sm:inline">{currentCountry.code}</span>
        <span className="material-symbols-outlined text-[16px] transition-transform" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          expand_more
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#181611] rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50 max-h-96 overflow-y-auto">
          <div className="p-2">
            <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
              Select Country
            </div>
            {countries.map((country) => (
              <button
                key={country.code}
                onClick={() => handleCountrySelect(country)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  currentCountry.code === country.code
                    ? 'bg-primary/10 text-primary font-semibold'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <CountryFlag 
                  countryCode={country.code} 
                  size={20}
                  className="flex-shrink-0"
                  title={country.name}
                />
                <div className="flex-1 text-left">
                  <div className="font-medium">{country.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {country.locale.toUpperCase()}
                  </div>
                </div>
                {currentCountry.code === country.code && (
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    check_circle
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

