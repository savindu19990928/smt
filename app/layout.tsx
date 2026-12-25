import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { COMPANY_INFO, SITE_URL } from "@/lib/site-data";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const PAGE_TITLE =
  "Smart Metro Tech — Ticketing & Terminal Solutions Sri Lanka";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PAGE_TITLE,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description: COMPANY_INFO.seoDescription,
  applicationName: COMPANY_INFO.name,
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  keywords: [
    "Smart Metro Tech",
    "Smart Metro Tech Sri Lanka",
    "bus ticketing machines Sri Lanka",
    "electronic bus ticketing Colombo",
    "time keeping terminal Sri Lanka",
    "attendance terminal Colombo",
    "carpark ticketing system Sri Lanka",
    "car parking ticket machine Colombo",
    "ticketing machine for any occasion",
    "event ticketing machine Sri Lanka",
    "automated ticketing machines",
    "Colombo 2 ticketing solutions",
    "Employees Trust Fund ticketing",
    "Rathnapura Municipal Council ticketing",
  ],
  authors: [{ name: COMPANY_INFO.name, url: SITE_URL }],
  creator: COMPANY_INFO.name,
  publisher: COMPANY_INFO.name,
  alternates: {
    canonical: "/",
    languages: {
      "en-LK": "/",
      en: "/",
      "x-default": "/",
    },
  },
  appleWebApp: {
    capable: true,
    title: COMPANY_INFO.name,
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    title: PAGE_TITLE,
    description: COMPANY_INFO.seoDescription,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${COMPANY_INFO.name} — ${COMPANY_INFO.slogan}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: COMPANY_INFO.seoDescription,
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#FAFAFB",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FAFAFB] text-[#11141B] font-sans antialiased overflow-x-clip selection:bg-[#2563EB]/15 selection:text-[#11141B]">
        {children}
      </body>
    </html>
  );
}
