import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";

interface WaitlistFormProps {
  userType?: "customer" | "vendor";
  country?: string;
  /** hero: on white · cta: on process yellow · standalone: on white, centred */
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
  const onYellow = variant === "cta";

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
        throw new Error(data.message || "We couldn't add you to the waitlist.");
      }

      setSubmitted(true);
      setPosition(data.data?.position || null);
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "We couldn't reach the server. Check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        role="status"
        className={`flex items-start gap-4 rounded-2xl p-5 ${
          onYellow ? "bg-ink text-white" : "bg-stock text-ink"
        }`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
          <Check className="h-5 w-5" />
        </span>
        <span>
          <span className="block text-lg font-semibold">You're on the waitlist</span>
          <span className={`mt-0.5 block text-[0.95rem] ${onYellow ? "text-white/70" : "text-ink-muted"}`}>
            {position
              ? `You're number ${position}. We'll email ${email} when we open near you.`
              : `We'll email ${email} when we open near you.`}
          </span>
        </span>
      </motion.div>
    );
  }

  const fieldClass = onYellow
    ? "field !bg-white/80 focus:!bg-white"
    : "field";

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3" noValidate={false}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={`wl-name-${variant}`}>
          Your name
        </label>
        <input
          id={`wl-name-${variant}`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          autoComplete="name"
          className={`${fieldClass} sm:max-w-[13rem]`}
        />
        <label className="sr-only" htmlFor={`wl-email-${variant}`}>
          Email address
        </label>
        <input
          id={`wl-email-${variant}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          autoComplete="email"
          required
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-ink w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Joining the waitlist
            </>
          ) : (
            <>
              Join the waitlist
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
        <span className={`text-sm ${onYellow ? "text-ink/70" : "text-ink-muted"}`}>
          Free to join. We only email you about launch.
        </span>
      </div>

      {error && (
        <p
          role="alert"
          className={`text-sm font-medium ${
            error.includes("already on the waitlist")
              ? onYellow
                ? "text-ink"
                : "text-amber-700"
              : onYellow
                ? "text-red-800"
                : "text-red-600"
          }`}
        >
          {error}
        </p>
      )}
    </form>
  );
}
