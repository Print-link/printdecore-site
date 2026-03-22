/**
 * Trusted By Section - Bolt-Inspired
 *
 * Social proof bar with inline stats and partner brands.
 * Combines Bolt's "4.5M+ partners" pattern with logo bar.
 */

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const partners = [
  { name: "TechCorp", icon: "domain" },
  { name: "MediaHouse", icon: "newspaper" },
  { name: "BrandStudio", icon: "palette" },
  { name: "EventsPro", icon: "celebration" },
  { name: "EduFirst", icon: "school" },
  { name: "HealthPlus", icon: "local_hospital" },
];

// const proofStats = [
//   { value: "Growing", label: "Vendor Network" },
//   { value: "Fast", label: "Order Delivery" },
//   { value: "Secure", label: "Payments" },
// ];

export function TrustedBySection() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="py-14 bg-background-light dark:bg-background-dark border-y border-gray-100 dark:border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {/* Inline Stats Row */}
          {/* <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 mb-10">
						{proofStats.map((stat, index) => (
							<motion.div
								key={stat.label}
								className="flex items-center gap-2"
								initial={{ opacity: 0, scale: 0.9 }}
								animate={inView ? { opacity: 1, scale: 1 } : {}}
								transition={{ duration: 0.4, delay: index * 0.1 }}
							>
								<span className="text-2xl sm:text-3xl font-extrabold text-[#181611] dark:text-white">
									{stat.value}
								</span>
								<span className="text-sm font-medium text-gray-500 dark:text-gray-400">
									{stat.label}
								</span>
								{index < proofStats.length - 1 && (
									<span className="hidden sm:block ml-8 h-6 w-px bg-gray-200 dark:bg-gray-700" />
								)}
							</motion.div>
						))}
					</div> */}

          <p className="text-center text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-8">
            Trusted by businesses across Africa
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                className="flex items-center gap-2.5 text-gray-400 dark:text-gray-500 opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-default"
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 0.6, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ opacity: 1, scale: 1.05 }}
              >
                <span className="material-symbols-outlined text-2xl">
                  {partner.icon}
                </span>
                <span className="text-lg font-bold tracking-tight">
                  {partner.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
