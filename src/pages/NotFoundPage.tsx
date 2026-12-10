import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { ControlStrip } from "../components/brand/ControlStrip";
import { type CountryConfig } from "../config/countries";
import logo from "../assets/optimized/logo-wordmark.png";

interface NotFoundPageProps {
  country: CountryConfig;
}

/** A misprint: the plates never came into register. */
function Misprint() {
  const plates = [
    { color: "#009FE3", x: -10, y: -6 },
    { color: "#E6007E", x: 12, y: 5 },
    { color: "#FBBD23", x: -4, y: 11 },
  ];
  return (
    <p
      aria-hidden
      className="type-display relative select-none text-[clamp(7rem,26vw,20rem)] leading-[0.8]"
    >
      {plates.map((p) => (
        <span
          key={p.color}
          className="absolute inset-0"
          style={{
            color: p.color,
            mixBlendMode: "multiply",
            transform: `translate(${p.x}px, ${p.y}px)`,
          }}
        >
          404
        </span>
      ))}
      <span className="relative text-ink/90" style={{ mixBlendMode: "multiply" }}>
        404
      </span>
    </p>
  );
}

export function NotFoundPage({ country }: NotFoundPageProps) {
  const navigate = useNavigate();

  return (
    <>
      <SEOHead
        country={country}
        page="about"
        canonical="https://printdecore.com/404"
      />

      <div className="flex min-h-screen flex-col bg-white text-ink">
        <header className="shell flex h-[72px] items-center">
          <Link to={`/${country.locale}`} aria-label="Printdecore home">
            <img src={logo} alt="Printdecore" className="h-[30px] w-auto sm:h-[34px]" />
          </Link>
        </header>

        <main className="shell flex flex-1 flex-col justify-center py-16">
          <Misprint />
          <h1 className="type-headline mt-10 max-w-3xl text-[clamp(2.25rem,4.6vw,4.25rem)]">
            This page came off the press misaligned
          </h1>
          <p className="type-lede mt-6 max-w-xl">
            The link may be old or mistyped. Head back to the homepage or tell
            us what you were looking for.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to={`/${country.locale}`} className="btn btn-ink">
              Go to the homepage
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to={`/${country.locale}/contact`} className="btn btn-ghost">
              Contact us
            </Link>
            <button
              onClick={() => navigate(-1)}
              className="btn text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-ink-muted">Printdecore in {country.name}:</span>
            {country.cities.map((city) => (
              <Link
                key={city.code}
                to={`/${country.locale}/cities/${city.code}`}
                className="rounded-full bg-stock px-4 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-white"
              >
                {city.name}
              </Link>
            ))}
          </div>
        </main>

        <ControlStrip />
      </div>
    </>
  );
}
