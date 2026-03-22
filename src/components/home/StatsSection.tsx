/**
 * Stats Section
 *
 * Impressive numbers to build trust and credibility.
 */

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { type CountryConfig } from "../../config/countries";

interface StatsSectionProps {
	country: CountryConfig;
}

const stats = [
	{
		value: "Fast",
		label: "Turnaround",
		description: "Most orders processed and delivered within hours",
	},
	{
		value: "Verified",
		label: "Vendors",
		description: "Vetted printing partners in your city",
	},
	{
		value: "Secure",
		label: "Payments",
		description: "Escrow-protected transactions on every order",
	},
	{
		value: "Local",
		label: "Coverage",
		description: "Print shops across major cities in your country",
	},
];

export function StatsSection({ country }: StatsSectionProps) {
	const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

	return (
		<section className="py-24 bg-[#181611] dark:bg-[#0f0d08] relative overflow-hidden">
			{/* Subtle decorative elements */}
			<div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
			<div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
				<motion.div
					ref={ref}
					className="text-center mb-16"
					initial={{ opacity: 0, y: 20 }}
					animate={inView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.5 }}
				>
					<p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
						By the Numbers
					</p>
					<h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
						Powering print businesses across {country.name}
					</h2>
					<p className="text-lg text-gray-400 max-w-2xl mx-auto">
						From {country.cities[0]?.name || "major cities"} to{" "}
						{country.cities[country.cities.length - 1]?.name || "beyond"}, our
						growing network delivers quality prints every day.
					</p>
				</motion.div>

				<div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
					{stats.map((stat, index) => (
						<motion.div
							key={stat.label}
							className="text-center"
							initial={{ opacity: 0, y: 20 }}
							animate={inView ? { opacity: 1, y: 0 } : {}}
							transition={{ duration: 0.5, delay: index * 0.1 }}
						>
							<p className="text-4xl sm:text-5xl font-extrabold text-primary mb-2">
								{stat.value}
							</p>
							<p className="text-lg font-bold text-white mb-1">
								{stat.label}
							</p>
							<p className="text-sm text-gray-500">{stat.description}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
