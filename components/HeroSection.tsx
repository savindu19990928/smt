import { ArrowRight } from "lucide-react";
import { HeroHardwareShowcase } from "@/components/HeroHardwareShowcase";
import { CLIENTS, COMPANY_INFO } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F6FA] via-[#FAFAFB] to-[#FAFAFB] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Subtle architectural grid masked cleanly at edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 smt-hero-grid"
      />

      {/* Calm slow-breathing top-right ambient sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.095),transparent_70%)] blur-3xl smt-ambient-breathe"
      />

      {/* Precision architectural signal rails (calm & understated) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="smt-beam-grad-a" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="smt-beam-grad-b" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Guide rail A (all viewports) */}
        <path
          d="M-60 540 C 260 400, 620 620, 1020 380 S 1380 200, 1520 260"
          stroke="#11141B"
          strokeOpacity="0.06"
          strokeWidth="1.2"
        />
        <path
          d="M-60 540 C 260 400, 620 620, 1020 380 S 1380 200, 1520 260"
          stroke="url(#smt-beam-grad-a)"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength="360"
          className="smt-hero-beam-a"
        />

        {/* Guide rail B (tablet/desktop only for crisp mobile focus) */}
        <path
          d="M-60 210 C 300 115, 680 330, 1040 155 S 1360 110, 1520 148"
          stroke="#11141B"
          strokeOpacity="0.055"
          strokeWidth="1.1"
          className="hidden md:inline"
        />
        <path
          d="M-60 210 C 300 115, 680 330, 1040 155 S 1360 110, 1520 148"
          stroke="url(#smt-beam-grad-b)"
          strokeWidth="1.8"
          strokeLinecap="round"
          pathLength="360"
          className="hidden md:inline smt-hero-beam-b"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="smt-hero-enter-1 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5565]">
              <span
                className="h-px w-6 bg-[#2563EB] smt-line-draw"
                aria-hidden="true"
              />
              <span>
                Established {COMPANY_INFO.establishedShort} · Colombo 2
              </span>
            </div>

            <h1
              id="hero-heading"
              className="smt-hero-enter-2 mt-5 font-display font-extrabold tracking-[-0.035em]"
            >
              <span className="block text-[clamp(2.35rem,8vw,4rem)] leading-[1.04] text-[#11141B]">
                {COMPANY_INFO.name}
              </span>
              <span className="mt-2 block text-[clamp(1.375rem,4.3vw,2.15rem)] font-bold leading-[1.18] tracking-[-0.025em] smt-slogan-gradient">
                {COMPANY_INFO.slogan}
              </span>
            </h1>

            <p className="smt-hero-enter-3 mt-5 max-w-[56ch] text-[16px] sm:text-[18px] leading-[1.65] text-[#4B5565]">
              Intelligent bus ticketing machines, timekeeping terminals, car
              parking ticketing systems, and versatile ticketing machines
              engineered for businesses, public institutions, and any occasion.
            </p>

            {/* Mobile-first full-width stacked CTAs */}
            <div className="smt-hero-enter-4 mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#services"
                className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#11141B] px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB]"
              >
                Explore Solutions
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-xl border border-[#D5DBE3] bg-white px-6 text-[15px] font-semibold text-[#11141B] transition-colors duration-150 hover:border-[#11141B]"
              >
                Request a Quote
              </a>
            </div>

            {/* Minimal executive client line */}
            <div className="smt-hero-enter-4 mt-9 sm:mt-10 border-t border-[#E2E6ED] pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E697A]">
                Selected Clients
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-2">
                {CLIENTS.map((client) => (
                  <a
                    key={client.id}
                    href="#clients"
                    className="text-sm font-semibold text-[#11141B] transition-colors hover:text-[#2563EB]"
                  >
                    {client.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sleek Hardware Showcase */}
          <div className="min-w-0 lg:col-span-6">
            <HeroHardwareShowcase />
          </div>
        </div>
      </div>

      {/* Crisp hairline divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#E2E6ED]"
      />
    </section>
  );
}
