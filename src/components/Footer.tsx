import logoArt from '../assets/LogoArt.png'
import { type CountryConfig } from "../config/countries";

interface FooterProps {
	country?: CountryConfig;
}

export function Footer({ country }: FooterProps) {
	return (
		<footer className="bg-[#181611] dark:bg-[#0f0d08] text-white py-12">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 relative">
					<div className="relative">
						<div className="absolute -top-2 -left-2">
							<img
								src={logoArt}
								alt="Printdecore Logo"
								className="h-20 sm:h-24 lg:h-28 w-auto"
							/>
						</div>
						<div className="pt-24 sm:pt-28 lg:pt-32">
							<p className="text-gray-400 text-sm">
								The digital marketplace for professional printing services.
							</p>
						</div>
					</div>
					<div>
						<h4 className="font-bold mb-4">Company</h4>
						<ul className="space-y-2 text-sm text-gray-400">
							<li>
								<a
									href="#about"
									className="hover:text-primary transition-colors"
								>
									About Us
								</a>
							</li>
							<li>
								<a
									href="#contact"
									className="hover:text-primary transition-colors"
								>
									Contact
								</a>
							</li>
							<li>
								<a
									href="#careers"
									className="hover:text-primary transition-colors"
								>
									Careers
								</a>
							</li>
						</ul>
					</div>
					<div>
						<h4 className="font-bold mb-4">Resources</h4>
						<ul className="space-y-2 text-sm text-gray-400">
							<li>
								<a
									href="#help"
									className="hover:text-primary transition-colors"
								>
									Help Center
								</a>
							</li>
							<li>
								<a
									href="#blog"
									className="hover:text-primary transition-colors"
								>
									Blog
								</a>
							</li>
						</ul>
					</div>
					<div>
						<h4 className="font-bold mb-4">Legal</h4>
						<ul className="space-y-2 text-sm text-gray-400">
							<li>
								<a
									href="#privacy"
									className="hover:text-primary transition-colors"
								>
									Privacy Policy
								</a>
							</li>
							<li>
								<a
									href="#terms"
									className="hover:text-primary transition-colors"
								>
									Terms of Service
								</a>
							</li>
						</ul>
					</div>
				</div>
				<div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
					<p>
						&copy; {new Date().getFullYear()} Printdecore. All rights reserved.
					</p>
					{country && (
						<p className="mt-2">
							Serving {country.name} |{" "}
							{country.content.trustIndicators?.coverage || "Nationwide"}
						</p>
					)}
				</div>
			</div>
		</footer>
	);
}

