import { ChevronDown } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { FAQS } from "@/lib/site-data";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E2E6ED] bg-[#FAFAFB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-2.5 text-[clamp(1.75rem,4vw,2.625rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#11141B]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3.5 text-[16px] sm:text-[17px] leading-[1.65] text-[#4B5565]">
            Quick answers about Smart Metro Tech ticketing machines,
            timekeeping terminals, valued clients, and support in Sri Lanka.
          </p>
        </SectionReveal>

        <SectionReveal delayMs={60} className="mt-10 space-y-3">
          {FAQS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-2xl border border-[#E2E6ED] bg-white transition-colors duration-150 open:border-[#11141B]/30 hover:border-[#BFC7D5]"
            >
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[16px] sm:text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#11141B]">
                  {item.question}
                </h3>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F2F4F7] text-[#11141B] transition-transform duration-200 group-open:rotate-180 group-open:bg-[#EFF6FF] group-open:text-[#2563EB]">
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </summary>
              <div className="border-t border-[#E8ECF2] px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                <p className="max-w-[65ch] text-[15px] sm:text-[16px] leading-[1.68] text-[#4B5565]">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
