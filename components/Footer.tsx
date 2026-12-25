import { Headphones, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { COMPANY_INFO, NAV_ITEMS, SERVICES } from "@/lib/site-data";

export function Footer() {
  const { contact } = COMPANY_INFO;

  return (
    <footer className="bg-[#11141B] text-[#B4BECB] border-t border-[#232936]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a href="#top" aria-label="Smart Metro Tech — Back to top" className="inline-flex">
              <BrandLogo variant="dark" size="md" showTagline />
            </a>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-[#9CA8B8]">
              Established on {COMPANY_INFO.establishedDisplay}. Delivering
              intelligent ticketing systems, timekeeping terminals, and car
              parking solutions across Sri Lanka.
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-[#B4BECB] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
              Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="inline-flex min-h-[32px] items-center text-[#B4BECB] transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#B4BECB]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <address className="not-italic leading-snug">
                  {contact.companyName}
                  <br />
                  {contact.streetLine1}, {contact.streetLine2}
                  <br />
                  {contact.city}
                </address>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <a
                  href={contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <a
                  href={contact.infoEmailHref}
                  className="break-all hover:text-white transition-colors"
                >
                  {contact.infoEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Headphones className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <a
                  href={contact.supportEmailHref}
                  className="break-all hover:text-white transition-colors"
                >
                  {contact.supportEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#232936] pt-6 text-xs text-[#8A96A8]">
          <p>
            © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="font-medium text-[#B4BECB]">
            {COMPANY_INFO.slogan}
          </p>
        </div>
      </div>
    </footer>
  );
}
