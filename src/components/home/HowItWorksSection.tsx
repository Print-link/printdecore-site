import { type CountryConfig } from "../../config/countries";

interface HowItWorksSectionProps {
	country: CountryConfig;
}

export function HowItWorksSection({ country }: HowItWorksSectionProps) {
	const steps = [
		{
			icon: "upload_file",
			title: "Upload Your Design",
			description:
				"Simply upload your print-ready files in any format. Our platform supports PDF, PNG, JPG, and more.",
		},
		{
			icon: "store",
			title: "Choose a Vendor",
			description:
				"Browse through verified local printing vendors, compare prices, and select the one that fits your needs.",
		},
		{
			icon: "local_shipping",
			title: "Get Delivered",
			description:
				"Sit back and relax. Your professional prints will be delivered to your doorstep within 24 hours.",
		},
	];

	return (
		<section
			id="how-it-works"
			className="py-20 lg:py-32 bg-white dark:bg-[#181611]"
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-16">
					<h2 className="text-4xl sm:text-5xl font-extrabold text-[#181611] dark:text-white mb-4">
						How It Works
					</h2>
					<p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
						Get professional prints in three simple steps. Available in{" "}
						{country.content.trustIndicators?.coverage || "major cities"} across{" "}
						{country.name}. No queues, no hassle, just quality results.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
					{steps.map((step, index) => (
						<div
							key={step.title}
							className="flex flex-col items-center text-center"
						>
							<div className="mb-6 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
								<span className="material-symbols-outlined text-3xl text-primary">
									{step.icon}
								</span>
							</div>
							<div className="mb-4 flex items-center justify-center">
								<span className="text-2xl font-bold text-primary mr-2">
									{index + 1}
								</span>
								<h3 className="text-xl font-bold text-[#181611] dark:text-white">
									{step.title}
								</h3>
							</div>
							<p className="text-gray-600 dark:text-gray-300">
								{step.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
