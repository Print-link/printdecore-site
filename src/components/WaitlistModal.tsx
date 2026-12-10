import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, Loader2, Users, X } from "lucide-react";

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
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center">
          <motion.div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="waitlist-title"
            className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-[28px] bg-white text-ink sm:mx-4 sm:max-w-lg sm:rounded-[28px]"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex justify-center pb-1 pt-3 sm:hidden">
              <div className="h-1 w-10 rounded-full bg-stock-deep" />
            </div>

            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-stock text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6 pt-4 sm:p-10">
              {submitted ? (
                <div role="status" className="py-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <CheckCircle className="h-6 w-6" />
                  </span>
                  <h3 className="type-title mt-6 text-[1.75rem]">You're on the waitlist</h3>
                  <p className="mt-2 flex items-center gap-2 text-ink-muted">
                    {position && <Users className="h-4 w-4 flex-shrink-0" />}
                    {position
                      ? `You're number ${position}. We'll email ${email} when we open near you.`
                      : `We'll email ${email} when we open near you.`}
                  </p>
                  <button onClick={onClose} className="btn btn-ink mt-8 w-full sm:w-auto">
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <h3 id="waitlist-title" className="type-headline pr-12 text-[2.25rem]">
                    Get early access
                  </h3>
                  <p className="mt-3 text-ink-muted">
                    Join the waitlist and we'll tell you the day you can place
                    your first order.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3">
                    <label htmlFor="wlm-name" className="sr-only">Full name</label>
                    <input
                      id="wlm-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      autoComplete="name"
                      required
                      className="field"
                    />
                    <label htmlFor="wlm-email" className="sr-only">Email address</label>
                    <input
                      id="wlm-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      autoComplete="email"
                      required
                      className="field"
                    />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-ink mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60"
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

                    <p className="text-center text-sm text-ink-muted">
                      Free to join. We only email you about launch.
                    </p>

                    {error && (
                      <p
                        role="alert"
                        className={`text-center text-sm font-medium ${
                          error.includes("already on the waitlist") ? "text-amber-700" : "text-red-600"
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
