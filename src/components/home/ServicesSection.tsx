/**
 * Services Section - Marketplace/Platform Approach
 *
 * Inspired by Bolt's product grid. Positions Printdecore as a platform
 * with distinct offerings for different audiences — NOT as a direct
 * print service provider.
 */

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";
import largeFormat from "../../assets/images/largeFormat/large_2.jpg";
import documentPrinting from "../../assets/images/documentPrinting/paper_1.jpg";
import stickerPrinting from "../../assets/images/stickerPrinting/sticker_2.jpg";
import businessTools from "../../assets/images/whyjoin/bussinessToolsIllustration.jpg";

const products = [
	{
		id: "marketplace",
		title: "Print Marketplace",
		tagline: "Find a vendor, get it printed",
		description:
			"Browse verified print vendors near you, compare prices and reviews, then place your order — all from one platform.",
		cta: "Find Print Vendors",
		ctaAction: "customer",
		image: largeFormat,
		imageAlt: "Browse local print vendors on the Printdecore marketplace",
		accent: "bg-primary",
		size: "large" as const,
	},
	{
		id: "business",
		title: "Printdecore for Business",
		tagline: "Corporate printing, simplified",
		description:
			"Bulk orders, consistent quality across branches, and a single dashboard to manage all your company's printing needs.",
		cta: "Learn More",
		ctaAction: "about",
		image: documentPrinting,
		imageAlt: "Corporate and business printing solutions",
		accent: "bg-blue-600",
		size: "small" as const,
	},
	{
		id: "vendor",
		title: "Become a Vendor",
		tagline: "Grow your print shop online",
		description:
			"List your services, receive orders from customers in your area, and get paid directly to your bank account.",
		cta: "Start Earning",
		ctaAction: "vendor",
		image: businessTools,
		imageAlt: "Vendor dashboard and business growth tools",
		accent: "bg-accent",
		size: "small" as const,
	},
	{
		id: "whatsapp",
		title: "Order via WhatsApp",
		tagline: "Your prints, just a message away",
		description:
			"Chat directly with vendors on WhatsApp. Send your files, get a quote, and pay — without downloading any app.",
		cta: "See How It Works",
		ctaAction: "how-it-works",
		image: stickerPrinting,
		imageAlt: "Order prints through WhatsApp messaging",
		accent: "bg-green-600",
		size: "large" as const,
	},
];

export function ServicesSection() {
	const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

	const handleCTA = (action: string) => {
		if (action === "customer") {
			localStorage.setItem("pd_user_role", "customer");
			window.location.reload();
		} else if (action === "vendor") {
			window.location.href = "/en-gh/vendors";
		} else if (action === "about") {
			window.location.href = "/en-gh/about";
		} else if (action === "how-it-works") {
			const el = document.getElementById("how-it-works");
			if (el) el.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<section className="py-24 lg:py-32 bg-white dark:bg-[#181611]">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<motion.div
					ref={ref}
					className="text-center max-w-3xl mx-auto mb-16"
					initial={{ opacity: 0, y: 20 }}
					animate={inView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.5 }}
				>
					<p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
						The all-in-one print platform
					</p>
					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181611] dark:text-white mb-5">
						One platform for every printing need
					</h2>
					<p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
						Whether you're ordering prints, running a print shop, or managing
						corporate printing — everything happens on Printdecore.
					</p>
				</motion.div>

				{/* Product Cards - Horizontal scroll on mobile, grid on desktop */}
				<div className="-mx-4 sm:-mx-6 lg:mx-0">
					<div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 lg:px-0 pb-4 lg:pb-0 lg:grid lg:grid-cols-2 lg:gap-5 lg:overflow-visible scrollbar-hide">
						{products.map((product, index) => (
							<motion.article
								key={product.id}
								className="group relative rounded-2xl overflow-hidden cursor-pointer snap-start shrink-0 w-[85vw] sm:w-[70vw] lg:w-auto"
								initial={{ opacity: 0, y: 20 }}
								animate={inView ? { opacity: 1, y: 0 } : {}}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								onClick={() => handleCTA(product.ctaAction)}
							>
								{/* Image */}
								<div className="relative aspect-[16/10] overflow-hidden">
									<img
										src={product.image}
										alt={product.imageAlt}
										className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
									/>
									{/* Gradient overlay */}
									<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

									{/* Content overlay */}
									<div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
										{/* Accent dot + tagline */}
										<div className="flex items-center gap-2 mb-3">
											<div
												className={`h-2.5 w-2.5 rounded-full ${product.accent}`}
											/>
											<span className="text-xs font-bold text-white/70 uppercase tracking-wider">
												{product.tagline}
											</span>
										</div>

										{/* Title */}
										<h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mb-2 leading-tight">
											{product.title}
										</h3>

										{/* Description */}
										<p className="text-sm text-white/80 leading-relaxed mb-4 max-w-md line-clamp-2 sm:line-clamp-none">
											{product.description}
										</p>

										{/* CTA */}
										<div className="flex items-center gap-2 text-white font-bold text-sm group-hover:gap-3 transition-all duration-300">
											<span>{product.cta}</span>
											<ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
										</div>
									</div>
								</div>
							</motion.article>
						))}
					</div>

					{/* Scroll indicator dots - mobile only */}
					<div className="flex justify-center gap-2 mt-4 lg:hidden">
						{products.map((product) => (
							<div
								key={product.id}
								className={`h-1.5 rounded-full transition-all ${product.accent} opacity-30 w-6`}
							/>
						))}
					</div>
				</div>

				{/* Bottom stat ticker - horizontal scroll */}
				<motion.div
					className="mt-10 -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden border-t border-gray-100 dark:border-gray-800"
					initial={{ opacity: 0 }}
					animate={inView ? { opacity: 1 } : {}}
					transition={{ duration: 0.5, delay: 0.5 }}
				>
					<div className="relative py-5">
						<div className="flex animate-scroll-x whitespace-nowrap">
							{[...Array(2)].map((_, setIndex) => (
								<div key={setIndex} className="flex shrink-0">
									{[
										{ icon: "storefront", label: "Verified Vendors" },
										{ icon: "location_on", label: "Multiple Cities" },
										{ icon: "category", label: "All Print Categories" },
										{ icon: "verified", label: "Escrow Protection" },
										{ icon: "schedule", label: "Fast Turnaround" },
										{ icon: "payments", label: "Secure Payments" },
										{ icon: "support_agent", label: "Dedicated Support" },
										{ icon: "star", label: "Quality Guaranteed" },
									].map((stat) => (
										<div
											key={`${setIndex}-${stat.label}`}
											className="flex items-center gap-2.5 px-8 text-gray-500 dark:text-gray-400"
										>
											<span className="material-symbols-outlined text-lg text-primary">
												{stat.icon}
											</span>
											<span className="text-sm font-semibold whitespace-nowrap">
												{stat.label}
											</span>
											<span className="ml-6 h-1 w-1 rounded-full bg-gray-300 dark:bg-gray-600" />
										</div>
									))}
								</div>
							))}
						</div>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
