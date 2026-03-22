import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { type CountryConfig } from "../../config/countries";
import marketPlaceImage from "../../assets/marketIllustration.png";
import stickerPrinting from "../../assets/images/stickerPrinting/sticker_3.jpg";
import closeUpDelivery from "../../assets/closeUpDelivery.jpg";

interface HowItWorksSectionProps {
  country: CountryConfig;
}

const steps = [
  {
    number: "01",
    icon: "store",
    title: "Choose a Vendor",
    description:
      "Browse verified local print vendors, compare prices and reviews, and pick the best fit.",
    image: marketPlaceImage,
    imageAlt: "Browse and compare local print vendors",
  },
  {
    number: "02",
    icon: "upload_file",
    title: "Upload Your Design",
    description:
      "Upload your print-ready files in any format — PDF, PNG, JPG, and more. It takes seconds.",
    image: stickerPrinting,
    imageAlt: "Upload design files for professional printing",
  },
  {
    number: "03",
    icon: "local_shipping",
    title: "Get It Delivered",
    description:
      "Sit back and relax. Your professional prints are delivered to your doorstep — fast.",
    image: closeUpDelivery,
    imageAlt: "Fast delivery of professional prints",
  },
];

export function HowItWorksSection({ country }: HowItWorksSectionProps) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="how-it-works"
      className="py-24 lg:py-32 bg-white dark:bg-[#181611]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center max-w-2xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181611] dark:text-white mb-5">
            Three steps to perfect prints
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Available in{" "}
            {country.content.trustIndicators?.coverage || "major cities"} across{" "}
            {country.name}. No queues, no hassle.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-20 lg:space-y-0">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-10 lg:gap-16 items-center ${index > 0 ? "lg:mt-24" : ""}`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  {/* Step number overlay */}
                  <div className="absolute top-5 left-5 h-12 w-12 rounded-xl bg-primary flex items-center justify-center">
                    <span className="text-lg font-extrabold text-[#181611]">
                      {step.number}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    {step.icon}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#181611] dark:text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-md">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
