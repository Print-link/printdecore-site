/**
 * Features Section - Image-Driven
 *
 * Split layout with a large image on one side and feature list on the other.
 * Images tell the story instead of just icons.
 */

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { type CountryConfig } from "../../config/countries";
import securePayment from "../../assets/images/whyjoin/securePaymentImage.jpg";
import customerAccess from "../../assets/images/whyjoin/instantCustomerAccessImage.jpg";

interface FeaturesSectionProps {
	country: CountryConfig;
}

export function FeaturesSection({ country: _country }: FeaturesSectionProps) {
	const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
	const [ref2, inView2] = useInView({ threshold: 0.1, triggerOnce: true });

	return (
		<section
			className="bg-white dark:bg-[#181611]"
			itemScope
			itemType="https://schema.org/Service"
		>
			{/* Block 1: Image left, content right */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
				<div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
					{/* Image */}
					<motion.div
						ref={ref}
						className="w-full lg:w-1/2"
						initial={{ opacity: 0, x: -30 }}
						animate={inView ? { opacity: 1, x: 0 } : {}}
						transition={{ duration: 0.6 }}
					>
						<div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
							<img
								src={customerAccess}
								alt="Customer browsing print vendors on Printdecore"
								className="w-full h-full object-cover"
							/>
						</div>
					</motion.div>

					{/* Content */}
					<motion.div
						className="w-full lg:w-1/2"
						initial={{ opacity: 0, x: 30 }}
						animate={inView ? { opacity: 1, x: 0 } : {}}
						transition={{ duration: 0.6, delay: 0.15 }}
					>
						<p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
							Why Printdecore
						</p>
						<h2
							className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-6"
							itemProp="name"
						>
							Skip the queues. Print from anywhere.
						</h2>
						<p
							className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed"
							itemProp="description"
						>
							We're connecting businesses with the best local print vendors —
							turning a fragmented industry into a seamless digital experience.
						</p>

						<div className="space-y-5">
							{[
								{
									icon: "rocket_launch",
									title: "Fast Turnaround",
									description:
										"Most orders are processed and delivered the same day or next day.",
								},
								{
									icon: "storefront",
									title: "Verified Local Vendors",
									description:
										"Every vendor is vetted for quality. Support print shops in your community.",
								},
								{
									icon: "sell",
									title: "Transparent Pricing",
									description:
										"Compare prices upfront. No hidden fees, no surprises at checkout.",
								},
							].map((feature) => (
								<div key={feature.title} className="flex gap-4">
									<div className="flex-shrink-0 h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center">
										<span className="material-symbols-outlined text-xl text-primary">
											{feature.icon}
										</span>
									</div>
									<div>
										<h3 className="text-base font-bold text-[#181611] dark:text-white mb-0.5">
											{feature.title}
										</h3>
										<p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
											{feature.description}
										</p>
									</div>
								</div>
							))}
						</div>
					</motion.div>
				</div>
			</div>

			{/* Block 2: Content left, image right */}
			<div className="bg-background-light dark:bg-background-dark">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
					<div className="flex flex-col lg:flex-row-reverse gap-12 lg:gap-20 items-center">
						{/* Image */}
						<motion.div
							ref={ref2}
							className="w-full lg:w-1/2"
							initial={{ opacity: 0, x: 30 }}
							animate={inView2 ? { opacity: 1, x: 0 } : {}}
							transition={{ duration: 0.6 }}
						>
							<div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
								<img
									src={securePayment}
									alt="Secure payment processing on Printdecore"
									className="w-full h-full object-cover"
								/>
							</div>
						</motion.div>

						{/* Content */}
						<motion.div
							className="w-full lg:w-1/2"
							initial={{ opacity: 0, x: -30 }}
							animate={inView2 ? { opacity: 1, x: 0 } : {}}
							transition={{ duration: 0.6, delay: 0.15 }}
						>
							<p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
								Secure by Default
							</p>
							<h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-6">
								Your money is protected on every order
							</h2>
							<p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
								We built the payment system around trust. Every transaction
								is escrow-protected, so you only pay when you're satisfied.
							</p>

							<div className="space-y-5">
								{[
									{
										icon: "lock",
										title: "Escrow Payments",
										description:
											"Your payment is held securely until you confirm delivery and satisfaction.",
									},
									{
										icon: "credit_card",
										title: "Paystack Powered",
										description:
											"Industry-standard payment processing. Cards, mobile money, and bank transfers.",
									},
									{
										icon: "support_agent",
										title: "Dispute Resolution",
										description:
											"If something goes wrong, our support team steps in to make it right.",
									},
								].map((feature) => (
									<div key={feature.title} className="flex gap-4">
										<div className="flex-shrink-0 h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center">
											<span className="material-symbols-outlined text-xl text-primary">
												{feature.icon}
											</span>
										</div>
										<div>
											<h3 className="text-base font-bold text-[#181611] dark:text-white mb-0.5">
												{feature.title}
											</h3>
											<p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
												{feature.description}
											</p>
										</div>
									</div>
								))}
							</div>
						</motion.div>
					</div>
				</div>
			</div>
		</section>
	);
}
