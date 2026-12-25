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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY_INFO.name} — ${COMPANY_INFO.slogan}`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description: COMPANY_INFO.description,
  applicationName: COMPANY_INFO.name,
  keywords: [
    "Smart Metro Tech",
    "bus ticketing machines Sri Lanka",
    "time keeping terminal Sri Lanka",
    "carpark ticketing system",
    "car parking ticket machine Colombo",
    "ticketing machine for any occasion",
    "automated ticketing machines",
    "Colombo 2 ticketing solutions",
    "public institution ticketing Sri Lanka",
  ],
  authors: [{ name: COMPANY_INFO.name, url: SITE_URL }],
  creator: COMPANY_INFO.name,
  publisher: COMPANY_INFO.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    title: `${COMPANY_INFO.name} — ${COMPANY_INFO.slogan}`,
    description: COMPANY_INFO.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_INFO.name} — ${COMPANY_INFO.slogan}`,
    description: COMPANY_INFO.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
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
