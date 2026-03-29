/**
 * Earn With Us Section - Bolt-Inspired Multi-Audience
 *
 * Addresses multiple audience segments (like Bolt's Ride/Drive/Food/Business),
 * targeting both customers and vendors/business partners.
 */

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import { WaitlistModal } from "../WaitlistModal";
import colorDiagram from "../../assets/working-with-color-diagram.jpg";

interface EarnWithUsSectionProps {
	country: CountryConfig;
}

const audiences = [
	{
		id: "customer",
		badge: "For Customers",
		badgeIcon: "shopping_bag",
		title: "Order prints at the tap of a button",
		description:
			"Upload your designs, compare prices from verified local vendors, and get professional prints delivered to your doorstep. It's that simple.",
		features: [
			"Compare prices from multiple vendors",
			"Real-time order tracking",
			"Secure escrow payments",
			"Fast local delivery",
		],
		ctaLabel: "Join Waitlist",
		ctaAction: "customer",
		icon: "print",
	},
	{
		id: "vendor",
		badge: "For Vendors",
		badgeIcon: "storefront",
		title: "Grow your printing business with zero upfront cost",
		description:
			"Join our network of verified vendors and get a steady stream of customers. Set your own prices, manage orders from your dashboard, and get paid weekly.",
		features: [
			"Free to join, no monthly fees",
			"Business analytics dashboard",
			"WhatsApp order notifications",
			"Flexible capacity management",
		],
		ctaLabel: "Become a Vendor",
		ctaAction: "vendor",
		icon: "store",
	},
	{
		id: "business",
		badge: "For Businesses",
		badgeIcon: "business_center",
		title: "Streamline your corporate printing needs",
		description:
			"Manage all your company's printing from one dashboard. Bulk orders, consistent quality, and dedicated account support for teams of any size.",
		features: [
			"Dedicated account manager",
			"Bulk order discounts",
			"Branded merchandise",
			"Priority turnaround times",
		],
		ctaLabel: "Contact Sales",
		ctaAction: "business",
		icon: "corporate_fare",
	},
];

export function EarnWithUsSection({ country }: EarnWithUsSectionProps) {
	const navigate = useNavigate();
	const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
	const [showWaitlist, setShowWaitlist] = useState(false);

	const handleCTA = (action: string) => {
		if (action === "customer") {
			setShowWaitlist(true);
			return;
		} else if (action === "vendor") {
			navigate(`/${country.locale}/vendors`);
		} else {
			navigate(`/${country.locale}/about`);
		}
	};

	return (
		<section className="relative py-24 lg:py-32 bg-[#181611] overflow-hidden">
			{/* Background image - visible but not overpowering */}
			<div className="absolute inset-0">
				<img
					src={colorDiagram}
					alt=""
					className="w-full h-full object-cover opacity-20"
				/>
				<div className="absolute inset-0 bg-gradient-to-b from-[#181611] via-[#181611]/60 to-[#181611]" />
			</div>
			{/* Gradient blobs for depth */}
			<div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
			<div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl pointer-events-none" />

			<div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<motion.div
					ref={ref}
					className="text-center max-w-3xl mx-auto mb-16"
					initial={{ opacity: 0, y: 20 }}
					animate={inView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.5 }}
				>
					<p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
						Built for Everyone
					</p>
					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
						One platform, every printing need
					</h2>
					<p className="text-lg text-gray-400">
						Whether you're ordering prints, running a print shop, or managing
						corporate printing — Printdecore has you covered.
					</p>
				</motion.div>

				{/* Audience Cards */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{audiences.map((audience, index) => (
						<motion.article
							key={audience.id}
							className="group relative rounded-2xl border border-gray-800 bg-[#1f1a12] p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/30 flex flex-col"
							initial={{ opacity: 0, y: 20 }}
							animate={inView ? { opacity: 1, y: 0 } : {}}
							transition={{ duration: 0.5, delay: index * 0.15 }}
						>
							{/* Badge */}
							<span className="inline-flex items-center gap-1.5 self-start rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-bold text-primary mb-6">
								<span className="material-symbols-outlined text-sm">
									{audience.badgeIcon}
								</span>
								{audience.badge}
							</span>

							{/* Icon */}
							<div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
								<span className="material-symbols-outlined text-3xl text-primary">
									{audience.icon}
								</span>
							</div>

							{/* Content */}
							<h3 className="text-xl font-bold text-white mb-3">
								{audience.title}
							</h3>
							<p className="text-gray-400 leading-relaxed mb-6 text-sm">
								{audience.description}
							</p>

							{/* Features List */}
							<ul className="space-y-3 mb-8 flex-grow">
								{audience.features.map((feature) => (
									<li
										key={feature}
										className="flex items-start gap-2.5 text-sm text-gray-400"
									>
										<span
											className="material-symbols-outlined text-base text-primary mt-0.5 flex-shrink-0"
											style={{
												fontVariationSettings: "'FILL' 1",
											}}
										>
											check_circle
										</span>
										{feature}
									</li>
								))}
							</ul>

							{/* CTA */}
							<button
								onClick={() => handleCTA(audience.ctaAction)}
								className="group/btn inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold bg-primary text-[#181611] shadow-lg shadow-primary/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/20"
							>
								{audience.ctaLabel}
								<ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
							</button>
						</motion.article>
					))}
				</div>
			</div>

			<WaitlistModal
				isOpen={showWaitlist}
				onClose={() => setShowWaitlist(false)}
				country={country.locale.toUpperCase()}
			/>
		</section>
	);
}
