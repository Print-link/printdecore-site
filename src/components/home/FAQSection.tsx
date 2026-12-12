/**
 * FAQ Section
 *
 * Expandable accordion-style frequently asked questions.
 */

import { Reveal } from "../motion/Reveal";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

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
			"Yes. You pay through Paystack with mobile money or card, and the money goes to the shop's verified payout account. Your card and wallet details go to Paystack, never to the shop or to us. If a shop turns your order down before printing starts, you're refunded automatically.",
	},
	{
		question: "Which countries do you operate in?",
		answer:
			"We currently operate in Ghana, Nigeria, South Africa, and Kenya, with active vendor networks in major cities across these countries. We're expanding rapidly to serve more African markets.",
	},
	{
		question: "How do I become a print vendor?",
		answer:
			"Joining is free and simple. Sign up through our vendor portal, submit your business details for verification, and start receiving orders from customers in your area. You'll get access to our management dashboard, analytics, and payouts to your bank or mobile money account through Paystack.",
	},
	{
		question: "What file formats do you accept?",
		answer:
			"We accept all major file formats including PDF, PNG, JPG, JPEG, AI, PSD, SVG, TIFF, and EPS. Our vendors handle format compatibility, so you can upload whatever you have.",
	},
	{
		question: "What if I'm not satisfied with my print?",
		answer:
			"Message the shop from your order first; most problems are fixed fastest that way. If that doesn't sort it out, contact our support team and we'll work it through with the shop.",
	},
];

function FAQItem({
	faq,
	id,
	isOpen,
	onToggle,
}: {
	faq: (typeof faqs)[0];
	id: string;
	isOpen: boolean;
	onToggle: () => void;
}) {
	return (
		<div className="border-t border-stock-deep last:border-b">
			<h3>
				<button
					onClick={onToggle}
					aria-expanded={isOpen}
					aria-controls={`${id}-answer`}
					className="flex w-full items-center justify-between gap-8 py-6 text-left"
				>
					<span className="type-title text-[1.2rem] sm:text-[1.35rem]">
						{faq.question}
					</span>
					<span
						className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
							isOpen ? "bg-ink text-white" : "bg-stock text-ink"
						}`}
					>
						<Plus
							className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
						/>
					</span>
				</button>
			</h3>
			<AnimatePresence initial={false}>
				{isOpen && (
					<motion.div
						id={`${id}-answer`}
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.22 }}
						className="overflow-hidden"
					>
						<p className="max-w-2xl pb-7 pr-14 text-[1.05rem] leading-relaxed text-ink-muted">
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

	return (
		<section className="bg-stock py-20 lg:py-28">
			<div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12">
				<div className="lg:col-span-4">
					<Reveal className="lg:sticky lg:top-28">
						<h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)]">
							Questions, answered
						</h2>
						<p className="type-lede mt-6">
							Can't find what you need?{" "}
							<a
								href="mailto:printdecoreofficial@gmail.com"
								className="font-semibold text-ink underline decoration-primary decoration-[3px] underline-offset-4"
							>
								Email our team
							</a>
							.
						</p>
					</Reveal>
				</div>
				<div className="lg:col-span-8">
					{faqs.map((faq, index) => (
						<FAQItem
							key={index}
							id={`faq-${index}`}
							faq={faq}
							isOpen={openIndex === index}
							onToggle={() =>
								setOpenIndex(openIndex === index ? null : index)
							}
						/>
					))}
				</div>
			</div>
		</section>
	);
}
