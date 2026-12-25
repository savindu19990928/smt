import { AboutSection } from "@/components/AboutSection";
import { ClientsSection } from "@/components/ClientsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { KeyToSuccessSection } from "@/components/KeyToSuccessSection";
import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { VisionMissionSection } from "@/components/VisionMissionSection";
import { COMPANY_INFO, SERVICES, SITE_URL } from "@/lib/site-data";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_INFO.name,
      slogan: COMPANY_INFO.slogan,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.svg`,
      foundingDate: COMPANY_INFO.establishedIso,
      description: COMPANY_INFO.description,
      email: COMPANY_INFO.contact.infoEmail,
      telephone: COMPANY_INFO.contact.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${COMPANY_INFO.contact.streetLine1}, ${COMPANY_INFO.contact.streetLine2}`,
        addressLocality: COMPANY_INFO.contact.city,
        addressCountry: "LK",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: COMPANY_INFO.contact.phoneDisplay,
          email: COMPANY_INFO.contact.infoEmail,
          contactType: "sales",
          areaServed: "LK",
        },
        {
          "@type": "ContactPoint",
          telephone: COMPANY_INFO.contact.phoneDisplay,
          email: COMPANY_INFO.contact.supportEmail,
          contactType: "customer support",
          areaServed: "LK",
        },
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: COMPANY_INFO.name,
      url: SITE_URL,
      image: `${SITE_URL}/logo.svg`,
      telephone: COMPANY_INFO.contact.phoneDisplay,
      email: COMPANY_INFO.contact.infoEmail,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${COMPANY_INFO.contact.streetLine1}, ${COMPANY_INFO.contact.streetLine2}`,
        addressLocality: COMPANY_INFO.contact.city,
        addressCountry: "LK",
      },
    },
    ...SERVICES.map((service) => ({
      "@type": "Service",
      name: service.title,
      description: service.description,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: {
        "@type": "Country",
        name: "Sri Lanka",
      },
    })),
  ],
};

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#11141B] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="min-w-0">
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <VisionMissionSection />
        <KeyToSuccessSection />
        <ClientsSection />
        <ContactSection />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
