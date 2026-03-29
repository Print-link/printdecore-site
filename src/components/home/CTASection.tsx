import { type CountryConfig } from "../../config/countries";
import largeFormat from "../../assets/images/largeFormat/large_1.jpg";
import { WaitlistForm } from "./WaitlistForm";

interface CTASectionProps {
	country: CountryConfig;
}

export function CTASection({ country }: CTASectionProps) {
	return (
		<section className="relative overflow-hidden">
			{/* Background Image */}
			<div className="absolute inset-0">
				<img
					src={largeFormat}
					alt="Professional large format prints"
					className="w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-[#181611]/80" />
			</div>

			<div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col items-center text-center">
				<h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
					Be the first to know
				</h2>
				<p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
					We're launching soon across {country.name}. Join the waitlist
					and get early access to Printdecore — your neighbourhood print
					marketplace.
				</p>
				<WaitlistForm
					userType="customer"
					country={country.code}
					variant="cta"
				/>
			</div>
		</section>
	);
}
