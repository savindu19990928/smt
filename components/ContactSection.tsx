import { ExternalLink, Headphones, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { SectionReveal } from "@/components/SectionReveal";
import { COMPANY_INFO } from "@/lib/site-data";

export function ContactSection() {
  const { contact } = COMPANY_INFO;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#E2E6ED] bg-[#F2F4F7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2.5 text-[clamp(1.75rem,4vw,2.625rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#11141B]"
          >
            Get in Touch
          </h2>
          <p className="mt-3.5 text-[16px] sm:text-[17px] leading-[1.65] text-[#4B5565]">
            Contact our Colombo office for product quotations, system
            specifications, or customer support.
          </p>
        </SectionReveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Direct Mobile-First Contact Cards */}
          <SectionReveal className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="rounded-2xl border border-[#E2E6ED] bg-white p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F7] text-[#11141B]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5E697A]">
                      Office Address
                    </p>
                    <address className="mt-1 not-italic text-[16px] font-semibold leading-snug text-[#11141B]">
                      {contact.companyName}
                      <br />
                      {contact.streetLine1}
                      <br />
                      {contact.streetLine2}
                      <br />
                      {contact.city}
                    </address>
                  </div>
                </div>
                <CopyButton
                  value={`${contact.companyName}, ${contact.fullAddress}`}
                  label="office address"
                />
              </div>
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-2xl border border-[#E2E6ED] bg-white p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5E697A]">
                      Mobile
                    </p>
                    <a
                      href={contact.phoneHref}
                      className="mt-1 inline-flex min-h-[36px] items-center text-lg font-bold tracking-tight text-[#11141B] hover:text-[#2563EB]"
                    >
                      {contact.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#5E697A]">
                      Tap to call directly from mobile
                    </p>
                  </div>
                </div>
                <CopyButton value={contact.phoneDisplay} label="phone number" />
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E6ED] bg-white p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F7] text-[#11141B]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5E697A]">
                      General Inquiries
                    </p>
                    <a
                      href={contact.infoEmailHref}
                      className="mt-1 block break-all text-[15px] sm:text-[16px] font-bold text-[#11141B] hover:text-[#2563EB]"
                    >
                      {contact.infoEmail}
                    </a>
                  </div>
                </div>
                <CopyButton value={contact.infoEmail} label="info email" className="shrink-0" />
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E6ED] bg-white p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Headphones className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5E697A]">
                      Customer Support
                    </p>
                    <a
                      href={contact.supportEmailHref}
                      className="mt-1 block break-all text-[15px] sm:text-[16px] font-bold text-[#11141B] hover:text-[#2563EB]"
                    >
                      {contact.supportEmail}
                    </a>
                  </div>
                </div>
                <CopyButton value={contact.supportEmail} label="support email" className="shrink-0" />
              </div>
            </div>
          </SectionReveal>

          {/* Inquiry Form */}
          <SectionReveal delayMs={60} className="lg:col-span-7">
            <ContactForm />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
