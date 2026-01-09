import { useState } from 'react'
import { HowItWorksHeader } from '../components/HowItWorksHeader'
import { HowItWorksHero } from '../components/how-it-works/HowItWorksHero'
import { HowItWorksSteps } from '../components/how-it-works/HowItWorksSteps'
import { HowItWorksFooter } from '../components/HowItWorksFooter'
import { type CountryConfig } from "../config/countries";

type Page = "home" | "vendors" | "how-it-works" | "about";

interface HowItWorksProps {
	setCurrentPage: (page: Page) => void;
	country: CountryConfig;
}

export function HowItWorks({ setCurrentPage, country: _country }: HowItWorksProps) {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 transition-colors duration-200 overflow-x-hidden">
			{/* Header Navigation */}
			<HowItWorksHeader
				isMenuOpen={isMenuOpen}
				setIsMenuOpen={setIsMenuOpen}
				setCurrentPage={setCurrentPage}
			/>

			{/* Main Content Area */}
			<main className="flex-grow flex flex-col items-center justify-center">
				{/* Hero Section */}
				<HowItWorksHero />

				{/* Steps Section */}
				<HowItWorksSteps />
			</main>

			{/* Footer */}
			<HowItWorksFooter />
		</div>
	);
}

