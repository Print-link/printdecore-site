import { HowItWorksHero } from '../components/how-it-works/HowItWorksHero'
import { HowItWorksSteps } from '../components/how-it-works/HowItWorksSteps'
import { type CountryConfig } from "../config/countries";

type Page = "home" | "vendors" | "how-it-works" | "about";

interface HowItWorksProps {
	setCurrentPage: (page: Page) => void;
	country: CountryConfig;
}

export function HowItWorks({ setCurrentPage: _setCurrentPage, country: _country }: HowItWorksProps) {
	return (
		<div className="flex flex-col items-center justify-center">
			{/* Hero Section */}
			<HowItWorksHero />

			{/* Steps Section */}
			<HowItWorksSteps />
		</div>
	);
}

