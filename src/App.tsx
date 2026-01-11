import { useState } from 'react'
import {
	BrowserRouter,
	Routes,
	Route,
	Navigate,
	useNavigate,
	useLocation,
} from "react-router-dom";
import { Vendors } from './pages/Vendors'
import { HowItWorks } from './pages/HowItWorks'
import { About } from "./pages/About";
import { SEOContentBlock } from './components/SEOContentBlock'
import { Header } from './components/Header'
import { HowItWorksSection } from './components/home/HowItWorksSection'
import { CTASection } from './components/home/CTASection'
import { Footer } from './components/Footer'
import { SEOHead } from "./components/SEOHead";
import { NotFoundPage } from "./pages/NotFoundPage";
// import { OnboardRedirectGate } from './components/OnboardRedirectGate'
import { OnboardRedirectGateV2 } from "./components/OnboardRedirectGateV2";
import { UserGateway } from "./components/UserGateway";
import { useCountry } from "./hooks/useCountry";
import { getDefaultCountry } from "./config/countries";
import { useParams } from "react-router-dom";

 type Page = "home" | "vendors" | "how-it-works" | "about";

 function AppContent() {
		const navigate = useNavigate();
		const location = useLocation();
		const params = useParams<{ locale?: string; city?: string }>();
		const [isMenuOpen, setIsMenuOpen] = useState(false);
		const { country, changeCountry, isDetecting } = useCountry();

		// Derive current page from route instead of state
		const getCurrentPage = (): Page => {
			const path = location.pathname;
			if (path.includes("/vendors")) return "vendors";
			if (path.includes("/how-it-works")) return "how-it-works";
			if (path.includes("/about")) return "about";
			if (path.includes("/404")) return "about"; // Treat 404 as about for SEO purposes
			return "home";
		};

		const currentPage = getCurrentPage();

		const handlePageChange = (page: Page) => {
			const locale = country.locale;
			const routes: Record<Page, string> = {
				home: `/${locale}`,
				vendors: `/${locale}/vendors`,
				"how-it-works": `/${locale}/how-it-works`,
				about: `/${locale}/about`,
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

		// Show Vendors page if selected
		if (currentPage === "vendors") {
			return (
				<>
					<SEOHead country={country} city={cityObject} page="vendors" />
					<Vendors country={country} />
				</>
			);
		}

		// Show How It Works page if selected
		if (currentPage === "how-it-works") {
			return (
				<>
					<SEOHead country={country} city={cityObject} page="how-it-works" />
					<HowItWorks setCurrentPage={handlePageChange} country={country} />
				</>
			);
		}

		// Show About page if selected
		if (currentPage === "about") {
			return (
				<>
					<SEOHead country={country} city={cityObject} page="about" />
					<About setCurrentPage={handlePageChange} country={country} />
				</>
			);
		}

		return (
			<div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-[#181611] dark:text-white overflow-x-hidden">
				<UserGateway>
					{currentPage === "home" && (
						<OnboardRedirectGateV2 country={country} />
					)}
					{/* Dynamic SEO Meta Tags */}
					<SEOHead country={country} city={cityObject} page="home" />

					{/* Header Navigation */}
					<Header
						isMenuOpen={isMenuOpen}
						setIsMenuOpen={setIsMenuOpen}
						setCurrentPage={handlePageChange}
						country={country}
						onCountryChange={handleCountryChange}
					/>

					{/* Main Content */}
					<main className="relative flex-1">
						{/* SEO Content Block - Hero + Features */}
						<SEOContentBlock country={country} />

						{/* How It Works Section */}
						<HowItWorksSection country={country} />

						{/* CTA Section */}
						<CTASection country={country} />
					</main>

					{/* Footer */}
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

					{/* Country-based routes */}
					<Route path="/:locale" element={<AppContent />} />
					<Route path="/:locale/vendors" element={<AppContent />} />
					<Route path="/:locale/how-it-works" element={<AppContent />} />
					<Route path="/:locale/about" element={<AppContent />} />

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
