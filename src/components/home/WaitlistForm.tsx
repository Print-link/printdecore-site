import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Users } from "lucide-react";

interface WaitlistFormProps {
	userType?: "customer" | "vendor";
	country?: string;
	variant?: "hero" | "cta" | "standalone";
}

export function WaitlistForm({
	userType = "customer",
	country = "GH",
	variant = "standalone",
}: WaitlistFormProps) {
	const [email, setEmail] = useState("");
	const [name, setName] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitted, setSubmitted] = useState(false);
	const [position, setPosition] = useState<number | null>(null);
	const [error, setError] = useState<string | null>(null);

	const API_URL = import.meta.env.VITE_API_BASE_URL;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setError(null);

		try {
			const res = await fetch(`${API_URL}/waitlist`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email,
					name: name || undefined,
					userType,
					country,
				}),
			});

			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.message || "Failed to join waitlist");
			}

			setSubmitted(true);
			setPosition(data.data?.position || null);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Something went wrong. Please try again.",
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	const isCta = variant === "cta";
	const isHero = variant === "hero";

	if (submitted) {
		return (
			<motion.div
				className={`flex flex-col items-center gap-3 ${isHero ? "items-start" : "items-center"}`}
				initial={{ opacity: 0, scale: 0.95 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.3 }}
			>
				<div
					className={`flex items-center gap-2 ${
						isCta ? "text-white" : "text-[#181611] dark:text-white"
					}`}
				>
					<CheckCircle className="w-6 h-6 text-green-500" />
					<span className="text-lg font-bold">You're on the list!</span>
				</div>
				{position && (
					<div className="flex items-center gap-2">
						<Users className="w-4 h-4 text-primary" />
						<span
							className={`text-sm ${
								isCta
									? "text-gray-300"
									: "text-gray-600 dark:text-gray-400"
							}`}
						>
							#{position} in line — We'll email you when we launch
						</span>
					</div>
				)}
			</motion.div>
		);
	}

	return (
		<form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full max-w-lg">
			<div className={`flex flex-col sm:flex-row gap-3`}>
				<input
					type="text"
					value={name}
					onChange={(e) => setName(e.target.value)}
					placeholder="Your name"
					className={`flex-1 min-w-0 px-4 py-3.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
						isCta
							? "border-white/20 bg-white/10 text-white placeholder-gray-400 backdrop-blur-sm"
							: "border-gray-200 dark:border-gray-700 bg-white dark:bg-[#181611] text-[#181611] dark:text-white placeholder-gray-400"
					}`}
				/>
				<input
					type="email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					placeholder="Your email address"
					required
					className={`flex-1 min-w-0 px-4 py-3.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
						isCta
							? "border-white/20 bg-white/10 text-white placeholder-gray-400 backdrop-blur-sm"
							: "border-gray-200 dark:border-gray-700 bg-white dark:bg-[#181611] text-[#181611] dark:text-white placeholder-gray-400"
					}`}
				/>
			</div>

			<div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
				<button
					type="submit"
					disabled={isSubmitting}
					className="flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-bold text-[#181611] shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 whitespace-nowrap"
				>
					{isSubmitting ? (
						<>
							<svg
								className="animate-spin h-4 w-4"
								viewBox="0 0 24 24"
								fill="none"
							>
								<circle
									className="opacity-25"
									cx="12"
									cy="12"
									r="10"
									stroke="currentColor"
									strokeWidth="4"
								/>
								<path
									className="opacity-75"
									fill="currentColor"
									d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
								/>
							</svg>
							Joining...
						</>
					) : (
						<>
							Join the Waitlist
							<ArrowRight className="w-4 h-4" />
						</>
					)}
				</button>

				<span
					className={`text-xs ${
						isCta ? "text-gray-400" : "text-gray-500 dark:text-gray-400"
					}`}
				>
					Free. No spam. Unsubscribe anytime.
				</span>
			</div>

			{error && (
				<p
					className={`text-sm ${
						error.includes("already on the waitlist")
							? "text-amber-500"
							: "text-red-500"
					}`}
				>
					{error}
				</p>
			)}
		</form>
	);
}
