import { VendorHero } from "../components/vendor/VendorHero";
import { VendorFeatures } from "../components/vendor/VendorFeatures";
import { type CountryConfig } from "../config/countries";

interface VendorsProps {
  country: CountryConfig;
}

export function Vendors({ country }: VendorsProps) {
  const simulateVendorSignup = () => {
    const detail = { vendorName: "Demo Vendor", id: "dev-123" };
    window.dispatchEvent(new CustomEvent("VendorAccountCreated", { detail }));
  };

  return (
    <>
      {/* Hero Section */}
      <VendorHero country={country} />

      {/* Stats Section */}
      {/* <VendorStats /> */}

      {/* Features Section */}
      <VendorFeatures />

      {import.meta.env.DEV && (
        <button
          onClick={simulateVendorSignup}
          style={{ position: "fixed", bottom: 12, right: 12, zIndex: 9999 }}
          aria-label="Dev: simulate vendor signup"
          className="px-3 py-2 bg-gray-800 text-white rounded shadow-sm"
        >
          Dev Vendor Signup
        </button>
      )}
    </>
  );
}
