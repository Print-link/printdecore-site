import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { type CountryConfig } from "../config/countries";
import { logTelemetry } from "../utils/telemetry";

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
export function OnboardRedirectGateV2(_props: GateProps) {
  const [show, setShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const dismissed = sessionStorage.getItem(DISMISS_KEY);
    return dismissed !== 'true';
  });
  const [alwaysRedirect, setAlwaysRedirect] = useState<boolean>(() => 
    typeof window !== 'undefined' ? getBooleanCookie(ALWAYS_COOKIE, false) : false
  );
  const [liveStatus, setLiveStatus] = useState<string>("");

  useEffect(() => {
    const initialAlways = getBooleanCookie(ALWAYS_COOKIE, false);

    // derive locale for in-site navigation
    const localePath = (typeof window !== 'undefined' && window.location.pathname) || '/';
    // const vendorRoute = `/${localePath.split('/')[1] || 'en'}/vendors`;

    // Auto-redirect on entry if user has previously chosen and always-redirect is enabled
    const userType = getCookie(COOKIE_NAME);
    if (userType && initialAlways) {
      const target = userType === 'customer' ? APP_CUSTOMER : APP_VENDOR;
      logTelemetry('AutoRedirectOnEntry', { target, locale: localePath });
      window.location.href = target;
      return;
    }

    // If vendor account created flag is set by vendor onboarding, redirect to vendor app
    const vendorAccountCreated = typeof window !== 'undefined' ? (localStorage.getItem('pd_vendor_account_created') || null) : null;
    if (vendorAccountCreated === 'true') {
      localStorage.removeItem('pd_vendor_account_created');
      setCookie(COOKIE_NAME, 'vendor', 30);
      logTelemetry('VendorAccountCreatedRedirect', { locale: localePath, target: APP_VENDOR });
      window.location.href = APP_VENDOR;
      return;
    }

    // Log banner shown if it's visible (check sessionStorage directly)
    const dismissed = sessionStorage.getItem(DISMISS_KEY);
    if (dismissed !== 'true') {
      logTelemetry('BannerShown', { locale: localePath });
    }
  }, []);

  // Listen to vendor account created event (emitted by vendor onboarding flow in production)
  useEffect(() => {
    const handleVendorCreated = (e: Event) => {
      // mark for next SEO visit
      localStorage.setItem('pd_vendor_account_created', 'true');
      logTelemetry('VendorAccountCreatedEvent', { detail: (e as CustomEvent).detail ?? {} });
      setLiveStatus('Vendor account created. Redirect to the vendor portal will occur on your next SEO visit.');
    };
    window.addEventListener('VendorAccountCreated', handleVendorCreated as EventListener);
    return () => window.removeEventListener('VendorAccountCreated', handleVendorCreated as EventListener);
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
    const localePath = (typeof window !== 'undefined' && window.location.pathname) || '/';
    const vendorRoute = `/${localePath.split('/')[1] || 'en'}/vendors`;
    logTelemetry('BannerChoice', { choice: 'vendor', locale: localePath });
    window.location.href = vendorRoute;
  };

  const handleDismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, 'true');
    setShow(false);
    logTelemetry('BannerDismissed', { locale: typeof window !== 'undefined' ? window.location.pathname : 'unknown' });
  };

  if (!show) return null;

  return (
    <div
      className="fixed inset-x-3 bottom-3 z-40 sm:inset-x-5 sm:bottom-5"
      role="region"
      aria-label="Choose how you use Printdecore"
    >
      <div aria-live="polite" className="sr-only">
        {liveStatus}
      </div>

      <div className="relative mx-auto max-w-[86rem] rounded-[22px] bg-ink p-5 pr-14 text-white shadow-[0_24px_60px_-20px_rgba(20,26,38,0.6)] sm:p-6 sm:pr-16">
        <button
          aria-label="Dismiss"
          onClick={handleDismiss}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div>
            <p className="type-title text-[1.2rem]">
              Find trusted print shops near you
            </p>
            <p className="mt-1 hidden text-[0.95rem] text-white/60 md:block">
              Compare local printers and order online.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
            <div className="flex flex-col gap-2 sm:flex-row">
              <button onClick={handleCustomer} className="btn btn-yellow !py-3">
                Find print shops near me
              </button>
              <button
                onClick={handleVendor}
                className="btn btn-ghost !py-3 text-white hover:!bg-white/10"
              >
                I run a print shop
              </button>
              <button
                onClick={handleDismiss}
                className="btn !py-3 text-white/70 hover:text-white"
              >
                Keep browsing
              </button>
            </div>

            <button
              role="switch"
              aria-checked={alwaysRedirect}
              onClick={toggleAlways}
              className="flex items-center gap-3 text-left text-sm text-white/70"
            >
              <span
                className={`flex h-7 w-12 flex-shrink-0 items-center rounded-full p-1 transition-colors ${
                  alwaysRedirect ? "bg-primary" : "bg-white/20"
                }`}
              >
                <span
                  className={`h-5 w-5 rounded-full bg-white transition-transform ${
                    alwaysRedirect ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </span>
              Skip this next time
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
