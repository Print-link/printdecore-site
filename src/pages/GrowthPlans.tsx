/**
 * Growth Plans Page
 *
 * Showcases Printdecore's subscription tiers with features,
 * pricing, and commission comparison for vendors.
 */

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../config/countries";

interface GrowthPlansProps {
  country: CountryConfig;
}

type BillingCycle = "monthly" | "yearly";

const plans = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Get started for free",
    priceMonthly: 0,
    priceYearly: 0,
    commission: "8%",
    commissionNote: "per order",
    badge: null,
    accent: "border-gray-200 dark:border-gray-700",
    ctaStyle:
      "bg-gray-100 dark:bg-gray-800 text-[#181611] dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700",
    ctaLabel: "Get Started Free",
    limits: {
      branches: "1",
      clerks: "2 per branch",
      orders: "100 / month",
      services: "10 active",
      whatsapp: "No",
    },
    features: [
      "Order management dashboard",
      "Basic analytics",
      "Paystack payment processing",
      "Customer notifications",
      "File upload support",
    ],
    notIncluded: [
      "WhatsApp integration",
      "Custom roles & permissions",
      "CRM features",
      "Paystack subaccount (direct settlement)",
      "Analytics export",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Scale your business",
    priceMonthly: 150,
    priceYearly: 1440,
    commission: "5%",
    commissionNote: "per order",
    badge: "Most Popular",
    accent: "border-primary ring-2 ring-primary/20",
    ctaStyle:
      "bg-primary text-[#181611] shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30",
    ctaLabel: "Start Growing",
    limits: {
      branches: "3",
      clerks: "5 per branch",
      orders: "Unlimited",
      services: "50 active",
      whatsapp: "1 number",
    },
    features: [
      "Everything in Starter",
      "WhatsApp catalog & messaging",
      "WhatsApp broadcast (100/month)",
      "Customer labels & CRM",
      "3 custom roles",
      "Paystack subaccount (direct settlement)",
      "30-day activity log",
      "Analytics with export",
    ],
    notIncluded: [
      "White-label branding",
      "API access",
      "Priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Unlimited everything",
    priceMonthly: 450,
    priceYearly: 4320,
    commission: "0%",
    commissionNote: "zero fees",
    badge: "Best Value",
    accent: "border-accent ring-2 ring-accent/20",
    ctaStyle:
      "bg-accent text-white shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30",
    ctaLabel: "Go Enterprise",
    limits: {
      branches: "Unlimited",
      clerks: "Unlimited",
      orders: "Unlimited",
      services: "Unlimited",
      whatsapp: "Unlimited",
    },
    features: [
      "Everything in Growth",
      "0% commission — keep 100%",
      "Unlimited branches & clerks",
      "Unlimited WhatsApp numbers",
      "Unlimited custom roles",
      "Unlimited broadcasts",
      "White-label branding",
      "API access",
      "Priority support",
      "Dedicated account manager",
    ],
    notIncluded: [],
  },
  {
    id: "payg",
    name: "Pay-As-You-Go",
    tagline: "No commitment",
    priceMonthly: 0,
    priceYearly: 0,
    commission: "8%",
    commissionNote: "per order",
    badge: null,
    accent: "border-gray-200 dark:border-gray-700",
    ctaStyle:
      "bg-gray-100 dark:bg-gray-800 text-[#181611] dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700",
    ctaLabel: "Start Free",
    limits: {
      branches: "1",
      clerks: "2 per branch",
      orders: "Unlimited",
      services: "10 active",
      whatsapp: "No",
    },
    features: [
      "Order management dashboard",
      "Basic analytics",
      "Paystack payment processing",
      "Unlimited orders",
      "No monthly subscription",
    ],
    notIncluded: [
      "WhatsApp integration",
      "Custom roles & permissions",
      "CRM features",
      "Paystack subaccount",
      "Analytics export",
    ],
  },
];

const faqs = [
  {
    q: "Can I switch plans at any time?",
    a: "Yes. Upgrade or downgrade anytime from your vendor dashboard. When upgrading to a paid plan, you'll be charged immediately. When downgrading, your current plan stays active until the end of the billing period.",
  },
  {
    q: "What happens if I exceed my order limit?",
    a: "On the Starter plan, orders are capped at 100 per month. If you're hitting limits, it's a great sign — upgrade to Growth or Pay-As-You-Go for unlimited orders.",
  },
  {
    q: "How does the commission work?",
    a: "Commission is automatically deducted from each order payment before it settles to your account. For example, on the Growth plan (5%), a GHS 200 order means GHS 10 goes to Printdecore and GHS 190 goes to you.",
  },
  {
    q: "Is there a contract or lock-in period?",
    a: "No contracts. Monthly plans can be cancelled anytime. Yearly plans are billed upfront with a 20% discount but can also be cancelled — you'll keep access until the period ends.",
  },
  {
    q: "What payment methods do you accept for subscriptions?",
    a: "Subscriptions are billed through Paystack. You can pay with any debit/credit card, mobile money, or bank transfer supported by Paystack in your country.",
  },
  {
    q: "Do I need a paid plan to receive payouts?",
    a: "No. All plans support Paystack payments. However, direct bank settlement via Paystack subaccounts requires the Growth plan or higher.",
  },
];

export function GrowthPlans({ country }: GrowthPlansProps) {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [plansRef, plansInView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [compareRef, compareInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [faqRef, faqInView] = useInView({ threshold: 0.1, triggerOnce: true });

  const yearlySavings = (monthly: number) => {
    if (monthly === 0) return 0;
    return monthly * 12 - (monthly === 150 ? 1440 : 4320);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-white via-gray-50 to-accent/5 dark:from-[#181611] dark:via-[#1f1a12] dark:to-[#2a2418] overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={heroRef}
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/20 px-4 py-1.5 text-sm font-bold text-accent mb-6">
              <span className="material-symbols-outlined text-base">
                trending_up
              </span>
              Growth Plans
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#181611] dark:text-white mb-6 leading-[1.1]">
              Choose the plan that{" "}
              <span className="text-accent">grows with you</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Start free, upgrade when you're ready. Every plan includes order
              management, analytics, and Paystack payments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Billing Toggle + Plans Grid */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#181611]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Billing Cycle Toggle */}
          <motion.div
            ref={plansRef}
            className="flex items-center justify-center gap-3 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={plansInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                billingCycle === "monthly"
                  ? "bg-[#181611] dark:bg-white text-white dark:text-[#181611] shadow-md"
                  : "text-gray-500 hover:text-[#181611] dark:hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                billingCycle === "yearly"
                  ? "bg-[#181611] dark:bg-white text-white dark:text-[#181611] shadow-md"
                  : "text-gray-500 hover:text-[#181611] dark:hover:text-white"
              }`}
            >
              Yearly
              <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </motion.div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                className={`relative rounded-2xl border ${plan.accent} bg-white dark:bg-[#1f1a12] p-8 flex flex-col transition-all hover:shadow-lg`}
                initial={{ opacity: 0, y: 20 }}
                animate={plansInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Badge */}
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-primary px-4 py-1 text-xs font-bold text-[#181611] shadow-md">
                    {plan.badge}
                  </span>
                )}

                <h3 className="text-xl font-bold text-[#181611] dark:text-white mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                  {plan.tagline}
                </p>

                {/* Price */}
                <div className="mb-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-[#181611] dark:text-white">
                      {plan.priceMonthly === 0
                        ? "Free"
                        : `GHS ${
                            billingCycle === "yearly"
                              ? Math.round(
                                  (plan.id === "growth" ? 1440 : 4320) / 12
                                )
                              : plan.priceMonthly
                          }`}
                    </span>
                    {plan.priceMonthly > 0 && (
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        /month
                      </span>
                    )}
                  </div>
                  {billingCycle === "yearly" && plan.priceMonthly > 0 && (
                    <p className="text-xs text-accent font-bold mt-1">
                      Save GHS {yearlySavings(plan.priceMonthly)} per year
                    </p>
                  )}
                </div>

                {/* Commission */}
                <div className="flex items-center gap-2 mb-6 pb-6 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-2xl font-extrabold text-primary">
                    {plan.commission}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {plan.commissionNote}
                  </span>
                </div>

                {/* Limits */}
                <div className="space-y-2 mb-6 pb-6 border-b border-gray-100 dark:border-gray-800">
                  {Object.entries(plan.limits).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-gray-500 dark:text-gray-400 capitalize">
                        {key === "clerks"
                          ? "Clerks"
                          : key === "whatsapp"
                          ? "WhatsApp"
                          : key.charAt(0).toUpperCase() + key.slice(1)}
                      </span>
                      <span className="font-bold text-[#181611] dark:text-white">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-8 flex-grow">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                    >
                      <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                  {plan.notIncluded.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-gray-400 dark:text-gray-600 line-through"
                    >
                      <span className="material-symbols-outlined text-base mt-0.5 flex-shrink-0">
                        remove
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => navigate(`/${country.locale}/vendors`)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-all hover:-translate-y-0.5 ${plan.ctaStyle}`}
                >
                  {plan.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-24 lg:py-32 bg-background-light dark:bg-background-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={compareRef}
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={compareInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-5">
              Compare plans at a glance
            </h2>
          </motion.div>

          <motion.div
            className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#1f1a12] overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={compareInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800">
                    <th className="text-left p-4 font-bold text-[#181611] dark:text-white">
                      Feature
                    </th>
                    <th className="p-4 font-bold text-[#181611] dark:text-white text-center">
                      Starter
                    </th>
                    <th className="p-4 font-bold text-primary text-center bg-primary/5">
                      Growth
                    </th>
                    <th className="p-4 font-bold text-[#181611] dark:text-white text-center">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Monthly Price", starter: "Free", growth: "GHS 150", enterprise: "GHS 450" },
                    { feature: "Commission Rate", starter: "8%", growth: "5%", enterprise: "0%" },
                    { feature: "Branches", starter: "1", growth: "3", enterprise: "Unlimited" },
                    { feature: "Orders / Month", starter: "100", growth: "Unlimited", enterprise: "Unlimited" },
                    { feature: "WhatsApp Integration", starter: false, growth: true, enterprise: true },
                    { feature: "WhatsApp Broadcast", starter: false, growth: "100/month", enterprise: "Unlimited" },
                    { feature: "CRM & Labels", starter: false, growth: true, enterprise: true },
                    { feature: "Custom Roles", starter: false, growth: "3", enterprise: "Unlimited" },
                    { feature: "Direct Bank Settlement", starter: false, growth: true, enterprise: true },
                    { feature: "Analytics Export", starter: false, growth: true, enterprise: true },
                    { feature: "White-Label", starter: false, growth: false, enterprise: true },
                    { feature: "API Access", starter: false, growth: false, enterprise: true },
                    { feature: "Priority Support", starter: false, growth: false, enterprise: true },
                  ].map((row, i) => (
                    <tr
                      key={row.feature}
                      className={
                        i % 2 === 0
                          ? "bg-gray-50/50 dark:bg-gray-800/20"
                          : ""
                      }
                    >
                      <td className="p-4 text-gray-700 dark:text-gray-300 font-medium">
                        {row.feature}
                      </td>
                      {(["starter", "growth", "enterprise"] as const).map(
                        (plan) => (
                          <td
                            key={plan}
                            className={`p-4 text-center ${
                              plan === "growth" ? "bg-primary/5" : ""
                            }`}
                          >
                            {typeof row[plan] === "boolean" ? (
                              row[plan] ? (
                                <Check className="w-5 h-5 text-accent mx-auto" />
                              ) : (
                                <span className="text-gray-300 dark:text-gray-600">
                                  —
                                </span>
                              )
                            ) : (
                              <span className="font-bold text-[#181611] dark:text-white">
                                {row[plan]}
                              </span>
                            )}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#181611]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={faqRef}
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white">
              Questions about plans & billing
            </h2>
          </motion.div>

          <motion.div
            className="bg-background-light dark:bg-[#1f1a12] rounded-2xl border border-gray-100 dark:border-gray-800 px-8"
            initial={{ opacity: 0, y: 20 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-gray-100 dark:border-gray-800 last:border-0"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="flex items-center justify-between w-full py-6 text-left group"
                >
                  <h3 className="text-base font-bold text-[#181611] dark:text-white pr-8 group-hover:text-primary transition-colors">
                    {faq.q}
                  </h3>
                  <span
                    className={`material-symbols-outlined text-gray-400 transition-transform duration-200 flex-shrink-0 ${
                      openFaq === index ? "rotate-180 text-primary" : ""
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {openFaq === index && (
                  <p className="pb-6 text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-accent/10 dark:bg-accent/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-4">
            Start free, grow at your own pace
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            No credit card required. Create your vendor account today and start
            receiving orders in {country.name}.
          </p>
          <button
            onClick={() => navigate(`/${country.locale}/vendors`)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-bold text-white shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            Create Your Vendor Account
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </>
  );
}
