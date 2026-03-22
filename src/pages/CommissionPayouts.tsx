/**
 * Commission & Payouts Page
 *
 * Explains Printdecore's transparent commission model and
 * payout system to prospective vendors.
 */

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../config/countries";

interface CommissionPayoutsProps {
  country: CountryConfig;
}

const commissionTiers = [
  {
    plan: "Starter",
    rate: "8%",
    description: "Free plan, no monthly fees",
    example: { order: 200, commission: 16, payout: 184 },
    color: "bg-gray-100 dark:bg-gray-800",
    accent: "text-gray-600 dark:text-gray-400",
    badge: "Free",
  },
  {
    plan: "Growth",
    rate: "5%",
    description: "GHS 150/month",
    example: { order: 200, commission: 10, payout: 190 },
    color: "bg-primary/10 dark:bg-primary/20",
    accent: "text-primary",
    badge: "Popular",
    highlighted: true,
  },
  {
    plan: "Enterprise",
    rate: "0%",
    description: "GHS 450/month",
    example: { order: 200, commission: 0, payout: 200 },
    color: "bg-accent/10 dark:bg-accent/20",
    accent: "text-accent",
    badge: "Best Value",
  },
];

const payoutSteps = [
  {
    step: "1",
    icon: "shopping_cart",
    title: "Customer places an order",
    description:
      "A customer finds your print shop on Printdecore, uploads their design, and pays securely via Paystack.",
  },
  {
    step: "2",
    icon: "account_balance",
    title: "Payment is held securely",
    description:
      "The payment is processed through Paystack. Your commission is automatically calculated based on your plan.",
  },
  {
    step: "3",
    icon: "print",
    title: "You fulfill the order",
    description:
      "You receive the order on your dashboard, print it to spec, and mark it as completed.",
  },
  {
    step: "4",
    icon: "payments",
    title: "You get paid directly",
    description:
      "Your earnings settle directly to your bank account or mobile money via your Paystack subaccount. No invoicing needed.",
  },
];

const payoutFeatures = [
  {
    icon: "speed",
    title: "Direct Settlement",
    description:
      "Payments go straight to your bank account or mobile money. No waiting for Printdecore to transfer funds.",
  },
  {
    icon: "verified_user",
    title: "Transparent Deductions",
    description:
      "Your commission rate is fixed to your plan. You see exactly what you earn on every order, no surprises.",
  },
  {
    icon: "account_balance_wallet",
    title: "Bank & Mobile Money",
    description:
      "Connect your GTBank, Ecobank, MTN MoMo, or any supported bank. Verify your account in seconds.",
  },
  {
    icon: "bar_chart",
    title: "Real-Time Tracking",
    description:
      "Track every order, commission deduction, and payout from your vendor dashboard with full audit history.",
  },
  {
    icon: "lock",
    title: "Escrow Protection",
    description:
      "Customer payments are secured in escrow. You get paid when the order is fulfilled — protecting both sides.",
  },
  {
    icon: "receipt_long",
    title: "Commission Ledger",
    description:
      "Every transaction is recorded in an immutable ledger. Export your financial data anytime for your records.",
  },
];

export function CommissionPayouts({ country }: CommissionPayoutsProps) {
  const navigate = useNavigate();
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [tiersRef, tiersInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [stepsRef, stepsInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [featuresRef, featuresInView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-white via-gray-50 to-primary/5 dark:from-[#181611] dark:via-[#1f1a12] dark:to-[#2a2418] overflow-hidden">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={heroRef}
            className="max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-sm font-bold text-primary mb-6">
              <span className="material-symbols-outlined text-base">payments</span>
              Commission & Payouts
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#181611] dark:text-white mb-6 leading-[1.1]">
              Keep more of what you earn.{" "}
              <span className="text-primary">Every order.</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-2xl">
              No hidden fees, no delayed payments. Our commission is transparent,
              tied to your plan, and your earnings settle directly to your account.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate(`/${country.locale}/vendors`)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-[#181611] shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                Start Earning
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate(`/${country.locale}/growth-plans`)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-gray-200 dark:border-gray-700 px-8 py-4 text-base font-bold text-[#181611] dark:text-white transition-all hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                View Plans
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Commission Calculator Section */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#181611]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={tiersRef}
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={tiersInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
              Simple, Transparent Pricing
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-5">
              See exactly what you earn on every order
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Your commission rate is fixed to your plan. Upgrade anytime to keep
              a bigger share. Here's what a GHS 200 order looks like:
            </p>
          </motion.div>

          {/* Commission Tier Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {commissionTiers.map((tier, index) => (
              <motion.div
                key={tier.plan}
                className={`relative rounded-2xl p-8 border ${
                  tier.highlighted
                    ? "border-primary shadow-xl shadow-primary/10 ring-2 ring-primary/20"
                    : "border-gray-100 dark:border-gray-800"
                } bg-white dark:bg-[#1f1a12] transition-all hover:-translate-y-1 hover:shadow-lg`}
                initial={{ opacity: 0, y: 20 }}
                animate={tiersInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Badge */}
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold mb-4 ${tier.color} ${tier.accent}`}
                >
                  {tier.badge}
                </span>

                <h3 className="text-xl font-bold text-[#181611] dark:text-white mb-1">
                  {tier.plan}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                  {tier.description}
                </p>

                {/* Commission Rate */}
                <div className="mb-8">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Commission Rate
                  </p>
                  <p className="text-5xl font-extrabold text-[#181611] dark:text-white">
                    {tier.rate}
                  </p>
                </div>

                {/* Example Breakdown */}
                <div className={`rounded-xl p-5 ${tier.color}`}>
                  <p className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-3">
                    On a GHS 200 order
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Order Total
                      </span>
                      <span className="font-bold text-[#181611] dark:text-white">
                        GHS {tier.example.order.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Platform Fee
                      </span>
                      <span className="font-medium text-red-500">
                        -GHS {tier.example.commission.toFixed(2)}
                      </span>
                    </div>
                    <div className="h-px bg-gray-200 dark:bg-gray-700 my-1" />
                    <div className="flex justify-between">
                      <span className="text-sm font-bold text-[#181611] dark:text-white">
                        You Earn
                      </span>
                      <span className="text-lg font-extrabold text-accent">
                        GHS {tier.example.payout.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Comparison note */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={tiersInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enterprise vendors keep{" "}
              <span className="font-bold text-accent">100%</span> of every
              order. That's GHS 0 in fees on a GHS 200 order.{" "}
              <button
                onClick={() => navigate(`/${country.locale}/growth-plans`)}
                className="text-primary font-bold hover:underline"
              >
                Compare all plans
              </button>
            </p>
          </motion.div>
        </div>
      </section>

      {/* How Payouts Work */}
      <section className="py-24 lg:py-32 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={stepsRef}
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={stepsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
              How Payouts Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-5">
              From order to your account in 4 steps
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              No invoicing, no chasing payments. Every order settles directly to
              your connected bank or mobile money account.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {payoutSteps.map((step, index) => (
              <motion.div
                key={step.step}
                className="relative rounded-2xl bg-white dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-8 transition-all hover:shadow-lg hover:-translate-y-1"
                initial={{ opacity: 0, y: 20 }}
                animate={stepsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Step number */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-[#181611] text-sm font-extrabold">
                    {step.step}
                  </span>
                  {index < payoutSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 -right-3 z-10">
                      <ArrowRight className="w-5 h-5 text-gray-300 dark:text-gray-600" />
                    </div>
                  )}
                </div>

                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl text-primary">
                    {step.icon}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#181611] dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payout Features Grid */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#181611]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={featuresRef}
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
              Built for Trust
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181611] dark:text-white mb-5">
              Your money, handled properly
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              We built the payment system around one principle: you should always
              know exactly what you're earning and when you'll receive it.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {payoutFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group rounded-2xl bg-background-light dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-8 transition-all hover:shadow-lg hover:-translate-y-1 hover:border-primary/20"
                initial={{ opacity: 0, y: 20 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-[#181611] transition-all">
                  <span className="material-symbols-outlined text-2xl text-primary group-hover:text-[#181611]">
                    {feature.icon}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#181611] dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-[#181611] dark:bg-[#0f0d08]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to start earning?
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Join vendors
            already earning on Printdecore. Setup takes less than 5 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate(`/${country.locale}/vendors`)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-[#181611] shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              Become a Vendor
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate(`/${country.locale}/growth-plans`)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-gray-600 px-8 py-4 text-base font-bold text-white transition-all hover:border-primary hover:text-primary"
            >
              View Growth Plans
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
