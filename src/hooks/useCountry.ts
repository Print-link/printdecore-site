import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { type CountryConfig, getCountryByCode, detectCountry } from '../config/countries';

/**
 * Hook to manage country/locale state
 * Similar to Bolt's country selector functionality
 */
export function useCountry() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Lazy initialization: read from localStorage only on mount (no useEffect)
  const [userSelectedCountry, setUserSelectedCountry] = useState<CountryConfig | null>(null);
  const [savedCountry] = useState<CountryConfig | null>(() => {
    if (typeof window === 'undefined') return null;
    const savedCountryCode = localStorage.getItem('preferredCountry');
    if (savedCountryCode) {
      return getCountryByCode(savedCountryCode) || null;
    }
    return null;
  });

  // Derive country from location synchronously (no state updates in effect)
  const countryFromUrl = useMemo(() => {
    const pathMatch = location.pathname.match(/^\/([a-z]{2}-[a-z]{2})/);
    if (pathMatch) {
      const locale = pathMatch[1];
      const countryCode = locale.split('-')[1].toUpperCase();
      const detectedCountry = getCountryByCode(countryCode);
      if (detectedCountry) {
        return detectedCountry;
      }
    }
    return null;
  }, [location.pathname]);

  // Determine final country: user selection > URL > saved > detected > default
  const country = useMemo(() => {
    if (userSelectedCountry) return userSelectedCountry;
    if (countryFromUrl) return countryFromUrl;
    if (savedCountry) return savedCountry;
    return detectCountry();
  }, [userSelectedCountry, countryFromUrl, savedCountry]);

  // Handle redirects and localStorage updates (side effects only, no state updates)
  useEffect(() => {
    // Initial redirect: if no locale in URL, redirect to country-specific URL
    const pathMatch = location.pathname.match(/^\/([a-z]{2}-[a-z]{2})/);
    if (!pathMatch) {
      const currentPath = location.pathname === '/' ? '' : location.pathname;
      navigate(`/${country.locale}${currentPath}`, { replace: true });
      return;
    }

    // Update localStorage when country changes from URL (but don't update state)
    if (countryFromUrl && countryFromUrl.code !== userSelectedCountry?.code) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('preferredCountry', countryFromUrl.code);
      }
    }
  }, [country.locale, countryFromUrl, location.pathname, navigate, userSelectedCountry]);

  const changeCountry = (newCountry: CountryConfig) => {
    setUserSelectedCountry(newCountry);
    
    // Update URL to include country locale
    const currentPath = location.pathname.replace(/^\/([a-z]{2}-[a-z]{2})/, '') || '/';
    navigate(`/${newCountry.locale}${currentPath}`);
    
    // Store preference in localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredCountry', newCountry.code);
    }
  };

  // isDetecting is false once we have a country from any source
  const isDetecting = !countryFromUrl && !userSelectedCountry && !savedCountry;

  return {
    country,
    changeCountry,
    isDetecting,
  };
}

