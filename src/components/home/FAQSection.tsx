/**
 * FAQ Section
 *
 * Expandable accordion-style frequently asked questions.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ChevronDown } from "lucide-react";

const faqs = [
	{
		question: "How does Printdecore work?",
		answer:
			"Printdecore connects you with verified local print vendors. Simply upload your design files, compare prices from nearby vendors, place your order, and receive professional prints delivered to your doorstep — usually within 24 hours.",
	},
	{
		question: "What types of printing services are available?",
		answer:
			"We offer a wide range of printing services including large format printing (banners, posters, signage), document printing (business cards, flyers, brochures), sticker and label printing, and custom specialty printing like T-shirts and branded merchandise.",
	},
	{
		question: "How is pricing determined?",
		answer:
			"Pricing is set by individual vendors based on the type of service, print size, quantity, and materials. You can compare prices from multiple vendors before placing your order — complete transparency with no hidden fees.",
	},
	{
		question: "Is my payment secure?",
		answer:
			"Absolutely. We use an escrow payment system powered by Paystack. Your payment is held securely until you confirm delivery and satisfaction. If there's an issue, our support team will resolve it.",
	},
	{
		question: "Which countries do you operate in?",
		answer:
			"We currently operate in Ghana, Nigeria, South Africa, and Kenya, with active vendor networks in major cities across these countries. We're expanding rapidly to serve more African markets.",
	},
	{
		question: "How do I become a print vendor?",
		answer:
			"Joining is free and simple. Sign up through our vendor portal, submit your business details for verification, and start receiving orders from customers in your area. You'll get access to our management dashboard, analytics, and weekly payouts.",
	},
	{
		question: "What file formats do you accept?",
		answer:
			"We accept all major file formats including PDF, PNG, JPG, JPEG, AI, PSD, SVG, TIFF, and EPS. Our vendors handle format compatibility, so you can upload whatever you have.",
	},
	{
		question: "What if I'm not satisfied with my print?",
		answer:
			"Customer satisfaction is our priority. If your prints don't meet the agreed specifications, you can raise a dispute through the platform. Our escrow system ensures you're protected, and our support team will help resolve any issues.",
	},
];

function FAQItem({
	faq,
	isOpen,
	onToggle,
}: {
	faq: (typeof faqs)[0];
	isOpen: boolean;
	onToggle: () => void;
}) {
	return (
		<div className="border-b border-gray-100 dark:border-gray-800 last:border-0">
			<button
				onClick={onToggle}
				className="flex items-center justify-between w-full py-6 text-left group"
			>
				<h3 className="text-base font-bold text-[#181611] dark:text-white pr-8 group-hover:text-primary transition-colors">
					{faq.question}
				</h3>
				<ChevronDown
					className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform duration-200 ${
						isOpen ? "rotate-180 text-primary" : ""
					}`}
				/>
			</button>
			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.2 }}
						className="overflow-hidden"
					>
						<p className="pb-6 text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
							{faq.answer}
						</p>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}

export function FAQSection() {
	const [openIndex, setOpenIndex] = useState<number | null>(0);
	const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

	return (
		<section className="py-24 lg:py-32 bg-white dark:bg-[#181611]">
			<div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<motion.div
					ref={ref}
					className="text-center mb-16"
					initial={{ opacity: 0, y: 20 }}
					animate={inView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.5 }}
				>
					<p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
						FAQ
					</p>
					<h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-5">
						Frequently asked questions
					</h2>
					<p className="text-lg text-gray-600 dark:text-gray-400">
						Everything you need to know about Printdecore.
					</p>
				</motion.div>

				{/* FAQ List */}
				<motion.div
					className="bg-background-light dark:bg-[#1f1a12] rounded-2xl border border-gray-100 dark:border-gray-800 px-8"
					initial={{ opacity: 0, y: 20 }}
					animate={inView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.5, delay: 0.1 }}
				>
					{faqs.map((faq, index) => (
						<FAQItem
							key={index}
							faq={faq}
							isOpen={openIndex === index}
							onToggle={() =>
								setOpenIndex(openIndex === index ? null : index)
							}
						/>
					))}
				</motion.div>
			</div>
		</section>
	);
}
