/**
 * Contact Page
 *
 * Direct channels first, then the message form with hours and coverage
 * beside it.
 */

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { PageHero } from "../components/brand/PageHero";
import { type CountryConfig } from "../config/countries";

interface ContactProps {
  country: CountryConfig;
}

export function Contact({ country }: ContactProps) {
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
          : "We couldn't send your message. Check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactCards = [
    {
      title: "Call us",
      detail: "+233 (0) 24 545 2066",
      subDetail: "Mon – Fri, 8:30am – 5:30pm GMT",
      href: "tel:+233245452066",
    },
    {
      title: "Email us",
      detail: "printdecoreofficial@gmail.com",
      subDetail: "We'll respond within 24 hours",
      href: "mailto:printdecoreofficial@gmail.com",
    },
    {
      title: "Find us",
      detail: "Accra, Ghana",
      subDetail: country.cities.map((c) => c.name).join(", "),
      href: "#map",
    },
    {
      title: "WhatsApp",
      detail: "Chat with us",
      subDetail: "Quick replies during business hours",
      href: "https://wa.me/233245452066",
    },
  ];

  const labelClass = "mb-2 block text-[0.95rem] font-medium text-ink";
  const socials = [
    { name: "Facebook", icon: "FB", href: "#" },
    { name: "Instagram", icon: "IG", href: "https://www.instagram.com/p/DUO0bmJjQPk/" },
    { name: "LinkedIn", icon: "in", href: "#" },
    { name: "WhatsApp", icon: "WA", href: "https://wa.me/233245452066" },
  ];

  return (
    <>
      <PageHero
        title="Talk to the Printdecore team"
        lede="Questions about an order, joining as a print shop or printing for your company? Call, message or write to us."
      />

      {/* Direct channels */}
      <section className="bg-white py-14 lg:py-20">
        <div className="shell grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card) => {
            const external = card.href.startsWith("http");
            return (
              <a
                key={card.title}
                href={card.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group border-t-2 border-ink py-6"
              >
                <p className="text-ink-muted">{card.title}</p>
                <p className="type-title mt-2 break-words text-[1.2rem] sm:text-[1.3rem] underline decoration-transparent decoration-[3px] underline-offset-4 transition-colors group-hover:decoration-primary">
                  {card.detail}
                </p>
                <p className="mt-2 text-[0.95rem] text-ink-muted">{card.subDetail}</p>
              </a>
            );
          })}
        </div>
      </section>

      {/* Form + details */}
      <section id="map" className="bg-stock py-20 lg:py-28">
        <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)]">
              Send us a message
            </h2>
            <p className="type-lede mt-5">
              We reply to every message within 24 hours on working days.
            </p>

            {submitted ? (
              <div role="status" className="mt-10 rounded-[22px] bg-white p-8 sm:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check className="h-6 w-6" />
                </span>
                <h3 className="type-title mt-6 text-2xl">Message sent</h3>
                <p className="mt-2 text-ink-muted">
                  Thanks for writing. We'll reply to {formData.email} within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
                    setAgreed(false);
                  }}
                  className="btn btn-ghost mt-8"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-10 space-y-5 rounded-[22px] bg-white p-6 sm:p-10">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className={labelClass}>Full name</label>
                    <input id="c-name" type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required className="field" />
                  </div>
                  <div>
                    <label htmlFor="c-email" className={labelClass}>Email address</label>
                    <input id="c-email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required className="field" />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-phone" className={labelClass}>
                      Phone number <span className="font-normal text-ink-muted">(optional)</span>
                    </label>
                    <input id="c-phone" type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="+233 XX XXX XXXX" className="field" />
                  </div>
                  <div>
                    <label htmlFor="c-subject" className={labelClass}>What's it about?</label>
                    <select id="c-subject" name="subject" value={formData.subject} onChange={handleChange} required className="field appearance-none">
                      <option value="">Choose a topic</option>
                      <option value="general">General question</option>
                      <option value="order">Help with an order</option>
                      <option value="vendor">Joining as a print shop</option>
                      <option value="business">Printing for a company</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Something else</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="c-message" className={labelClass}>Message</label>
                  <textarea id="c-message" name="message" value={formData.message} onChange={handleChange} required rows={6} className="field resize-y" />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    required
                    className="mt-1 h-4 w-4 flex-shrink-0 accent-ink"
                  />
                  <label htmlFor="consent" className="text-[0.95rem] leading-relaxed text-ink-muted">
                    I agree that Printdecore can store my details to reply to
                    this message, as described in the{" "}
                    <a href={`/${country.locale}/privacy`} className="font-medium text-ink underline underline-offset-2">
                      privacy policy
                    </a>
                    .
                  </label>
                </div>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 p-4 text-[0.95rem] text-red-700">
                    {error}
                  </p>
                )}

                <button type="submit" disabled={isSubmitting} className="btn btn-ink disabled:cursor-not-allowed disabled:opacity-60">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending message
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-12 lg:col-span-5 lg:pt-4">
            <div>
              <h3 className="type-title text-2xl">Opening hours</h3>
              <dl className="mt-5">
                {[
                  { day: "Monday to Friday", time: "8:30am to 5:30pm" },
                  { day: "Saturday", time: "9:00am to 2:00pm" },
                  { day: "Sunday", time: "Closed" },
                ].map((item) => (
                  <div key={item.day} className="flex justify-between gap-4 border-t border-stock-deep py-3.5">
                    <dt className="text-ink-muted">{item.day}</dt>
                    <dd className="font-semibold">{item.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-ink-muted">Times are GMT (Ghana time).</p>
            </div>

            <div>
              <h3 className="type-title text-2xl">Where we work</h3>
              <ul className="mt-5">
                {country.cities.map((city) => (
                  <li key={city.code} className="border-t border-stock-deep py-3.5">
                    <a href={`/${country.locale}/cities/${city.code}`} className="font-semibold hover:underline">
                      {city.name}
                    </a>
                    {city.landmarks && (
                      <p className="mt-0.5 text-[0.95rem] text-ink-muted">
                        {city.landmarks.slice(0, 4).join(", ")}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="type-title text-2xl">Follow us</h3>
              <div className="mt-5 flex gap-2">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
