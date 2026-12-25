import { Compass, Target } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { COMPANY_INFO } from "@/lib/site-data";

export function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      aria-labelledby="vision-mission-heading"
      className="bg-[#FAFAFB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Direction
          </p>
          <h2
            id="vision-mission-heading"
            className="mt-2.5 text-[clamp(1.75rem,4vw,2.625rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#11141B]"
          >
            Our Vision &amp; Mission
          </h2>
        </SectionReveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <SectionReveal className="h-full">
            <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white p-6 sm:p-8 lg:p-10 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#11141B]/25 hover:shadow-[0_14px_30px_-24px_rgba(17,20,27,0.18)]">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[#11141B]"
              />
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F7] text-[#11141B]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#11141B]">
                  Our Vision
                </h3>
              </div>
              <p className="mt-6 max-w-[58ch] text-[16px] sm:text-[18px] leading-[1.7] text-[#3B4657]">
                {COMPANY_INFO.vision}
              </p>
            </article>
          </SectionReveal>

          <SectionReveal delayMs={60} className="h-full">
            <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white p-6 sm:p-8 lg:p-10 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-[0_14px_30px_-24px_rgba(17,20,27,0.18)]">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[#2563EB]"
              />
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#11141B]">
                  Our Mission
                </h3>
              </div>
              <p className="mt-6 max-w-[58ch] text-[16px] sm:text-[18px] leading-[1.7] text-[#3B4657]">
                {COMPANY_INFO.mission}
              </p>
            </article>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
