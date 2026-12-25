import Image from "next/image";
import { BusFront, CarFront, Check, Clock, Ticket } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { ServiceInquiryButton } from "@/components/ServiceInquiryButton";
import { SERVICES, type ServiceId } from "@/lib/site-data";

function ServiceIcon({ id }: { id: ServiceId }) {
  switch (id) {
    case "bus-ticketing":
      return <BusFront className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />;
    case "time-keeping":
      return <Clock className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />;
    case "carpark":
      return <CarFront className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />;
    case "any-occasion":
      return <Ticket className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#FAFAFB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Solutions
          </p>
          <h2
            id="services-heading"
            className="mt-2.5 text-[clamp(1.75rem,4vw,2.625rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#11141B]"
          >
            Ticketing &amp; Terminal Systems
          </h2>
          <p className="mt-3.5 text-[16px] sm:text-[17px] leading-[1.65] text-[#4B5565]">
            Purpose-built machines engineered for fast operation, clear record
            accuracy, and demanding daily environments.
          </p>
        </SectionReveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, index) => (
            <SectionReveal
              key={service.id}
              delayMs={index * 55}
              className="h-full"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#11141B]/30 hover:shadow-[0_14px_30px_-24px_rgba(17,20,27,0.18)]">
                {/* Studio hardware visual frame */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E2E6ED] bg-[#F2F4F7]">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    unoptimized={service.imageSrc.endsWith(".svg")}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-lg border border-[#E2E6ED] bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#11141B]">
                    <span className="text-[#2563EB]">0{index + 1}</span>
                    <span className="h-3 w-px bg-[#D5DBE3]" aria-hidden="true" />
                    <span>{service.category}</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E6ED] bg-[#F2F4F7]">
                      <ServiceIcon id={service.id} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl sm:text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#11141B]">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#5E697A]">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 max-w-[60ch] text-[15px] sm:text-[16px] leading-[1.66] text-[#4B5565]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#1F2937]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#EFF6FF] text-[#2563EB]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="border-t border-[#E8ECF2] pt-4">
                      <p className="text-xs leading-relaxed text-[#5E697A]">
                        <span className="font-semibold uppercase tracking-wider text-[#4B5565]">
                          Applications:{" "}
                        </span>
                        {service.environments}
                      </p>
                      <ServiceInquiryButton serviceLabel={service.inquiryLabel} />
                    </div>
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
