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
import { SEOMeta } from "./components/SEOMeta";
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
			location.pathname.replace(/^\/([a-z]{2}-[a-z]{2})/, "") || "/";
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

	// Show Vendors page if selected
	if (currentPage === "vendors") {
		return <Vendors country={country} />;
	}

	// Show How It Works page if selected
	if (currentPage === "how-it-works") {
		return <HowItWorks setCurrentPage={handlePageChange} country={country} />;
	}

	// Show About page if selected
	if (currentPage === "about") {
		return <About setCurrentPage={handlePageChange} country={country} />;
	}

	return (
		<div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-[#181611] dark:text-white overflow-x-hidden">
			{/* Dynamic SEO Meta Tags */}
			<SEOMeta country={country} city={params.city} />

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

				{/* Catch-all redirect */}
				<Route
					path="*"
					element={<Navigate to={`/${getDefaultCountry().locale}`} replace />}
				/>
			</Routes>
		</BrowserRouter>
	);
}

export default App
