/**
 * City Highlight Section - Bolt-Inspired
 *
 * Hyperlocal section showcasing city coverage with landmarks,
 * similar to Bolt's "Popular trips in Accra" pattern.
 */

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin, ArrowUpRight } from "lucide-react";
import { type CountryConfig } from "../../config/countries";

interface CityHighlightSectionProps {
	country: CountryConfig;
}

export function CityHighlightSection({ country }: CityHighlightSectionProps) {
	const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

	const primaryCity = country.cities[0];
	if (!primaryCity) return null;

	return (
		<section className="py-24 lg:py-32 bg-background-light dark:bg-background-dark">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<motion.div
					ref={ref}
					className="max-w-3xl mb-16"
					initial={{ opacity: 0, y: 20 }}
					animate={inView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.5 }}
				>
					<p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
						Printdecore in {country.name}
					</p>
					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181611] dark:text-white mb-5">
						From {primaryCity.landmarks?.[0] || primaryCity.name} to{" "}
						{primaryCity.landmarks?.[primaryCity.landmarks.length - 1] ||
							country.cities[country.cities.length - 1]?.name}
						, we've got you covered.
					</h2>
					<p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
						{primaryCity.description}
					</p>
				</motion.div>

				{/* City Cards Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{country.cities.map((city, index) => (
						<motion.article
							key={city.code}
							className="group relative rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#1f1a12] overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
							initial={{ opacity: 0, y: 20 }}
							animate={inView ? { opacity: 1, y: 0 } : {}}
							transition={{ duration: 0.5, delay: index * 0.1 }}
						>
							{/* City Image Placeholder */}
							<div className="relative h-48 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 dark:from-primary/10 dark:via-primary/5 dark:to-accent/5">
								<div className="absolute inset-0 flex items-center justify-center">
									<div className="text-center">
										<MapPin className="w-10 h-10 text-primary/40 mx-auto mb-2" />
										<p className="text-sm font-bold text-primary/60">
											{city.name}
										</p>
									</div>
								</div>
								{/* Hover arrow */}
								<div className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/80 dark:bg-[#181611]/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
									<ArrowUpRight className="w-4 h-4 text-[#181611] dark:text-white" />
								</div>
							</div>

							{/* Content */}
							<div className="p-6">
								<h3 className="text-xl font-bold text-[#181611] dark:text-white mb-2">
									Printdecore in {city.name}
								</h3>
								<p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
									{city.description}
								</p>

								{/* Landmarks */}
								{city.landmarks && city.landmarks.length > 0 && (
									<div className="flex flex-wrap gap-2">
										{city.landmarks.slice(0, 5).map((landmark) => (
											<span
												key={landmark}
												className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
											>
												<MapPin className="w-3 h-3" />
												{landmark}
											</span>
										))}
										{city.landmarks.length > 5 && (
											<span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/10 text-primary">
												+{city.landmarks.length - 5} more
											</span>
										)}
									</div>
								)}
							</div>
						</motion.article>
					))}
				</div>

				{/* Coverage Banner */}
				<motion.div
					className="mt-12 rounded-2xl bg-[#181611] dark:bg-[#0f0d08] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
					initial={{ opacity: 0, y: 20 }}
					animate={inView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.5, delay: 0.4 }}
				>
					<div>
						<h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
							Verified print vendors across {country.name}
						</h3>
						<p className="text-gray-400 text-sm">
							Available in{" "}
							{country.content.trustIndicators?.coverage || "major cities"}.
							Expanding to more locations soon.
						</p>
					</div>
					<button
						onClick={() => {
							localStorage.setItem("pd_user_role", "customer");
							window.location.reload();
						}}
						className="flex-shrink-0 rounded-xl bg-primary px-7 py-3.5 text-base font-bold text-[#181611] transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20"
					>
						Find Vendors Near You
					</button>
				</motion.div>
			</div>
		</section>
	);
}
