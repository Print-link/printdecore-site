import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, Search, Mail } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { type CountryConfig } from '../config/countries';

interface NotFoundPageProps {
  country: CountryConfig;
}

export function NotFoundPage({ country }: NotFoundPageProps) {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate(`/${country.locale}`);
  };

  const handleSearch = () => {
    navigate(`/${country.locale}`);
  };

  const handleContact = () => {
    navigate(`/${country.locale}/about`);
  };

  return (
    <>
      <SEOHead 
        country={country} 
        page="about"
        canonical={`https://printdecore.com/404`}
      />
      
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* 404 Number with Animation */}
          <motion.div
            className="text-9xl font-black text-primary mb-8"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.2,
              type: "spring",
              stiffness: 200
            }}
          >
            404
          </motion.div>

          {/* Error Message */}
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-[#181611] dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Oops! Page Not Found
          </motion.h1>

          <motion.p
            className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            The page you're looking for seems to have vanished. Let's get you back to finding quality printing services in {country.name}.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.button
              onClick={handleGoHome}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-[#181611] font-semibold rounded-lg shadow-lg shadow-primary/20 transition-all hover:-translate-y-1 hover:shadow-xl active:translate-y-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Home className="w-5 h-5" />
              Go Home
            </motion.button>

            <motion.button
              onClick={handleSearch}
              className="flex items-center gap-2 px-6 py-3 border-2 border-gray-200 dark:border-gray-700 text-[#181611] dark:text-white font-semibold rounded-lg transition-all hover:bg-gray-50 dark:hover:bg-gray-800"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Search className="w-5 h-5" />
              Search Services
            </motion.button>

            <motion.button
              onClick={handleContact}
              className="flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-semibold rounded-lg transition-all hover:bg-primary/10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="w-5 h-5" />
              Contact Support
            </motion.button>
          </motion.div>

          {/* Additional Help Section */}
          <motion.div
            className="mt-16 p-6 bg-surface-light dark:bg-surface-dark rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <h2 className="text-xl font-semibold text-[#181611] dark:text-white mb-4">
              Looking for something specific?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Popular Services:</p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>• Document Printing</li>
                  <li>• Large Format Printing</li>
                  <li>• Custom Stickers</li>
                  <li>• Business Cards</li>
                </ul>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Popular Cities:</p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  {country.cities.slice(0, 4).map((city) => (
                    <li key={city.code}>• {city.name}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Go Back Link */}
          <motion.div
            className="mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Go back to previous page
            </button>
          </motion.div>
        </motion.div>

        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
    </>
  );
}