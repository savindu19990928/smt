import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/lib/site-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY_INFO.name,
    short_name: COMPANY_INFO.name,
    description: COMPANY_INFO.seoDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFB",
    theme_color: "#11141B",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/logo-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
