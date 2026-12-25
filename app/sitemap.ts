import type { MetadataRoute } from "next";
import { COMPANY_INFO, SITE_URL } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: COMPANY_INFO.lastModifiedIso,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
