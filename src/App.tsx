import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { Vendors } from "./pages/Vendors";
import { HowItWorks } from "./pages/HowItWorks";
import { About } from "./pages/About";
import { CommissionPayouts } from "./pages/CommissionPayouts";
import { GrowthPlans } from "./pages/GrowthPlans";
import { Contact } from "./pages/Contact";
import { Blog } from "./pages/Blog";
import { Team } from "./pages/Team";
import { Privacy } from "./pages/Privacy";
import { Terms } from "./pages/Terms";
import { Refunds } from "./pages/Refunds";
import { SEOContentBlock } from "./components/SEOContentBlock";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SEOHead } from "./components/SEOHead";
import { NotFoundPage } from "./pages/NotFoundPage";
// import { OnboardRedirectGate } from './components/OnboardRedirectGate'
import { OnboardRedirectGateV2 } from "./components/OnboardRedirectGateV2";
import { UserGateway } from "./components/UserGateway";
import { useCountry } from "./hooks/useCountry";
import { getDefaultCountry } from "./config/countries";
import { useParams } from "react-router-dom";
import { SmoothScroll } from "./components/motion/SmoothScroll";

type Page =
  | "home"
  | "vendors"
  | "how-it-works"
  | "about"
  | "team"
  | "commission-payouts"
  | "growth-plans"
  | "contact"
  | "blog"
  | "privacy"
  | "terms"
  | "refunds";

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams<{ locale?: string; city?: string }>();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { country, changeCountry, isDetecting } = useCountry();

  // Derive current page from route instead of state
  const getCurrentPage = (): Page => {
    const path = location.pathname;
    if (path.includes("/blog")) return "blog";
    if (path.includes("/privacy")) return "privacy";
    if (path.includes("/terms")) return "terms";
    if (path.includes("/refunds")) return "refunds";
    if (path.includes("/contact")) return "contact";
    if (path.includes("/commission-payouts")) return "commission-payouts";
    if (path.includes("/growth-plans")) return "growth-plans";
    if (path.includes("/vendors")) return "vendors";
    if (path.includes("/how-it-works")) return "how-it-works";
    if (path.includes("/team")) return "team";
    if (path.includes("/about")) return "about";
    if (path.includes("/404")) return "about"; // Treat 404 as about for SEO purposes
    return "home";
  };
  //console.log(location.pathname);

  const currentPage = getCurrentPage();

  const handlePageChange = (page: Page) => {
    const locale = country.locale;
    const routes: Record<Page, string> = {
      home: `/${locale}`,
      vendors: `/${locale}/vendors`,
      "how-it-works": `/${locale}/how-it-works`,
      about: `/${locale}/about`,
      team: `/${locale}/team`,
      "commission-payouts": `/${locale}/commission-payouts`,
      "growth-plans": `/${locale}/growth-plans`,
      contact: `/${locale}/contact`,
      blog: `/${locale}/blog`,
      privacy: `/${locale}/privacy`,
      terms: `/${locale}/terms`,
      refunds: `/${locale}/refunds`,
    };
    navigate(routes[page]);
    setIsMenuOpen(false);
  };

  const handleCountryChange = (newCountry: typeof country) => {
    changeCountry(newCountry);
    // Update current route with new locale
    const currentPath =
      location.pathname.replace(/^\/[a-z]{2}-[a-z]{2}\//, "") || "/";
    navigate(`/${newCountry.locale}${currentPath}`);
  };

  // Show loading state while detecting country
  if (isDetecting) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Get city object if city parameter exists
  const cityObject = params.city
    ? country.cities.find((c) => c.code === params.city)
    : undefined;

  const renderPage = () => {
    switch (currentPage) {
      case "vendors":
        return <Vendors country={country} />;
      case "how-it-works":
        return (
          <HowItWorks setCurrentPage={handlePageChange} country={country} />
        );
      case "about":
        return (
          <About setCurrentPage={handlePageChange} country={country} />
        );
      case "team":
        return <Team country={country} />;
      case "commission-payouts":
        return <CommissionPayouts country={country} />;
      case "growth-plans":
        return <GrowthPlans country={country} />;
      case "contact":
        return <Contact country={country} />;
      case "blog":
        return <Blog country={country} />;
      case "privacy":
        return <Privacy />;
      case "terms":
        return <Terms country={country} />;
      case "refunds":
        return <Refunds />;
      default:
        return <SEOContentBlock country={country} />;
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white dark:bg-background-dark font-display text-ink dark:text-white overflow-x-clip">
      <SmoothScroll />
      <UserGateway>
        {currentPage === "home" && <OnboardRedirectGateV2 country={country} />}
        {/* Dynamic SEO Meta Tags */}
        <SEOHead
          country={country}
          city={cityObject}
          page={currentPage as any}
        />

        {/* Header Navigation - always visible */}
        <Header
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          setCurrentPage={handlePageChange}
          country={country}
          onCountryChange={handleCountryChange}
        />

        {/* Main Content */}
        <main className="relative flex-1">{renderPage()}</main>

        {/* Footer - always visible */}
        <Footer country={country} />
      </UserGateway>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root redirect to default country */}
        <Route
          path="/"
          element={<Navigate to={`/${getDefaultCountry().locale}`} replace />}
        />

        {/* Short addresses for the policies, used in the app stores */}
        {["privacy", "terms", "refunds"].map((page) => (
          <Route
            key={page}
            path={`/${page}`}
            element={<Navigate to={`/${getDefaultCountry().locale}/${page}`} replace />}
          />
        ))}

        {/* Country-based routes */}
        <Route path="/:locale" element={<AppContent />} />
        <Route path="/:locale/vendors" element={<AppContent />} />
        <Route path="/:locale/how-it-works" element={<AppContent />} />
        <Route path="/:locale/about" element={<AppContent />} />
        <Route path="/:locale/team" element={<AppContent />} />
        <Route path="/:locale/commission-payouts" element={<AppContent />} />
        <Route path="/:locale/growth-plans" element={<AppContent />} />
        <Route path="/:locale/contact" element={<AppContent />} />
        <Route path="/:locale/blog" element={<AppContent />} />
        <Route path="/:locale/privacy" element={<AppContent />} />
        <Route path="/:locale/terms" element={<AppContent />} />
        <Route path="/:locale/refunds" element={<AppContent />} />

        {/* City-specific routes (like Bolt's /en-gh/cities/accra/) */}
        <Route path="/:locale/cities/:city" element={<AppContent />} />

        {/* 404 route */}
        <Route
          path="/404"
          element={<NotFoundPage country={getDefaultCountry()} />}
        />

        {/* Catch-all redirect to 404 */}
        <Route
          path="*"
          element={<NotFoundPage country={getDefaultCountry()} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
