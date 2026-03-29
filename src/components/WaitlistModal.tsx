import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, Users, X } from "lucide-react";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  country?: string;
}

export function WaitlistModal({
  isOpen,
  onClose,
  country = "GH",
}: WaitlistModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [position, setPosition] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setName("");
      setEmail("");
      setError(null);
      setSubmitted(false);
      setPosition(null);
    }
  }, [isOpen]);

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
          userType: "customer",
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
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal — slides up as bottom sheet on mobile, centered on desktop */}
          <motion.div
            className="relative w-full sm:max-w-md sm:mx-4 bg-white dark:bg-[#181611] rounded-t-2xl sm:rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden max-h-[90dvh] overflow-y-auto"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {/* Drag handle — mobile only */}
            <div className="flex justify-center pt-3 pb-1 sm:hidden">
              <div className="w-10 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-5 pt-2 sm:p-8">
              {submitted ? (
                <motion.div
                  className="flex flex-col items-center gap-4 py-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle className="w-12 h-12 text-green-500" />
                  <h3 className="text-xl font-bold text-[#181611] dark:text-white text-center">
                    You're on the list!
                  </h3>
                  {position && (
                    <div className="flex items-center gap-2 text-center">
                      <Users className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        #{position} in line — We'll email you when we launch
                      </span>
                    </div>
                  )}
                  <button
                    onClick={onClose}
                    className="mt-4 w-full sm:w-auto px-6 py-3 sm:py-2.5 rounded-xl bg-primary text-sm font-bold text-[#181611] transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
                  >
                    Got it
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Header */}
                  <div className="mb-5 sm:mb-6">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl text-primary">
                        notification_add
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#181611] dark:text-white mb-2">
                      Join the Waitlist
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Be the first to know when we launch. Sign up for early
                      access.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      required
                      className="w-full px-4 py-3.5 sm:py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1e1a14] text-base sm:text-sm text-[#181611] dark:text-white placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      required
                      className="w-full px-4 py-3.5 sm:py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1e1a14] text-base sm:text-sm text-[#181611] dark:text-white placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-[#181611] shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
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

                    <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                      Free. No spam. Unsubscribe anytime.
                    </p>

                    {error && (
                      <p
                        className={`text-sm text-center ${
                          error.includes("already on the waitlist")
                            ? "text-amber-500"
                            : "text-red-500"
                        }`}
                      >
                        {error}
                      </p>
                    )}
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
