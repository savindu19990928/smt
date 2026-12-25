import type { MetadataRoute } from "next";
import { COMPANY_INFO, SERVICES, SITE_URL } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const rasterImages = SERVICES.filter((service) =>
    service.imageSrc.endsWith(".jpg"),
  ).map((service) => `${SITE_URL}${service.imageSrc}`);

  return [
    {
      url: SITE_URL,
      lastModified: COMPANY_INFO.lastModifiedIso,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          "en-LK": SITE_URL,
          en: SITE_URL,
        },
      },
      images: [`${SITE_URL}/opengraph-image`, ...rasterImages],
    },
  ];
}
