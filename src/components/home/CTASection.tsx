import { type CountryConfig } from "../../config/countries";
import largeFormat from "../../assets/images/largeFormat/large_1.jpg";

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

			<div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center">
				<h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
					Ready to get started?
				</h2>
				<p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
					Join businesses across {country.name} who trust Printdecore
					for their printing needs.
				</p>
				<div className="flex flex-col sm:flex-row gap-4 justify-center">
					<button
						onClick={() => {
							localStorage.setItem("pd_user_role", "customer");
							window.location.reload();
						}}
						className="flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-[#181611] shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-xl"
					>
						<span className="material-symbols-outlined">shopping_bag</span>
						Order Your First Print
					</button>
					<a
						href={`/${country.locale}/vendors`}
						className="flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-transparent px-8 py-4 text-base font-bold text-white hover:bg-white/10 transition-colors"
					>
						Become a Vendor
					</a>
				</div>
			</div>
		</section>
	);
}
