/**
 * Hero Section Component
 *
 * Main hero section with SEO-optimized content, CTA buttons, and trust indicators.
 * Enhanced with large visuals and smooth animations similar to Bolt's website.
 */

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Map, TrendingUp, CheckCircle } from "lucide-react";
import largeFormat2 from "../../assets/images/largeFormat/large_2.jpg";
import largeFormat3 from "../../assets/images/largeFormat/large_3.jpg";
import documentPrinting1 from "../../assets/images/documentPrinting/paper_1.jpg";
// import documentPrinting2 from "../../assets/images/documentPrinting/paper_2.jpg";
import sticker1 from "../../assets/images/stickerPrinting/sticker_1.jpeg";
import heroImage from "../../assets/images/hero/printill.jpg";
import { type CountryConfig } from "../../config/countries";
import hero1 from "../../assets/hero1.jpg";
import hero2 from "../../assets/hero2.jpg";
import hero3 from "../../assets/hero3.jpg";
import hero4 from "../../assets/hero4.jpg";
// import { useNavigate } from "react-router-dom";
import { WaitlistForm } from "./WaitlistForm";

const heroImages = [
  hero1,
  heroImage,
  hero2,
  hero3,
  hero4,
  documentPrinting1,
  largeFormat3,
  //   documentPrinting2,
  sticker1,
];

interface HeroSectionProps {
  country: CountryConfig;
}

export function HeroSection({ country }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  //   const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);
  const [contentRef, contentInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [imageRef, imageInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  // Rotate images every 4 seconds
  const nextImage = useCallback(() => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextImage, 4000);
    return () => clearInterval(interval);
  }, [nextImage]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-primary/5 dark:from-[#181611] dark:via-[#1f1a12] dark:to-[#2a2418]"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content - SEO Optimized */}
          <motion.div
            ref={contentRef}
            className="flex flex-col gap-6 max-w-2xl"
            variants={containerVariants}
            initial="hidden"
            animate={contentInView ? "visible" : "hidden"}
          >
            {/* Main H1 Heading - Primary SEO Target - Country-Specific */}
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#181611] dark:text-white leading-[1.1]"
              variants={itemVariants}
            >
              Print{" "}
              <span className="text-primary relative inline-block">
                Smarter
                <svg
                  className="absolute w-full h-3 -bottom-1 left-0 text-primary/30 -z-10"
                  preserveAspectRatio="none"
                  viewBox="0 0 100 10"
                >
                  <path
                    d="M0 5 Q 50 10 100 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                  ></path>
                </svg>
              </span>
              . <br />
              Faster.{" "}
              {country.content.hero.headline.includes("Ghana")
                ? "Anywhere in Ghana."
                : country.content.hero.headline.includes("Nigeria")
                  ? "Anywhere in Nigeria."
                  : country.content.hero.headline.includes("South Africa")
                    ? "Anywhere in South Africa."
                    : country.content.hero.headline.includes("Kenya")
                      ? "Anywhere in Kenya."
                      : "Anywhere."}
            </motion.h1>

            {/* H2 Subheading - Secondary SEO Content - Country-Specific */}
            <motion.h2
              className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg"
              variants={itemVariants}
            >
              {country.content.hero.subheadline}
            </motion.h2>

            {/* Waitlist Signup */}
            <motion.div className="pt-2" variants={itemVariants}>
              <p className="text-sm font-semibold text-primary mb-3 flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Launching Soon — Join the Waitlist
              </p>
              <WaitlistForm
                userType="customer"
                country={country.code}
                variant="hero"
              />
            </motion.div>

            {/* Trust Indicators - Social Proof for SEO */}
            {/* <motion.div 
							className="mt-8 flex items-center gap-6 pt-6 border-t border-gray-100 dark:border-gray-800"
							variants={itemVariants}
						>
							<div className="flex -space-x-3">
								<img
									alt="Smiling woman portrait - satisfied Printdecore customer"
									className="h-10 w-10 rounded-full border-2 border-white dark:border-[#231d0f] object-cover"
									src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYDjd7Jq9-ABGhWf-Oip0qT4W1sN-chWEf7NWRTOfuaphMzzszgHUQME2wPPxRlRiIEC2KGyPxMNFmAowaCGDjb_uIu4yGNkThCwQfrC0R7YJl3bP6QjM-B27wZS5CZvNCoL9W88b3mYYQs_SIIK-f_Z3LDu516qwUN_d5qaTTemrMHFQQJd8bMcy3ihv8PpEEzHsPHIOySu_drI3yW5XEf9bmh2Y3R24-5mt1RGCc61JI4JYt7rZvzMW6EWGX1HxAsD-L6Fd3Zg"
								/>
								<img
									alt="Man portrait - happy Printdecore customer"
									className="h-10 w-10 rounded-full border-2 border-white dark:border-[#231d0f] object-cover"
									src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuHbeCN1XMnPMq_qA1mu9_2dkue5khiyrywyXdRY6EnlT3Pu9ktw1UeMPpBg-YGep65zHBbt_rQxRmqBpHQLA8FPh5jKv3EhAAOkXhjgc9FYo-G_1W4RRN16hRyliJV5d8TgUIax4FbtLK8vOL_b145sQAp-uJpGzpcX_Tse2zZx1kO3Yr04QgsXnun9UBqBHe3HV5EN_QK3Z4r8EU772P9P2PSL5QTobmSd4Df1mSRBOxW4uJUIM9xPAKnqhyf2olx3RAE3sYKg"
								/>
								<img
									alt="Woman portrait - satisfied Printdecore user"
									className="h-10 w-10 rounded-full border-2 border-white dark:border-[#231d0f] object-cover"
									src="https://lh3.googleusercontent.com/aida-public/AB6AXuCt-o5bjn0fY3MYm3KTTe3CN8eBHdYoTFER06ieEat4e9w-3bnT_pkE48eo1l5syN5UUuS-WxyvwkrxEMX6hA8tznx32pTmHhTG8-gMIH2QSijIGzvsJod_sQvg5J7zXVt71lu0KWVdcPqk2xUtox54hw_UrUIcrhUJaW1y_bvqIRNotCYmbOq6w1NSx1_sAcydKN0tDh9e1EvrMn7kp1KoNd2jIe89uQYk3ETAemMh8cnNNhREswiIDkHjQrHvvXD7WU_oOdms7A"
								/>
								<div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white dark:border-[#231d0f] bg-gray-100 text-xs font-bold text-gray-600">
									500+
								</div>
							</div>
							<div className="flex flex-col">
								<div className="flex text-primary" aria-label="5 star rating">
									{[...Array(5)].map((_, i) => (
										<Star
											key={i}
											className="w-[18px] h-[18px] fill-current"
										/>
									))}
								</div>
								<span className="text-sm font-medium text-gray-600 dark:text-gray-400">
									Trusted by leading businesses
								</span>
							</div>
						</motion.div> */}
          </motion.div>

          {/* Right Visual - Enhanced with large images and animations */}
          <motion.div
            ref={imageRef}
            className="relative w-full h-full min-h-[500px] lg:min-h-[600px] flex items-center justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={imageInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Abstract Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-tr from-primary/20 via-primary/10 to-transparent rounded-full blur-3xl animate-pulse -z-10"></div>

            {/* Main Image Composition - Larger Scale */}
            <div className="relative w-full max-w-2xl">
              {/* Floating Card - Animated */}
              <motion.div
                className="absolute -top-12 -left-8 z-20 w-56 rounded-xl bg-white dark:bg-[#2a2418] p-5 shadow-2xl border border-gray-100 dark:border-gray-700 hidden sm:block backdrop-blur-sm"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">
                      Order Status
                    </p>
                    <p className="text-sm font-bold text-[#181611] dark:text-white">
                      Delivered
                    </p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-full rounded-full"></div>
                </div>
              </motion.div>

              {/* Main Image - Rotating Visual */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-[#2a2418] relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-square bg-gray-100">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage}
                    src={heroImages[currentImage]}
                    alt="Professional printing services"
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent pointer-events-none"></div>

                {/* Progress dots */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                  {heroImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImage(i)}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        i === currentImage
                          ? "w-6 bg-white"
                          : "w-1.5 bg-white/40 hover:bg-white/60"
                      }`}
                      aria-label={`Show image ${i + 1}`}
                    />
                  ))}
                </div>

                {/* Stats Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 dark:bg-[#181611]/95 backdrop-blur rounded-xl border border-white/20 shadow-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">
                        Local Vendors
                      </p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-[#181611] dark:text-white">
                          Near You
                        </span>
                        <span className="text-xs text-green-600 font-bold flex items-center">
                          <TrendingUp className="w-[14px] h-[14px]" />
                          Live
                        </span>
                      </div>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-[#181611]">
                      <Map className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Gallery Preview - Floating Cards with Hover Effects */}
              <motion.div
                className="absolute -bottom-8 -right-8 z-10 flex gap-3 p-4 bg-white/95 dark:bg-[#2a2418]/95 backdrop-blur-md rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                {[
                  { src: documentPrinting1, alt: "Document printing services" },
                  { src: sticker1, alt: "Custom sticker printing" },
                  { src: largeFormat2, alt: "Large format printing" },
                ].map((image, index) => (
                  <motion.div
                    key={index}
                    className="h-16 w-16 rounded-xl overflow-hidden border-2 border-white dark:border-gray-700 shadow-md cursor-pointer"
                    whileHover={{
                      scale: 1.1,
                      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* <OptimizedImage
											src={image.src}
											alt={image.alt}
											className="w-full h-full object-cover"
											objectFit="cover"
											fadeIn={false}
										/> */}
                    <img
                      src={image.src}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Trusted By Section - SEO Trust Signals */}
        {/* <motion.div 
					className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-200 dark:border-gray-800"
					initial={{ opacity: 0, y: 20 }}
					animate={contentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
					transition={{ duration: 0.6, delay: 0.4 }}
				>
					<p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">
						Trusted by fast-growing companies
					</p>
					<div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale transition-all hover:grayscale-0 hover:opacity-100">
						{[
							{ name: "LuxePrint", icon },
							{ name: "FastPress", icon: Bolt },
							{ name: "Stacked", icon: Layers },
							{ name: "EcoPaper", icon: Trees },
							{ name: "Colorify", icon: Palette }
						].map((company) => (
							<motion.div
								key={company.name}
								className="flex items-center gap-2 text-xl font-bold text-gray-800 dark:text-gray-200"
								whileHover={{ scale: 1.05 }}
								transition={{ duration: 0.2 }}
							>
								<company.icon className="w-6 h-6" />
								{company.name}
							</motion.div>
						))}
					</div>
				</motion.div> */}
      </div>
    </section>
  );
}
