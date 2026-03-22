/**
 * Vendor CTA Section
 *
 * Full-bleed image-driven section to recruit print vendors,
 * similar to the Vendor Hero page approach.
 */

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import smallBusinessOwner from "../../assets/small-business-owner.jpg";

interface VendorCTASectionProps {
	country: CountryConfig;
}

export function VendorCTASection({ country }: VendorCTASectionProps) {
	const navigate = useNavigate();
	const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

	return (
		<section className="relative overflow-hidden">
			{/* Background Image */}
			<div className="absolute inset-0">
				<img
					src={smallBusinessOwner}
					alt="Print vendor working in their shop"
					className="w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
			</div>

			<div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
				<motion.div
					ref={ref}
					className="max-w-2xl"
					initial={{ opacity: 0, y: 30 }}
					animate={inView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.6 }}
				>
					<span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-primary mb-6">
						<span className="material-symbols-outlined text-base">
							handshake
						</span>
						For Print Partners
					</span>

					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight">
						Own a print shop? Let customers find you.
					</h2>
					<p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg">
						Join Printdecore and start receiving orders from customers in
						your area. Free to join, no commitments — just more business
						for your print shop.
					</p>

					{/* Benefits */}
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
						{[
							{ icon: "group", text: "Customers come to you" },
							{ icon: "payments", text: "Secure weekly payouts" },
							{ icon: "insights", text: "Business analytics" },
							{ icon: "schedule", text: "Set your own schedule" },
						].map((item) => (
							<div
								key={item.text}
								className="flex items-center gap-2.5 text-white/80 text-sm"
							>
								<span
									className="material-symbols-outlined text-primary text-lg"
									style={{ fontVariationSettings: "'FILL' 1" }}
								>
									{item.icon}
								</span>
								<span>{item.text}</span>
							</div>
						))}
					</div>

					<button
						onClick={() => navigate(`/${country.locale}/vendors`)}
						className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-[#181611] shadow-lg shadow-primary/20 transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
					>
						Become a Vendor
						<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
					</button>
				</motion.div>
			</div>
		</section>
	);
}
