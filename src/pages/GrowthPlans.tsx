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
    tagline: "For new and small shops",
    priceMonthly: 0,
    priceYearly: 0,
    commission: "5%",
    commissionNote: "per paid order",
    badge: null,
    ctaLabel: "Start for free",
    limits: {
      branches: "1",
      clerks: "2 per branch",
      orders: "Unlimited",
      services: "25",
      whatsapp: "No",
    },
    features: [
      "Orders from the app and website",
      "Your own prices and products",
      "Paystack payouts to your bank or mobile money",
      "No monthly fee",
    ],
    notIncluded: [
      "WhatsApp inbox",
      "Customer list",
      "Custom roles",
      "Reports export",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For steady shops",
    priceMonthly: 250,
    priceYearly: 2500,
    commission: "0%",
    commissionNote: "no commission",
    badge: "Most popular",
    ctaLabel: "Choose Growth",
    limits: {
      branches: "2",
      clerks: "5 per branch",
      orders: "Unlimited",
      services: "Unlimited",
      whatsapp: "1 number",
    },
    features: [
      "Everything in Starter",
      "0% commission: keep the full order value",
      "WhatsApp inbox and quotes",
      "WhatsApp broadcasts (50 a month)",
      "Customer list",
      "2 custom roles",
    ],
    notIncluded: ["Reports export", "White-label branding", "API access", "Priority support"],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For busy and multi-branch shops",
    priceMonthly: 700,
    priceYearly: 7000,
    commission: "0%",
    commissionNote: "no commission",
    badge: null,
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
      "Unlimited branches and staff",
      "Unlimited WhatsApp numbers and broadcasts",
      "Unlimited custom roles",
      "Reports export",
      "White-label branding",
      "API access",
      "Priority support",
    ],
    notIncluded: [],
  },
];

const faqs = [
  {
    q: "Can I switch plans at any time?",
    a: "Yes. Move up or down from your vendor dashboard. When you move to a paid plan, you're charged straight away. When you move down, your current plan stays until the end of the period you've paid for.",
  },
  {
    q: "Is there an order limit?",
    a: "No. Every plan takes unlimited orders, so your customers can always order.",
  },
  {
    q: "How does the commission work?",
    a: "Only Starter has a commission: 5% of each paid order, taken before the payment settles to you. On a GHS 200 order, GHS 10 goes to Printdecore and GHS 190 to you. Growth and Enterprise have no commission.",
  },
  {
    q: "Is there a contract or lock-in period?",
    a: "No contracts. Cancel any time and you keep your plan until the end of the period you've paid for. Paying yearly gets you two months free.",
  },
  {
    q: "What payment methods do you accept for subscriptions?",
    a: "Plans are billed to a card through Paystack. You get an email three days before each renewal, and a receipt after.",
  },
  {
    q: "Is there an offer for early shops?",
    a: "Yes. Shops that join as founding agents get one month free, then founding prices for twelve months: Growth at GHS 120, Enterprise at GHS 350, or 2.5% commission on Starter.",
  },
];

const COMPARISON: {
  feature: string;
  starter: string | boolean;
  growth: string | boolean;
  enterprise: string | boolean;
}[] = [
  { feature: "Monthly price", starter: "Free", growth: "GHS 250", enterprise: "GHS 700" },
  { feature: "Commission", starter: "5%", growth: "0%", enterprise: "0%" },
  { feature: "Branches", starter: "1", growth: "2", enterprise: "Unlimited" },
  { feature: "Staff per branch", starter: "2", growth: "5", enterprise: "Unlimited" },
  { feature: "Orders", starter: "Unlimited", growth: "Unlimited", enterprise: "Unlimited" },
  { feature: "Paystack payouts", starter: true, growth: true, enterprise: true },
  { feature: "WhatsApp inbox", starter: false, growth: "1 number", enterprise: "Unlimited" },
  { feature: "WhatsApp broadcasts", starter: false, growth: "50 a month", enterprise: "Unlimited" },
  { feature: "Customer list", starter: false, growth: true, enterprise: true },
  { feature: "Custom roles", starter: false, growth: "2", enterprise: "Unlimited" },
  { feature: "Reports export", starter: false, growth: false, enterprise: true },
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

const YEARLY: Record<string, number> = Object.fromEntries(plans.map((p) => [p.id, p.priceYearly]));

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
                    2 months free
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
                    {plan.commission === "0%" ? "No commission" : `${plan.commission} commission ${plan.commissionNote}`}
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
