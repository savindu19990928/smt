import { AboutSection } from "@/components/AboutSection";
import { ClientsSection } from "@/components/ClientsSection";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { KeyToSuccessSection } from "@/components/KeyToSuccessSection";
import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { VisionMissionSection } from "@/components/VisionMissionSection";
import { COMPANY_INFO, FAQS, SERVICES, SITE_URL } from "@/lib/site-data";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: COMPANY_INFO.name,
      description: COMPANY_INFO.seoDescription,
      inLanguage: "en-LK",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Smart Metro Tech — Ticketing & Terminal Solutions Sri Lanka",
      description: COMPANY_INFO.seoDescription,
      inLanguage: "en-LK",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/#breadcrumb`,
      },
      datePublished: COMPANY_INFO.establishedIso,
      dateModified: COMPANY_INFO.lastModifiedIso,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#hero-heading", "#about-heading", "#faq-heading"],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_INFO.name,
      alternateName: "SMT",
      slogan: COMPANY_INFO.slogan,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.svg`,
        width: 296,
        height: 64,
      },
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
      areaServed: {
        "@type": "Country",
        name: "Sri Lanka",
      },
      knowsAbout: [
        "Bus Ticketing Systems",
        "Time Keeping Terminals",
        "Car Parking Ticketing Systems",
        "Event and Venue Ticketing Machines",
        "Automated Ticketing Hardware",
      ],
      hasOfferCatalog: {
        "@id": `${SITE_URL}/#catalog`,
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
      parentOrganization: {
        "@id": `${SITE_URL}/#organization`,
      },
      name: COMPANY_INFO.name,
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      telephone: COMPANY_INFO.contact.phoneDisplay,
      email: COMPANY_INFO.contact.infoEmail,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${COMPANY_INFO.contact.streetLine1}, ${COMPANY_INFO.contact.streetLine2}`,
        addressLocality: COMPANY_INFO.contact.city,
        addressCountry: "LK",
      },
      areaServed: {
        "@type": "Country",
        name: "Sri Lanka",
      },
    },
    {
      "@type": "OfferCatalog",
      "@id": `${SITE_URL}/#catalog`,
      name: "Smart Metro Tech Solutions",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Service",
        "@id": `${SITE_URL}/#${service.id}`,
        name: service.title,
        serviceType: service.category,
        description: service.description,
        image: `${SITE_URL}${service.imageSrc}`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: {
          "@type": "Country",
          name: "Sri Lanka",
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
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
        <FaqSection />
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
