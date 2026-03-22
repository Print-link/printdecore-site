import { ServicesSection } from "../components/home/ServicesSection";
// import { type CountryConfig } from "../config/countries";

type Page = "home" | "vendors" | "how-it-works" | "about";

interface AboutProps {
  setCurrentPage: (page: Page) => void;
  // country: CountryConfig;
}

export function About({
  setCurrentPage: _setCurrentPage,
  // country,
}: AboutProps) {
  return (
    <>
      {/* About Hero Section */}
      <section className="py-20 lg:py-32 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#181611] dark:text-white mb-6">
              About Printdecore
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We connect customers with trusted, quality printing partners in
              their area. Our platform makes it easy to find nearby printing
              services and get professional prints delivered quickly and
              efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* The all-in-one print platform */}
      <ServicesSection />

      {/* Services Gallery */}
      {/* <PrintingServicesGallery /> */}
    </>
  );
}
