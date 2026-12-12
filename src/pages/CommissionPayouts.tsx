/**
 * Commission & Payouts
 *
 * Explains the commission model to print shops. The calculator lets a shop
 * type in a typical order value and see what it keeps on each plan.
 */

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../config/countries";
import { PageHero, SectionIntro } from "../components/brand/PageHero";

interface CommissionPayoutsProps {
  country: CountryConfig;
}

const PLANS = [
  { plan: "Starter", rate: 0.08, price: "Free, no monthly fee" },
  { plan: "Growth", rate: 0.05, price: "GHS 150 a month", highlighted: true },
  { plan: "Enterprise", rate: 0, price: "GHS 450 a month" },
];

const PAYOUT_STEPS = [
  {
    title: "A customer places an order",
    description:
      "They find your shop on Printdecore, upload their design and pay through Paystack.",
  },
  {
    title: "Paystack takes the payment",
    description:
      "Paystack processes the payment and splits off your commission automatically, based on your plan.",
  },
  {
    title: "You print the job",
    description:
      "The order arrives on your dashboard. Print it to spec and mark it as completed.",
  },
  {
    title: "You get paid",
    description:
      "Your earnings settle to your bank or mobile money account through your Paystack subaccount. No invoicing.",
  },
];

const FEATURES = [
  {
    title: "Direct settlement",
    description:
      "Payments go straight to your bank or mobile money account. You don't wait for us to transfer funds.",
  },
  {
    title: "Fixed commission",
    description:
      "Your rate is set by your plan, and every order shows exactly what you earn.",
  },
  {
    title: "Bank and mobile money",
    description:
      "Connect GTBank, Ecobank, MTN MoMo or any supported bank, and verify your account in seconds.",
  },
  {
    title: "Live tracking",
    description:
      "Follow every order, commission deduction and payout from your vendor dashboard, with full history.",
  },
  {
    title: "Refunds handled for you",
    description:
      "If you turn down a paid order before you start printing, the customer is refunded automatically.",
  },
  {
    title: "Commission ledger",
    description:
      "Every transaction is recorded in a permanent ledger. Export your financial data whenever you need it.",
  },
];

const money = (n: number) =>
  `GHS ${n.toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function CommissionPayouts({ country }: CommissionPayoutsProps) {
  const navigate = useNavigate();
  const [order, setOrder] = useState(200);

  return (
    <>
      <PageHero
        title="Keep more of what you earn"
        lede="No hidden fees and no waiting for payouts. Your commission is fixed to your plan, and your earnings settle straight to your account."
        actions={
          <>
            <button
              onClick={() => navigate(`/${country.locale}/vendors`)}
              className="btn btn-ink"
            >
              Start earning
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => navigate(`/${country.locale}/growth-plans`)}
              className="btn btn-ghost"
            >
              View plans
            </button>
          </>
        }
      />

      {/* Calculator */}
      <section className="bg-white py-20 lg:py-28">
        <div className="shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <SectionIntro
              className="lg:col-span-7"
              title="See what you keep on every order"
              lede="Move the slider to your typical order value. The figures update for each plan."
            />
            <div className="lg:col-span-5 lg:self-end">
              <label htmlFor="order-value" className="flex items-baseline justify-between gap-4">
                <span className="text-ink-muted">Order value</span>
                <span className="type-title text-[2rem] tabular-nums">{money(order)}</span>
              </label>
              <input
                id="order-value"
                type="range"
                min={20}
                max={2000}
                step={10}
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className="mt-4 w-full accent-ink"
              />
              <div className="mt-1 flex justify-between text-sm text-ink-muted">
                <span>GHS 20</span>
                <span>GHS 2,000</span>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
            {PLANS.map((p) => {
              const fee = order * p.rate;
              const keep = order - fee;
              const dark = p.highlighted;
              return (
                <article
                  key={p.plan}
                  className={`flex flex-col rounded-[22px] p-7 sm:p-8 ${
                    dark ? "bg-ink text-white" : "bg-stock text-ink"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="type-title text-[1.6rem]">{p.plan}</h3>
                      <p className={`mt-1 text-[0.95rem] ${dark ? "text-white/60" : "text-ink-muted"}`}>
                        {p.price}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        dark ? "bg-primary text-ink" : "bg-white text-ink"
                      }`}
                    >
                      {Math.round(p.rate * 100)}% commission
                    </span>
                  </div>

                  <dl className={`mt-10 space-y-3 border-t pt-5 text-[0.975rem] ${dark ? "border-white/15" : "border-stock-deep"}`}>
                    <div className="flex justify-between">
                      <dt className={dark ? "text-white/60" : "text-ink-muted"}>Order total</dt>
                      <dd className="tabular-nums">{money(order)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className={dark ? "text-white/60" : "text-ink-muted"}>Platform fee</dt>
                      <dd className="tabular-nums">{fee ? `−${money(fee)}` : money(0)}</dd>
                    </div>
                  </dl>
                  <div className={`mt-5 border-t pt-5 ${dark ? "border-white/15" : "border-stock-deep"}`}>
                    <p className={dark ? "text-white/60" : "text-ink-muted"}>You keep</p>
                    <p className="type-display mt-2 text-[clamp(2.25rem,3.6vw,3rem)] tabular-nums">
                      {money(keep)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-ink-muted">
            Enterprise shops keep the full order value.{" "}
            <button
              onClick={() => navigate(`/${country.locale}/growth-plans`)}
              className="font-semibold text-ink underline decoration-primary decoration-[3px] underline-offset-4"
            >
              Compare all plans
            </button>
          </p>
        </div>
      </section>

      {/* How payouts work */}
      <section className="bg-stock py-20 lg:py-28">
        <div className="shell">
          <SectionIntro
            title="From order to your account in four steps"
            lede="No invoices and no chasing payments. Every order settles to your connected bank or mobile money account."
          />
          <ol className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {PAYOUT_STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-ink pt-6">
                <span className="type-display block text-[3.5rem] text-ink">{i + 1}</span>
                <h3 className="type-title mt-6 text-[1.35rem]">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20 lg:py-28">
        <div className="shell">
          <SectionIntro
            title="Your money, handled properly"
            lede="We built payments around one rule: you should always know what you're earning and when it arrives."
          />
          <div className="mt-14 grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="border-t border-stock-deep py-7">
                <h3 className="type-title text-[1.35rem]">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-20 text-white lg:py-24">
        <div className="shell flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)]">
              Ready to start earning?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Set up your shop in a few minutes and start receiving orders
              from customers nearby.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate(`/${country.locale}/vendors`)}
              className="btn btn-yellow"
            >
              Become a vendor
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => navigate(`/${country.locale}/growth-plans`)}
              className="btn btn-ghost text-white hover:!bg-white/10"
            >
              View growth plans
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
