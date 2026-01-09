import { type CountryConfig } from "../../config/countries";

interface CTASectionProps {
	country: CountryConfig;
}

export function CTASection({ country }: CTASectionProps) {
	return (
		<section className="py-20 lg:py-32 bg-primary/10 dark:bg-primary/5">
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
				<h2 className="text-4xl sm:text-5xl font-extrabold text-[#181611] dark:text-white mb-6">
					Ready to Get Started?
				</h2>
				<p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
					Join thousands of satisfied customers across {country.name} who trust
					Printdecore for their printing needs.
				</p>
				<div className="flex flex-col sm:flex-row gap-4 justify-center">
					<button className="flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-base font-bold text-[#181611] shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-xl">
						<span className="material-symbols-outlined">shopping_bag</span>
						Order Your First Print
					</button>
					<button className="flex items-center justify-center gap-2 rounded-lg border-2 border-primary bg-transparent px-8 py-4 text-base font-bold text-[#181611] dark:text-white hover:bg-primary/10 transition-colors">
						Learn More
					</button>
				</div>
			</div>
		</section>
	);
}
