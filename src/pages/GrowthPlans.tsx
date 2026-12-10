/**
 * Growth Plans
 *
 * Subscription tiers for print shops: pricing, limits, a comparison table
 * and billing questions.
 */

import { useState } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../config/countries";
import { PageHero, SectionIntro } from "../components/brand/PageHero";
import { Accordion } from "../components/brand/Accordion";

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
    ctaLabel: "Start for free",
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
    ctaLabel: "Choose Growth",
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
    ctaLabel: "Choose Enterprise",
    limits: {
      branches: "Unlimited",
      clerks: "Unlimited",
      orders: "Unlimited",
      services: "Unlimited",
      whatsapp: "Unlimited",
    },
    features: [
      "Everything in Growth",
      "0% commission: keep the full order value",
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
    ctaLabel: "Start for free",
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
    a: "On the Starter plan, orders are capped at 100 per month. If you're hitting limits, upgrade to Growth or Pay-As-You-Go for unlimited orders.",
  },
  {
    q: "How does the commission work?",
    a: "Commission is automatically deducted from each order payment before it settles to your account. For example, on the Growth plan (5%), a GHS 200 order means GHS 10 goes to Printdecore and GHS 190 goes to you.",
  },
  {
    q: "Is there a contract or lock-in period?",
    a: "No contracts. Monthly plans can be cancelled anytime. Yearly plans are billed upfront with a 20% discount but can also be cancelled. You'll keep access until the period ends.",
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

const COMPARISON: {
  feature: string;
  starter: string | boolean;
  growth: string | boolean;
  enterprise: string | boolean;
}[] = [
  { feature: "Monthly price", starter: "Free", growth: "GHS 150", enterprise: "GHS 450" },
  { feature: "Commission rate", starter: "8%", growth: "5%", enterprise: "0%" },
  { feature: "Branches", starter: "1", growth: "3", enterprise: "Unlimited" },
  { feature: "Orders a month", starter: "100", growth: "Unlimited", enterprise: "Unlimited" },
  { feature: "WhatsApp integration", starter: false, growth: true, enterprise: true },
  { feature: "WhatsApp broadcasts", starter: false, growth: "100 a month", enterprise: "Unlimited" },
  { feature: "CRM and labels", starter: false, growth: true, enterprise: true },
  { feature: "Custom roles", starter: false, growth: "3", enterprise: "Unlimited" },
  { feature: "Direct bank settlement", starter: false, growth: true, enterprise: true },
  { feature: "Analytics export", starter: false, growth: true, enterprise: true },
  { feature: "White-label branding", starter: false, growth: false, enterprise: true },
  { feature: "API access", starter: false, growth: false, enterprise: true },
  { feature: "Priority support", starter: false, growth: false, enterprise: true },
];

const LIMIT_LABELS: Record<string, string> = {
  branches: "Branches",
  clerks: "Clerks",
  orders: "Orders",
  services: "Services",
  whatsapp: "WhatsApp",
};

const YEARLY: Record<string, number> = { growth: 1440, enterprise: 4320 };

export function GrowthPlans({ country }: GrowthPlansProps) {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  const priceLabel = (plan: (typeof plans)[number]) => {
    if (plan.priceMonthly === 0) return "Free";
    const monthly =
      billingCycle === "yearly" ? Math.round(YEARLY[plan.id] / 12) : plan.priceMonthly;
    return `GHS ${monthly}`;
  };

  return (
    <>
      <PageHero
        title="Choose the plan that fits your shop"
        lede="Start free and upgrade when you're ready. Every plan includes order management, analytics and Paystack payments."
        aside={
          <div
            role="radiogroup"
            aria-label="Billing cycle"
            className="inline-flex rounded-full bg-stock p-1.5"
          >
            {(["monthly", "yearly"] as const).map((cycle) => (
              <button
                key={cycle}
                role="radio"
                aria-checked={billingCycle === cycle}
                onClick={() => setBillingCycle(cycle)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.95rem] font-semibold transition-colors ${
                  billingCycle === cycle ? "bg-ink text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                {cycle === "monthly" ? "Monthly" : "Yearly"}
                {cycle === "yearly" && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-ink">
                    Save 20%
                  </span>
                )}
              </button>
            ))}
          </div>
        }
      />

      {/* Plans */}
      <section className="bg-white py-16 lg:py-24">
        <div className="shell grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 lg:gap-5">
          {plans.map((plan) => {
            const dark = plan.id === "growth";
            const muted = dark ? "text-white/60" : "text-ink-muted";
            const rule = dark ? "border-white/15" : "border-stock-deep";
            return (
              <article
                key={plan.id}
                className={`flex flex-col rounded-[22px] p-7 ${dark ? "bg-ink text-white" : "bg-stock text-ink"}`}
              >
                <div className="flex min-h-[1.75rem] items-start justify-between gap-3">
                  <h2 className="type-title text-[1.6rem]">{plan.name}</h2>
                  {plan.badge && (
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${dark ? "bg-primary text-ink" : "bg-white text-ink"}`}>
                      {plan.badge}
                    </span>
                  )}
                </div>
                <p className={`mt-1 ${muted}`}>{plan.tagline}</p>

                <div className="mt-8">
                  <p className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="type-display whitespace-nowrap text-[2.4rem] tabular-nums">{priceLabel(plan)}</span>
                    {plan.priceMonthly > 0 && <span className={muted}>a month</span>}
                  </p>
                  <p className={`mt-2 text-[0.95rem] ${muted}`}>
                    {plan.commission} commission {plan.commissionNote === "zero fees" ? "" : plan.commissionNote}
                    {billingCycle === "yearly" && plan.priceMonthly > 0 && (
                      <span className={`mt-1 block font-semibold ${dark ? "text-primary" : "text-ink"}`}>
                        Billed GHS {YEARLY[plan.id].toLocaleString()} a year, saving GHS{" "}
                        {(plan.priceMonthly * 12 - YEARLY[plan.id]).toLocaleString()}
                      </span>
                    )}
                  </p>
                </div>

                <dl className={`mt-7 space-y-2 border-t pt-5 text-[0.95rem] ${rule}`}>
                  {Object.entries(plan.limits).map(([key, value]) => (
                    <div key={key} className="flex justify-between gap-4">
                      <dt className={muted}>{LIMIT_LABELS[key] ?? key}</dt>
                      <dd className="text-right font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>

                <ul className={`mt-6 flex-grow space-y-2.5 border-t pt-5 text-[0.95rem] ${rule}`}>
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className={`mt-0.5 h-4 w-4 flex-shrink-0 ${dark ? "text-primary" : "text-ink"}`} />
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 ${dark ? "text-white/35" : "text-ink-muted/70"}`}>
                      <Minus className="mt-0.5 h-4 w-4 flex-shrink-0" />
                      <span>
                        <span className="sr-only">Not included: </span>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate(`/${country.locale}/vendors`)}
                  className={`btn mt-8 w-full ${dark ? "btn-yellow" : "btn-ink"}`}
                >
                  {plan.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-stock py-20 lg:py-28">
        <div className="shell">
          <SectionIntro title="Compare plans side by side" />
          <div className="mt-12 overflow-x-auto rounded-[22px] bg-white">
            <table className="w-full min-w-[40rem] text-left text-[0.975rem]">
              <thead>
                <tr>
                  <th scope="col" className="p-5 font-semibold text-ink-muted">Feature</th>
                  {(["Starter", "Growth", "Enterprise"] as const).map((name) => (
                    <th
                      key={name}
                      scope="col"
                      className={`p-5 text-center type-title text-lg ${name === "Growth" ? "bg-ink text-white" : ""}`}
                    >
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.feature} className="border-t border-stock-deep">
                    <th scope="row" className="p-5 font-medium">{row.feature}</th>
                    {(["starter", "growth", "enterprise"] as const).map((k) => {
                      const v = row[k];
                      return (
                        <td key={k} className={`p-5 text-center ${k === "growth" ? "bg-ink/[0.04]" : ""}`}>
                          {typeof v === "boolean" ? (
                            v ? (
                              <Check className="mx-auto h-5 w-5" aria-label="Included" />
                            ) : (
                              <Minus className="mx-auto h-5 w-5 text-stock-deep" aria-label="Not included" />
                            )
                          ) : (
                            <span className="font-semibold">{v}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionIntro title="Plans and billing" />
          </div>
          <div className="lg:col-span-8">
            <Accordion idPrefix="plans-faq" items={faqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white pb-16 lg:pb-24">
        <div className="shell">
          <div className="crop-marks text-ink">
            <div className="flex flex-col gap-10 rounded-[6px] bg-primary px-6 py-14 sm:px-12 lg:flex-row lg:items-end lg:justify-between lg:px-16 lg:py-20">
              <div className="max-w-2xl">
                <h2 className="type-display text-[clamp(2.5rem,5.2vw,4.75rem)]">
                  Start free, grow at your own pace
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-ink/80">
                  No card needed. Create your vendor account today and start
                  receiving orders in {country.name}.
                </p>
              </div>
              <button
                onClick={() => navigate(`/${country.locale}/vendors`)}
                className="btn btn-ink self-start lg:self-end"
              >
                Create your vendor account
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
