import { useEffect, useState } from 'react';
import { type CountryConfig } from "../config/countries";
import { logTelemetry } from "../utils/telemetry";
//comment
const COOKIE_NAME = 'pd_user_type';
const ALWAYS_COOKIE = 'pd_always_redirect_entry';
const APP_CUSTOMER = 'https://app.printdecore.com';
const APP_VENDOR = 'https://agents.printdecore.com';
const DISMISS_KEY = 'pd_gate_dismissed_home';

function setCookie(name: string, value: string, days: number) {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${expires.toUTCString()};path=/`;
}

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()!.split(';').shift() || null;
  return null;
}

function getBooleanCookie(name: string, defaultValue: boolean): boolean {
  const v = getCookie(name);
  if (v === null) return defaultValue;
  return v === 'true';
}

type GateProps = {
  country?: CountryConfig;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function OnboardRedirectGate(_props: GateProps) {
  const [show, setShow] = useState<boolean>(false);
  const [alwaysRedirect, setAlwaysRedirect] = useState<boolean>(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(DISMISS_KEY);
    const initialAlways = getBooleanCookie(ALWAYS_COOKIE, false);
    // setAlwaysRedirect(initialAlways);

    // Auto-redirect on entry if user has previously chosen and always-redirect is enabled
    const userType = getCookie(COOKIE_NAME);
    if (userType && initialAlways) {
      const target = userType === 'customer' ? APP_CUSTOMER : APP_VENDOR;
      logTelemetry('AutoRedirectOnEntry', { target, locale: typeof window !== 'undefined' ? window.location.pathname : 'unknown' });
      window.location.href = target;
      return;
    }

    if (dismissed === 'true') {
      // setShow(false);
    } else {
      // setShow(true);
      logTelemetry('BannerShown', { locale: typeof window !== 'undefined' ? window.location.pathname : 'unknown' });
    }
  }, []);

  const toggleAlways = () => {
    const newVal = !alwaysRedirect;
    setAlwaysRedirect(newVal);
    setCookie(ALWAYS_COOKIE, newVal ? 'true' : 'false', 365);
    logTelemetry('AlwaysRedirectToggled', { enabled: newVal, locale: typeof window !== 'undefined' ? window.location.pathname : 'unknown' });
  };

  const handleCustomer = () => {
    setCookie(COOKIE_NAME, 'customer', 30);
    logTelemetry('BannerChoice', { choice: 'customer', locale: typeof window !== 'undefined' ? window.location.pathname : 'unknown' });
    window.location.href = APP_CUSTOMER;
  };

  const handleVendor = () => {
    setCookie(COOKIE_NAME, 'vendor', 30);
    logTelemetry('BannerChoice', { choice: 'vendor', locale: typeof window !== 'undefined' ? window.location.pathname : 'unknown' });
    window.location.href = APP_VENDOR;
  };

  const handleDismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, 'true');
    setShow(false);
    logTelemetry('BannerDismissed', { locale: typeof window !== 'undefined' ? window.location.pathname : 'unknown' });
  };

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="Site onboarding options"
      className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-[#181611]/95 border-t border-gray-200 dark:border-gray-700 px-4 py-3 md:py-4 md:px-6 z-40 shadow-md"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
        <div className="flex-1 text-sm md:text-base text-gray-700 dark:text-gray-100 flex flex-col md:flex-row md:items-center md:gap-4">
          <span>Explore Printdecore. Ready to proceed with a tailored path?</span>
          <span className="hidden md:inline-block text-xs text-gray-500 ml-2">Always redirect on entry</span>
          <span className="md:hidden text-xs text-gray-500 mt-2">Always redirect on entry</span>
        </div>
        <div className="flex items-center gap-2 md:gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-700 dark:text-gray-200">Always redirect on entry</span>
            <div
              role="switch"
              aria-checked={alwaysRedirect}
              onClick={toggleAlways}
              className={`w-14 h-7 rounded-full cursor-pointer flex items-center p-1 ${alwaysRedirect ? 'bg-green-500' : 'bg-gray-300'}`}
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow-md transform duration-200 ${alwaysRedirect ? 'translate-x-7' : 'translate-x-0'}`}
              />
            </div>
          </div>
          <button
            onClick={handleCustomer}
            className="px-4 py-2 rounded bg-primary text-[#181611] font-semibold shadow hover:shadow-lg"
          >
            Find print agents near me
          </button>
          <button
            onClick={handleVendor}
            className="px-4 py-2 rounded border-2 border-primary text-primary font-semibold hover:bg-primary/10"
          >
            Onboard your business
          </button>
          <button
            onClick={handleDismiss}
            className="px-3 py-2 rounded text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Continue browsing
          </button>
        </div>
      </div>
    </div>
  );
}
