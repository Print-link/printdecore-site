// import { useState } from 'react'
import logoArt from '../assets/LogoArt.png'

type Page = 'home' | 'vendors' | 'how-it-works'

interface HeaderProps {
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
  setCurrentPage: (page: Page) => void
}

export function Header({ isMenuOpen, setIsMenuOpen, setCurrentPage }: HeaderProps) {
  return (
		<header className="sticky top-0 z-50 w-full border-b border-[#e5e7eb] dark:border-[#3a3528] bg-white/90 dark:bg-[#181611]/90 backdrop-blur-md">
			<div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto h-16 flex items-center justify-between relative">
				{/* Logo */}
				<button
					onClick={() => setCurrentPage("home")}
					className="absolute left-2 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-10"
					style={{ maxWidth: "calc(100% - 60px)" }}
				>
					<img
						src={logoArt}
						alt="Printdecore Logo"
						className="h-28 w-auto max-w-full"
					/>
				</button>

				{/* Desktop Navigation */}
				<nav
					className="hidden md:flex items-center gap-8 ml-auto"
					aria-label="Main navigation"
				>
					<button
						onClick={() => setCurrentPage("how-it-works")}
						className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
					>
						How it Works
					</button>
					<button
						onClick={() => setCurrentPage("vendors")}
						className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
					>
						For Vendors
					</button>
					<a
						href="#pricing"
						className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
					>
						Pricing
					</a>
				</nav>

				{/* Auth & CTA - Hidden on mobile */}
				<div className="hidden md:flex items-center gap-4">
					<a
						href="#sign-in"
						className="text-sm font-medium text-gray-900 dark:text-white hover:text-primary transition-colors"
					>
						Sign In
					</a>
					<button className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-[#181611] transition-transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">
						Get Started
					</button>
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
								setCurrentPage("vendors");
								setIsMenuOpen(false);
							}}
							className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors text-left"
						>
							For Vendors
						</button>
						<a
							href="#pricing"
							className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
						>
							Pricing
						</a>
						<a
							href="#sign-in"
							className="text-sm font-medium text-gray-900 dark:text-white hover:text-primary transition-colors"
						>
							Sign In
						</a>
						<button className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-[#181611] transition-transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md w-fit">
							Get Started
						</button>
					</div>
				</nav>
			)}
		</header>
	);
}

