/**
 * Run your shop
 *
 * Bolt-style feature spotlight for print shops: centred intro, one wide
 * photograph, then the dashboard's main capabilities in a row.
 * Everything listed exists in the Printdecore shop dashboard.
 */

import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import dashboardScreen from "../../assets/optimized/dashboard-screen.webp";
import { BrowserWindow } from "../brand/Devices";
import { Reveal } from "../motion/Reveal";

interface ShopDashboardSectionProps {
  country: CountryConfig;
}

const FEATURES = [
  {
    title: "Every order in one place",
    body: "Jobs from the app, the website and WhatsApp land in a single queue for your team.",
  },
  {
    title: "Print straight to your printers",
    body: "Send files from the dashboard to the printers in your shop, with no USB sticks or email.",
  },
  {
    title: "Know what was really printed",
    body: "Compare the jobs customers ordered with what your printers produced, so nothing goes unrecorded.",
  },
  {
    title: "Accounts for your staff",
    body: "Give each clerk their own login and see who handled which job, branch by branch.",
  },
];

export function ShopDashboardSection({ country }: ShopDashboardSectionProps) {
  const navigate = useNavigate();

  return (
    <section className="bg-stock py-24 lg:py-32">
      <div className="shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-semibold text-ink-muted">For print shops</p>
          <h2 className="type-headline mt-3 text-[clamp(2.25rem,4.2vw,3.75rem)]">
            Run your whole shop from one dashboard
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.1rem] leading-relaxed text-ink-muted">
            Printdecore isn't only where customers find you. The shop
            dashboard handles orders, printing, staff and reporting, so you
            can see how the business is really doing.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => navigate(`/${country.locale}/vendors`)}
              className="btn btn-ink w-full sm:w-auto"
            >
              List your print shop
            </button>
            <a
              href="https://agents.printdecore.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-soft w-full sm:w-auto"
            >
              Sign in to the dashboard
            </a>
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-14 max-w-[68rem] lg:mt-20" y={48}>
          <BrowserWindow
            shot="dashboard"
            fallback={dashboardScreen}
            alt="The Printdecore shop dashboard"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08} className="border-t border-stock-deep pt-6">
              <h3 className="type-title text-[1.2rem]">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
