import { Calendar, Layers, MapPin, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SectionReveal } from "@/components/SectionReveal";
import { COMPANY_INFO, SERVICES } from "@/lib/site-data";

const PROFILE_FACTS = [
  {
    icon: Calendar,
    label: "Established",
    value: COMPANY_INFO.establishedDisplay,
  },
  {
    icon: MapPin,
    label: "Head Office",
    value: "Malay Street, Colombo 2",
  },
  {
    icon: Layers,
    label: "Core Solutions",
    value: `${SERVICES.length} Specialized Systems`,
  },
  {
    icon: ShieldCheck,
    label: "Sectors",
    value: "Public & Enterprise",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-[#E2E6ED] bg-[#F2F4F7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative Column */}
          <SectionReveal className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              About Us
            </p>
            <h2
              id="about-heading"
              className="mt-2.5 text-[clamp(1.75rem,4vw,2.625rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#11141B]"
            >
              Practical Technology Built for Operational Precision
            </h2>

            <div className="mt-6 space-y-4 max-w-[65ch] text-[16px] sm:text-[17px] leading-[1.7] text-[#3B4657]">
              {COMPANY_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </SectionReveal>

          {/* Sleek Matte Obsidian Executive Profile Card */}
          <SectionReveal delayMs={60} className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#262C3A] bg-[#11141B] p-6 sm:p-8 text-white">
              <div className="border-b border-[#262C3A] pb-6">
                <BrandLogo variant="dark" size="md" showTagline />
              </div>

              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PROFILE_FACTS.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="rounded-xl border border-[#262C3A] bg-[#171B24] p-4"
                    >
                      <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8A96A8]">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                        <span>{fact.label}</span>
                      </dt>
                      <dd className="mt-2 font-display text-[15px] font-bold leading-snug text-white">
                        {fact.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-6 border-l-2 border-[#2563EB] bg-[#171B24] py-3.5 pl-4 pr-4 rounded-r-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#60A5FA]">
                  Focus
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#B4BECB]">
                  Quality hardware, dependable customer service, and continuous
                  technological improvement.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
