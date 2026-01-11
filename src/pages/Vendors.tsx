import { useState } from 'react'
import { VendorHeader } from '../components/VendorHeader'
import { VendorHero } from '../components/vendor/VendorHero'
import { VendorStats } from '../components/vendor/VendorStats'
import { VendorFeatures } from '../components/vendor/VendorFeatures'
// import { VendorTestimonial } from '../components/vendor/VendorTestimonial'
// import { VendorCTA } from '../components/vendor/VendorCTA'
import { VendorFooter } from '../components/VendorFooter'
import { type CountryConfig } from "../config/countries";

interface VendorsProps {
	country: CountryConfig;
}

export function Vendors({ country: _country }: VendorsProps) {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const simulateVendorSignup = () => {
		const detail = { vendorName: 'Demo Vendor', id: 'dev-123' };
		window.dispatchEvent(new CustomEvent('VendorAccountCreated', { detail }));
	};

	return (
		<div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark text-[#181611] dark:text-gray-100 font-display transition-colors duration-200 overflow-x-hidden">
			{/* Header Navigation */}
			<VendorHeader
				isMenuOpen={isMenuOpen}
				setIsMenuOpen={setIsMenuOpen}
				country={_country}
			/>

			{/* Main Content */}
			<div className="layout-container flex h-full grow flex-col">
				{/* Hero Section */}
				<VendorHero country={_country} />

				{/* Stats Section */}
				<VendorStats />

				{/* Features Section */}
				<VendorFeatures />

				{/* Testimonial Section */}
				{/* <VendorTestimonial /> */}

				{/* CTA Section */}
				{/* <VendorCTA /> */}
			</div>

			{/* Footer */}
			<VendorFooter />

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
		</div>
	);
}
