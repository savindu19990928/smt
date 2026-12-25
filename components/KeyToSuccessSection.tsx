import {
  Award,
  Handshake,
  HeartHandshake,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { KEY_TO_SUCCESS, type SuccessPillar } from "@/lib/site-data";

function PillarIcon({ iconKey }: { iconKey: SuccessPillar["iconKey"] }) {
  switch (iconKey) {
    case "sparkles":
      return <Sparkles className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
    case "heart":
      return <HeartHandshake className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
    case "award":
      return <Award className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
    case "wallet":
      return <Wallet className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
    case "refresh":
      return <RefreshCw className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
    case "handshake":
      return <Handshake className="h-6 w-6 text-[#60A5FA]" aria-hidden="true" />;
  }
}

export function KeyToSuccessSection() {
  return (
    <section
      id="key-to-success"
      aria-labelledby="key-to-success-heading"
      className="relative overflow-hidden bg-[#11141B] py-16 sm:py-20 lg:py-24 text-white"
    >
      {/* Subtle static top radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(37,99,235,0.14),transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
            Operating Standards
          </p>
          <h2
            id="key-to-success-heading"
            className="mt-2.5 text-[clamp(1.75rem,4vw,2.625rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white"
          >
            Our Key to Success
          </h2>
          <p className="mt-3.5 text-[16px] sm:text-[17px] leading-[1.65] text-[#B4BECB]">
            Seven core principles behind every system we deliver and support.
          </p>
        </SectionReveal>

        {/* Orphan-free grid: 1 col mobile -> 2 col tablet (07 spans 2) -> 3 col desktop (07 spans 3) */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {KEY_TO_SUCCESS.map((pillar, index) => {
            if (pillar.featured) {
              return (
                <SectionReveal
                  key={pillar.index}
                  delayMs={Math.min(index * 45, 220)}
                  className="sm:col-span-2 lg:col-span-3"
                >
                  <article className="flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-[#262C3A] border-l-2 border-l-[#2563EB] bg-[#171B24] p-6 sm:p-8 transition-colors duration-150 hover:border-[#3B82F6]/45 hover:bg-[#1A1F2A]">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2B3345] bg-[#11141B]">
                      <PillarIcon iconKey={pillar.iconKey} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-bold tracking-[0.12em] text-[#60A5FA]">
                        {pillar.index}
                      </span>
                      <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 max-w-[68ch] text-[15px] sm:text-[16px] leading-relaxed text-[#B4BECB]">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </SectionReveal>
              );
            }

            return (
              <SectionReveal
                key={pillar.index}
                delayMs={Math.min(index * 45, 220)}
                className="h-full"
              >
                <article className="flex h-full flex-col rounded-2xl border border-[#262C3A] bg-[#171B24] p-6 transition-colors duration-150 hover:border-[#3B82F6]/45 hover:bg-[#1A1F2A]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2B3345] bg-[#11141B]">
                      <PillarIcon iconKey={pillar.iconKey} />
                    </div>
                    <span className="text-xs font-bold tracking-[0.12em] text-[#60A5FA]">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg sm:text-xl font-bold tracking-[-0.015em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#B4BECB]">
                    {pillar.description}
                  </p>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
