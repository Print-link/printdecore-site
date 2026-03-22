/**
 * Testimonials Section
 *
 * Customer reviews in a clean card grid layout.
 */

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const testimonials = [
	{
		quote:
			"Printdecore saved us hours every week. We used to drive across town comparing prices — now we just upload and order. The quality has been consistently excellent.",
		name: "Ama Mensah",
		role: "Marketing Director",
		company: "TechStartup GH",
		rating: 5,
	},
	{
		quote:
			"As a small business owner, finding reliable printing was always stressful. Printdecore changed that completely. Fast delivery, great prices, and I love supporting local vendors.",
		name: "Chidi Okafor",
		role: "Business Owner",
		company: "BrandWorks NG",
		rating: 5,
	},
	{
		quote:
			"We order large format prints weekly for our events. The ability to compare vendors and track orders in real-time is a game-changer for our operations.",
		name: "Thandi Nkosi",
		role: "Events Manager",
		company: "Celebrate ZA",
		rating: 5,
	},
	{
		quote:
			"The escrow payment system gives us complete peace of mind. We only pay once we're satisfied with the print quality. That's how it should work.",
		name: "Kwame Asante",
		role: "Creative Director",
		company: "DesignHub",
		rating: 5,
	},
	{
		quote:
			"Printdecore's vendor network in Nairobi is impressive. I've tried four different vendors through the platform and every single order has exceeded expectations.",
		name: "Wanjiku Kamau",
		role: "Brand Manager",
		company: "FreshBrand KE",
		rating: 5,
	},
	{
		quote:
			"From business cards to large banners, everything comes out perfect. The turnaround time is incredible — sometimes we get same-day delivery!",
		name: "Emeka Eze",
		role: "Entrepreneur",
		company: "PrintLove NG",
		rating: 5,
	},
];

export function TestimonialsSection() {
	const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

	return (
		<section className="py-24 lg:py-32 bg-background-light dark:bg-background-dark">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<motion.div
					ref={ref}
					className="text-center max-w-2xl mx-auto mb-16"
					initial={{ opacity: 0, y: 20 }}
					animate={inView ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.5 }}
				>
					<p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
						Testimonials
					</p>
					<h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-5">
						Loved by businesses everywhere
					</h2>
					<p className="text-lg text-gray-600 dark:text-gray-400">
						Hear from real customers who trust Printdecore for their printing
						needs.
					</p>
				</motion.div>

				{/* Testimonials Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{testimonials.map((testimonial, index) => (
						<motion.div
							key={testimonial.name}
							className="rounded-2xl bg-white dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
							initial={{ opacity: 0, y: 20 }}
							animate={inView ? { opacity: 1, y: 0 } : {}}
							transition={{ duration: 0.5, delay: index * 0.08 }}
						>
							{/* Stars */}
							<div className="flex gap-0.5 mb-5">
								{[...Array(testimonial.rating)].map((_, i) => (
									<span
										key={i}
										className="material-symbols-outlined text-lg text-primary"
										style={{
											fontVariationSettings: "'FILL' 1",
										}}
									>
										star
									</span>
								))}
							</div>

							{/* Quote */}
							<p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8 text-sm">
								"{testimonial.quote}"
							</p>

							{/* Author */}
							<div className="flex items-center gap-3">
								<div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
									<span className="text-sm font-bold text-primary">
										{testimonial.name
											.split(" ")
											.map((n) => n[0])
											.join("")}
									</span>
								</div>
								<div>
									<p className="text-sm font-bold text-[#181611] dark:text-white">
										{testimonial.name}
									</p>
									<p className="text-xs text-gray-500 dark:text-gray-400">
										{testimonial.role}, {testimonial.company}
									</p>
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
