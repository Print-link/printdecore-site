import { useEffect, useState } from 'react';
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
			className="fixed bottom-0 left-0 right-0 z-40
        bg-white/95 dark:bg-[#181611]/95
        border-t border-gray-200 dark:border-gray-700
        shadow-lg"
			role="region"
			aria-label="Site onboarding options"
		>
			{/* Screen reader live updates */}
			<div aria-live="polite" className="sr-only">
				{liveStatus}
			</div>

			{/* Dismiss (larger tap target on mobile) */}
			<button
				aria-label="Dismiss banner"
				onClick={handleDismiss}
				className="absolute top-2 right-3 text-lg text-gray-600 dark:text-gray-300"
			>
				✕
			</button>

			<div className="max-w-7xl mx-auto px-4 py-4 md:px-6 md:py-5">
				<div className="flex flex-col gap-4">
					{/* Text */}
					<div className="text-sm md:text-base text-gray-700 dark:text-gray-100">
						<p className="font-medium">
							Printdecore helps you find trusted print agents near you.
						</p>
						<p className="text-xs text-gray-500 mt-1 hidden md:block">
							Discover, compare, and order from local printers
						</p>
					</div>

					{/* Actions */}
					<div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
						{/* Buttons */}
						<div className="flex flex-col gap-2 md:flex-row md:gap-3 w-full md:w-auto">
							<button
								onClick={handleCustomer}
								className="w-full md:w-auto px-4 py-3 rounded
                  bg-primary text-[#181611]
                  font-semibold shadow
                  active:scale-[0.98]"
							>
								Find print agents near me
							</button>

							<button
								onClick={handleVendor}
								className="w-full md:w-auto px-4 py-3 rounded
                  border-2 border-primary
                  text-primary font-semibold
                  hover:bg-primary/10
                  active:scale-[0.98]"
							>
								I am a business owner
							</button>

							<button
								onClick={handleDismiss}
								className="w-full md:w-auto px-4 py-3 rounded
                  text-gray-600 dark:text-gray-300
                  hover:bg-gray-100 dark:hover:bg-gray-800"
							>
								Continue browsing
							</button>
						</div>

						{/* Always redirect toggle */}
						<div className="flex items-center justify-between md:justify-start gap-3 mt-2 md:mt-0">
							<span className="text-xs text-gray-700 dark:text-gray-200">
								Always redirect on entry
							</span>
							<div
								role="switch"
								aria-checked={alwaysRedirect}
								onClick={toggleAlways}
								className={`w-14 h-7 rounded-full cursor-pointer flex items-center p-1
                  ${alwaysRedirect ? "bg-green-500" : "bg-gray-300"}`}
							>
								<div
									className={`bg-white w-5 h-5 rounded-full shadow
                    transform transition-transform
                    ${alwaysRedirect ? "translate-x-7" : "translate-x-0"}`}
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);  
}
