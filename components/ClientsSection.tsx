import { Building2, Landmark } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { CLIENTS } from "@/lib/site-data";

export function ClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="bg-[#FAFAFB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Clients
          </p>
          <h2
            id="clients-heading"
            className="mt-2.5 text-[clamp(1.75rem,4vw,2.625rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#11141B]"
          >
            Organizations We Serve
          </h2>
        </SectionReveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {CLIENTS.map((client, index) => (
            <SectionReveal
              key={client.id}
              delayMs={index * 60}
              className="h-full"
            >
              <article className="flex h-full flex-col rounded-2xl border border-[#E2E6ED] bg-white p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#11141B]/30 hover:shadow-[0_14px_30px_-24px_rgba(17,20,27,0.18)]">
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${client.iconKey === "landmark"
                      ? "bg-[#F2F4F7] text-[#11141B]"
                      : "bg-[#EFF6FF] text-[#2563EB]"
                      }`}
                  >
                    {client.iconKey === "landmark" ? (
                      <Landmark className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <Building2 className="h-6 w-6" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5E697A]">
                      {client.shortTag}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold leading-snug tracking-[-0.02em] text-[#11141B]">
                      {client.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#2563EB]">
                      {client.sector}
                    </p>
                  </div>
                </div>

                <p className="mt-5 max-w-[54ch] text-[15px] sm:text-[16px] leading-[1.66] text-[#4B5565]">
                  {client.summary}
                </p>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
