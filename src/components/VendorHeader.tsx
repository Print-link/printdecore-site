import { useMemo } from "react";
import logoArt from "../assets/LogoArt.png";
import { RegisterDropdown } from "./RegisterDropdown";
import { type CountryConfig } from "../config/countries";
import { useScroll } from "../hooks/useScroll";

interface VendorHeaderProps {
	isMenuOpen: boolean;
	setIsMenuOpen: (open: boolean) => void;
	country?: CountryConfig;
}

export function VendorHeader({
	isMenuOpen,
	setIsMenuOpen,
	country,
}: VendorHeaderProps) {
	const { isScrolled, scrollY, scrollDirection } = useScroll(30);

	// Compute visibility directly from scroll state
	const isVisible = useMemo(() => {
		return scrollY <= 100 || scrollDirection === "up";
	}, [scrollY, scrollDirection]);

	const headerClasses = `
		sticky z-50 w-full border-b transition-all duration-300 ease-in-out
		${
			isScrolled
				? "bg-white/95 dark:bg-background-dark/95 backdrop-blur-lg shadow-md border-[#e6e3db] dark:border-gray-800"
				: "bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-[#e6e3db] dark:border-gray-800"
		}
		${isVisible ? "translate-y-0" : "-translate-y-full"}
	`;

	const containerClasses = `
		px-6 md:px-10 lg:px-40 flex items-center justify-between relative transition-all duration-300 ease-in-out
		${isScrolled ? "h-14" : "h-16"}
	`;

	const logoClasses = `
		absolute left-2 md:left-10 lg:left-40 top-1/2 -translate-y-1/2 z-10 transition-all duration-300 ease-in-out
		${isScrolled ? "h-20" : "h-28"}
	`;

	return (
		<nav className={headerClasses}>
			<div className={containerClasses}>
				{/* Logo */}
				<div className={logoClasses} style={{ maxWidth: "calc(100% - 60px)" }}>
					<img
						src={logoArt}
						alt="Printdecore Logo"
						className="w-auto max-w-full transition-all duration-300"
						style={{ height: isScrolled ? "80px" : "112px" }}
					/>
				</div>

				{/* Desktop Navigation */}
				<div
					className={`hidden md:flex gap-6 items-center ml-auto transition-opacity duration-300 ${
						isScrolled ? "opacity-90" : "opacity-100"
					}`}
				>
					<a
						href="/"
						className="text-sm font-bold text-[#181611] dark:text-gray-200 hover:text-primary transition-colors"
					>
						Marketplace
					</a>
					<a
						href="/vendors"
						className="text-sm font-bold text-primary dark:text-primary"
					>
						Vendors
					</a>
					<a
						href="#login"
						className="text-sm font-bold text-[#181611] dark:text-gray-200 hover:text-primary transition-colors"
					>
						Log In
					</a>
					<RegisterDropdown countryLocale={country?.locale as string} />
					{/* <button
						onClick={() => setShowRegister(!showRegister)}
						className="bg-primary hover:bg-primary-dark text-[#181611] text-sm font-bold py-2 px-4 rounded-lg transition-colors"
					>
						Get Started
					</button> */}
				</div>

				{/* Mobile Menu Button */}
				<button
					className="md:hidden p-2 absolute right-2 z-20"
					onClick={() => setIsMenuOpen(!isMenuOpen)}
					aria-label="Toggle menu"
				>
					<span className="material-symbols-outlined cursor-pointer">
						{isMenuOpen ? "close" : "menu"}
					</span>
				</button>
			</div>

			{/* Mobile Menu */}
			{isMenuOpen && (
				<div className="md:hidden border-t border-[#e6e3db] dark:border-gray-800 bg-white dark:bg-background-dark p-4">
					<div className="flex flex-col gap-4">
						<a
							href="/"
							className="text-sm font-bold text-[#181611] dark:text-gray-200 hover:text-primary transition-colors"
						>
							Marketplace
						</a>
						<a
							href="/vendors"
							className="text-sm font-bold text-primary dark:text-primary"
						>
							Vendors
						</a>
						<a
							href="#login"
							className="text-sm font-bold text-[#181611] dark:text-gray-200 hover:text-primary transition-colors"
						>
							Log In
						</a>
						<button className="bg-primary hover:bg-primary-dark text-[#181611] text-sm font-bold py-2 px-4 rounded-lg transition-colors w-fit">
							Get Started
						</button>
					</div>
				</div>
			)}
		</nav>
	);
}
