/**
 * Contact Page
 *
 * Inspired by SpeedPrints Ghana's contact page layout.
 * Contact info cards + form + location details.
 */

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";
import { type CountryConfig } from "../config/countries";

interface ContactProps {
  country: CountryConfig;
}

export function Contact({ country }: ContactProps) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [formRef, formInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send message");
      }

      setSubmitted(true);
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

  const contactCards = [
    {
      icon: "call",
      title: "Call Us",
      detail: "+233 (0) 24 545 2066",
      subDetail: "Mon – Fri, 8:30am – 5:30pm GMT",
      href: "tel:+233245452066",
    },
    {
      icon: "mail",
      title: "Email Us",
      detail: "printdecoreofficial@gmail.com",
      subDetail: "We'll respond within 24 hours",
      href: "mailto:printdecoreofficial@gmail.com",
    },
    {
      icon: "location_on",
      title: "Visit Us",
      detail: "Accra, Ghana",
      subDetail: country.cities.map((c) => c.name).join(", "),
      href: "#map",
    },
    {
      icon: "chat",
      title: "WhatsApp",
      detail: "Chat with us",
      subDetail: "Quick replies during business hours",
      href: "https://wa.me/233245452066",
    },
  ];

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-[#181611] py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "radial-gradient(circle, #fbbd23 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
              Contact Us
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-5">
              Get in touch
            </h1>
            <p className="text-lg text-gray-400">
              Have a question, feedback, or partnership inquiry? We'd love to
              hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white dark:bg-[#181611]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            {contactCards.map((card, index) => (
              <motion.a
                key={card.title}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  card.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group rounded-2xl border border-gray-100 dark:border-gray-800 bg-background-light dark:bg-[#1f1a12] p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/30"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-[#181611] transition-all">
                  <span className="material-symbols-outlined text-2xl text-primary group-hover:text-[#181611]">
                    {card.icon}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#181611] dark:text-white mb-1">
                  {card.title}
                </h3>
                <p className="text-sm font-medium text-[#181611] dark:text-white mb-0.5">
                  {card.detail}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {card.subDetail}
                </p>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Form + Info Split */}
      <section className="py-20 lg:py-28 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left - Form */}
            <motion.div
              ref={formRef}
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -20 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181611] dark:text-white mb-2">
                Send us a message
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Fill out the form below and we'll get back to you as soon as
                possible.
              </p>

              {submitted ? (
                <div className="rounded-2xl bg-white dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-10 text-center">
                  <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                    <span
                      className="material-symbols-outlined text-4xl text-accent"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#181611] dark:text-white mb-2">
                    Message sent!
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-6">
                    Thank you for reaching out. We'll get back to you within 24
                    hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        subject: "",
                        message: "",
                      });
                      setAgreed(false);
                    }}
                    className="text-primary font-bold text-sm hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl bg-white dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-8 space-y-5"
                >
                  {/* Name + Email row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-[#181611] text-[#181611] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-[#181611] text-[#181611] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>

                  {/* Phone + Subject row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+233 XX XXX XXXX"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-[#181611] text-[#181611] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-[#181611] text-[#181611] dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                      >
                        <option value="">Select a topic</option>
                        <option value="general">General Inquiry</option>
                        <option value="order">Order Support</option>
                        <option value="vendor">Vendor Partnership</option>
                        <option value="business">Business / Corporate</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-[#181611] text-[#181611] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm resize-none"
                    />
                  </div>

                  {/* Consent */}
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id="consent"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      required
                      className="mt-1 w-4 h-4 text-primary border-gray-300 dark:border-gray-600 rounded focus:ring-primary"
                    />
                    <label
                      htmlFor="consent"
                      className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed"
                    >
                      I agree that my data is collected and stored in accordance
                      with Printdecore's{" "}
                      <a
                        href={`/${country.locale}/privacy`}
                        className="text-primary hover:underline"
                      >
                        Privacy Policy
                      </a>
                      .
                    </label>
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                      <p className="text-sm text-red-600 dark:text-red-400">
                        {error}
                      </p>
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-bold text-[#181611] shadow-lg shadow-primary/10 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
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
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right - Info Sidebar */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 20 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              {/* Business Hours */}
              <div className="rounded-2xl bg-white dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-7 mb-6">
                <h3 className="text-lg font-bold text-[#181611] dark:text-white mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    schedule
                  </span>
                  Business Hours
                </h3>
                <div className="space-y-3">
                  {[
                    { day: "Monday – Friday", time: "8:30am – 5:30pm" },
                    { day: "Saturday", time: "9:00am – 2:00pm" },
                    { day: "Sunday", time: "Closed" },
                  ].map((item) => (
                    <div
                      key={item.day}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-gray-600 dark:text-gray-400">
                        {item.day}
                      </span>
                      <span className="font-medium text-[#181611] dark:text-white">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
                  All times in GMT (Ghana Standard Time)
                </p>
              </div>

              {/* Locations */}
              <div className="rounded-2xl bg-white dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-7 mb-6">
                <h3 className="text-lg font-bold text-[#181611] dark:text-white mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    location_on
                  </span>
                  We Serve
                </h3>
                <div className="space-y-3">
                  {country.cities.map((city) => (
                    <div key={city.code} className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-sm text-primary mt-0.5">
                        arrow_forward
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#181611] dark:text-white">
                          {city.name}
                        </p>
                        {city.landmarks && (
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {city.landmarks.slice(0, 4).join(", ")}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="rounded-2xl bg-white dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-7">
                <h3 className="text-lg font-bold text-[#181611] dark:text-white mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    share
                  </span>
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  {[
                    { name: "Facebook", icon: "FB", href: "#" },
                    {
                      name: "Instagram",
                      icon: "IG",
                      href: "https://www.instagram.com/p/DUO0bmJjQPk/",
                    },
                    { name: "LinkedIn", icon: "in", href: "#" },
                    {
                      name: "WhatsApp",
                      icon: "WA",
                      href: "https://wa.me/233245452066",
                    },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 w-10 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-primary hover:text-[#181611] flex items-center justify-center text-xs font-bold text-gray-500 dark:text-gray-400 transition-all"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
