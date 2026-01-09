import { useMemo } from "react";
import logoArt from "../assets/LogoArt.png";
import { CountrySelector } from "./CountrySelector";
import { RegisterDropdown } from "./RegisterDropdown";
import { type CountryConfig } from "../config/countries";
import { useScroll } from "../hooks/useScroll";

type Page = "home" | "vendors" | "how-it-works" | "about";

interface HeaderProps {
	isMenuOpen: boolean;
	setIsMenuOpen: (open: boolean) => void;
	setCurrentPage: (page: Page) => void;
	country?: CountryConfig;
	onCountryChange?: (country: CountryConfig) => void;
}

export function Header({
	isMenuOpen,
	setIsMenuOpen,
	setCurrentPage,
	country,
	onCountryChange,
}: HeaderProps) {
	const { isScrolled, scrollY, scrollDirection } = useScroll(30);

	// Compute visibility directly from scroll state
	const isVisible = useMemo(() => {
		return scrollY <= 100 || scrollDirection === "up";
	}, [scrollY, scrollDirection]);

	const headerClasses = `
		sticky z-50 w-full border-b transition-all duration-300 ease-in-out
		${
			isScrolled
				? "bg-white/95 dark:bg-[#181611]/95 backdrop-blur-lg shadow-md border-[#e5e7eb] dark:border-[#3a3528]"
				: "bg-white/90 dark:bg-[#181611]/90 backdrop-blur-md border-[#e5e7eb] dark:border-[#3a3528]"
		}
		${isVisible ? "translate-y-0" : "-translate-y-full"}
	`;

	const containerClasses = `
		px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between relative transition-all duration-300 ease-in-out
		${isScrolled ? "h-14" : "h-16"}
	`;

	const logoClasses = `
		absolute left-2 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-10 transition-all duration-300 ease-in-out
		${isScrolled ? "h-20" : "h-28"}
	`;

	return (
		<header className={headerClasses}>
			<div className={containerClasses}>
				{/* Logo */}
				<button
					onClick={() => setCurrentPage("home")}
					className={logoClasses}
					style={{ maxWidth: "calc(100% - 60px)" }}
				>
					<img
						src={logoArt}
						alt="Printdecore Logo"
						className="w-auto max-w-full transition-all duration-300"
						style={{ height: isScrolled ? "80px" : "112px" }}
					/>
				</button>

				{/* Desktop Navigation */}
				<nav
					className={`hidden md:flex items-center gap-8 ml-auto transition-opacity duration-300 ${
						isScrolled ? "opacity-90" : "opacity-100"
					}`}
					aria-label="Main navigation"
				>
					<button
						onClick={() => setCurrentPage("how-it-works")}
						className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
					>
						How it Works
					</button>
					<button
						onClick={() => setCurrentPage("about")}
						className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
					>
						About Us
					</button>
				</nav>

				{/* Country Selector & Auth - Hidden on mobile */}
				<div
					className={`hidden md:flex items-center gap-4 transition-opacity duration-300 ${
						isScrolled ? "opacity-90" : "opacity-100"
					}`}
				>
					{country && onCountryChange && (
						<CountrySelector
							currentCountry={country}
							onCountryChange={onCountryChange}
						/>
					)}

					{country && <RegisterDropdown countryLocale={country.locale} />}
					{/* <button className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-[#181611] transition-transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">
						Get Started
					</button> */}
				</div>

				{/* Mobile Menu Button */}
				<button
					className="md:hidden p-2 absolute right-2 sm:right-4 z-20"
					onClick={() => setIsMenuOpen(!isMenuOpen)}
					aria-label="Toggle menu"
				>
					<span className="material-symbols-outlined">
						{isMenuOpen ? "close" : "menu"}
					</span>
				</button>
			</div>

			{/* Mobile Menu */}
			{isMenuOpen && (
				<nav
					className="md:hidden border-t border-[#e5e7eb] dark:border-[#3a3528] bg-white dark:bg-[#181611] p-4"
					aria-label="Mobile navigation"
				>
					<div className="flex flex-col gap-4">
						{country && onCountryChange && (
							<div className="pb-2 border-b border-gray-200 dark:border-gray-700">
								<CountrySelector
									currentCountry={country}
									onCountryChange={onCountryChange}
								/>
							</div>
						)}
						<button
							onClick={() => {
								setCurrentPage("how-it-works");
								setIsMenuOpen(false);
							}}
							className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors text-left"
						>
							How it Works
						</button>
						<button
							onClick={() => {
								setCurrentPage("about");
								setIsMenuOpen(false);
							}}
							className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors text-left"
						>
							About Us
						</button>

						{country && (
							<div className="pb-2 border-b border-gray-200 dark:border-gray-700">
								<RegisterDropdown countryLocale={country.locale} />
							</div>
						)}
						{/* <button className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-[#181611] transition-transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md w-fit">
							Get Started
						</button> */}
					</div>
				</nav>
			)}
		</header>
	);
}
