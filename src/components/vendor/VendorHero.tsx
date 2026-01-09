import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import logoArt from "../../assets/LogoArt.png";
// import teamsAdmin from "../../assets/team-admins.jpg";
import smallBusinessOwner from "../../assets/small-business-owner.jpg";

interface VendorHeroProps {
	country?: CountryConfig;
}

export function VendorHero({ country }: VendorHeroProps) {
	const [email, setEmail] = useState("");
	const [phoneCode, setPhoneCode] = useState(
		country?.code === "NG"
			? "+234"
			: country?.code === "KE"
			? "+254"
			: country?.code === "ZA"
			? "+27"
			: "+233"
	);
	const [phoneNumber, setPhoneNumber] = useState("");
	const [city, setCity] = useState(country?.cities[0]?.name || "");
	const [agreedToTerms, setAgreedToTerms] = useState(false);
	const navigate = useNavigate();

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// Handle form submission
		console.log({ email, phoneCode, phoneNumber, city, agreedToTerms });
		// Navigate to vendors page or show success message
		if (country) {
			navigate(`/${country.locale}/vendors?registered=true`);
		}
	};

	return (
		<section className="relative w-full min-h-[90vh] flex flex-col lg:flex-row">
			{/* Left Panel - Background Image with Text Overlay */}
			<div className="relative w-full lg:w-1/2 min-h-[50vh] lg:min-h-[90vh] bg-gray-900 overflow-hidden">
				{/* Background Image */}
				<div className="absolute inset-0 w-full h-full">
					<img
						src={smallBusinessOwner}
						alt="Printing workspace"
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Dark Overlay */}
				<div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70 z-0"></div>

				{/* Text Overlay */}
				<div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 lg:py-20">
					<div className="max-w-2xl">
						{/* Logo */}
						<div className="mb-8">
							<img
								src={logoArt}
								alt="Printdecore Logo"
								className="w-auto max-w-full transition-all duration-300"
								style={{ height: "112px" }}
							/>
						</div>

						{/* Main Headline */}
						<div className="relative z-10 flex flex-col items-center gap-8">
							<h2 className="text-white text-3xl md:text-5xl font-black leading-tight max-w-3xl">
								Ready to grow your printing business?
							</h2>
							<p className="text-gray-300 text-lg md:text-xl font-normal max-w-2xl">
								Join the leading marketplace for print vendors in Africa. Setup
								takes less than 5 minutes.
							</p>
						</div>

						{/* Trust Indicators */}
						<div className="flex flex-col sm:flex-row gap-6 text-white/80 text-sm">
							<div className="flex items-center gap-2">
								<span className="material-symbols-outlined text-primary">
									check_circle
								</span>
								<span>500+ Active Agents</span>
							</div>
							<div className="flex items-center gap-2">
								<span className="material-symbols-outlined text-primary">
									check_circle
								</span>
								<span>Weekly Payouts</span>
							</div>
							<div className="flex items-center gap-2">
								<span className="material-symbols-outlined text-primary">
									check_circle
								</span>
								<span>Flexible Schedule</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Right Panel - Registration Form */}
			<div className="w-full lg:w-1/2 flex items-center justify-center bg-white dark:bg-[#181611] px-6 sm:px-8 lg:px-12 py-12 lg:py-20">
				<div className="w-full max-w-md">
					{/* Form Card */}
					<div className="bg-white dark:bg-[#2a2418] rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
						{/* Form Title */}
						<h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
							Become a Print Agent
						</h2>

						<form onSubmit={handleSubmit} className="space-y-6">
							{/* Email Field */}
							<div>
								<label
									htmlFor="email"
									className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
								>
									Email
								</label>
								<input
									type="email"
									id="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									placeholder="Enter email address"
									required
									className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#181611] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
								/>
							</div>

							{/* Phone Number Field */}
							<div>
								<label
									htmlFor="phone"
									className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
								>
									Phone number
								</label>
								<div className="flex gap-2">
									{/* Country Code Selector */}
									<div className="relative flex-shrink-0">
										<select
											value={phoneCode}
											onChange={(e) => setPhoneCode(e.target.value)}
											className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#181611] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none cursor-pointer pr-8"
										>
											<option value="+233">🇬🇭 +233</option>
											<option value="+234">🇳🇬 +234</option>
											<option value="+254">🇰🇪 +254</option>
											<option value="+27">🇿🇦 +27</option>
										</select>
										<span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none material-symbols-outlined text-gray-400 text-sm">
											expand_more
										</span>
									</div>
									<input
										type="tel"
										id="phone"
										value={phoneNumber}
										onChange={(e) => setPhoneNumber(e.target.value)}
										placeholder="Mobile number"
										required
										className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#181611] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
									/>
								</div>
							</div>

							{/* City Field */}
							<div>
								<label
									htmlFor="city"
									className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
								>
									City
								</label>
								<div className="relative">
									<input
										type="text"
										id="city"
										value={city}
										onChange={(e) => setCity(e.target.value)}
										placeholder="Select your city"
										required
										list="cities"
										className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#181611] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all pr-10"
									/>
									{city && (
										<button
											type="button"
											onClick={() => setCity("")}
											className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
										>
											<span className="material-symbols-outlined text-sm">
												close
											</span>
										</button>
									)}
									<span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none material-symbols-outlined text-gray-400 text-sm">
										expand_more
									</span>
									<datalist id="cities">
										{country?.cities.map((cityOption) => (
											<option key={cityOption.code} value={cityOption.name} />
										))}
									</datalist>
								</div>
							</div>

							{/* Terms Checkbox */}
							<div className="flex items-start gap-3">
								<input
									type="checkbox"
									id="terms"
									checked={agreedToTerms}
									onChange={(e) => setAgreedToTerms(e.target.checked)}
									required
									className="mt-1 w-4 h-4 text-primary border-gray-300 dark:border-gray-600 rounded focus:ring-primary focus:ring-2"
								/>
								<label
									htmlFor="terms"
									className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed"
								>
									By registering, you agree to our{" "}
									<a href="#terms" className="text-primary hover:underline">
										Terms of Service
									</a>{" "}
									and{" "}
									<a href="#privacy" className="text-primary hover:underline">
										Privacy policy
									</a>
									, commit to comply with obligations under local legislation
									and provide only legal services and content on the Printdecore
									Platform.
								</label>
							</div>

							{/* Communication Preferences */}
							<p className="text-xs text-gray-500 dark:text-gray-500 leading-relaxed">
								Once you've become a print agent, we will occasionally send you
								offers and promotions related to our services. You can always
								unsubscribe by changing your communication preferences.
							</p>

							{/* Submit Button */}
							<button
								type="submit"
								className="w-full py-4 px-6 rounded-lg bg-primary hover:bg-primary-dark text-[#181611] font-bold text-base transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 transform hover:-translate-y-0.5 active:translate-y-0"
							>
								Apply to become a Print Agent
							</button>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
}
