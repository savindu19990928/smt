export const SITE_URL = "https://smartmetrotech.lk";

export const COMPANY_INFO = {
  name: "Smart Metro Tech",
  slogan: "Where Innovation Defies Limits",
  establishedDisplay: "18th March 2021",
  establishedShort: "18 March 2021",
  establishedIso: "2021-03-18",
  copyrightYear: "2026",
  lastModifiedIso: "2026-12-25",
  description:
    "Established on 18th March 2021 in Colombo 2, Smart Metro Tech provides intelligent bus ticketing systems, timekeeping terminals, car parking ticketing systems, and versatile ticketing machines designed for any occasion.",
  seoDescription:
    "Smart Metro Tech Colombo delivers bus ticketing, timekeeping terminals, carpark systems & versatile ticketing machines in Sri Lanka. Contact +94 71 329 0286.",
  vision:
    "To become a leading provider of innovative ticketing, timekeeping and automated management solutions, transforming the way businesses and public institutions operate through reliable, intelligent and efficient technology.",
  mission:
    "To deliver reliable, user-friendly and cost-effective ticketing and terminal solutions that simplify daily operations, improve productivity and empower organizations to achieve greater operational efficiency through modern technology and dedicated customer support.",
  aboutParagraphs: [
    "Established on 18th March 2021, Smart Metro Tech is a technology solutions provider specializing in intelligent ticketing systems, timekeeping terminals, car parking ticketing systems and versatile ticketing machines designed for any occasion.",
    "We are dedicated to helping businesses, government institutions and organizations simplify their operations through practical, reliable and innovative technology. Our solutions are designed to enhance operational accuracy, reduce manual processes and improve the overall customer experience.",
    "Our valued clients include the Employees’ Trust Fund (ETF) and Rathnapura Municipal Council.",
    "At Smart Metro Tech, we are committed to building long-term relationships through quality products, dependable customer service and continuous technological improvement.",
  ],
  contact: {
    companyName: "Smart Metro Tech",
    streetLine1: "No 40/2/10",
    streetLine2: "Malay Street",
    city: "Colombo 2",
    country: "Sri Lanka",
    fullAddress: "No 40/2/10, Malay Street, Colombo 2",
    phoneDisplay: "+94 71 329 0286",
    phoneHref: "tel:+94713290286",
    infoEmail: "info@smartmetrotech.lk",
    infoEmailHref: "mailto:info@smartmetrotech.lk",
    supportEmail: "support@smartmetrotech.lk",
    supportEmailHref: "mailto:support@smartmetrotech.lk",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=No+40%2F2%2F10+Malay+Street+Colombo+2+Sri+Lanka",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Solutions", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Vision & Mission", href: "#vision-mission" },
  { label: "Key to Success", href: "#key-to-success" },
  { label: "Clients", href: "#clients" },
  { label: "FAQ", href: "#faq" },
];

export type ServiceId =
  | "bus-ticketing"
  | "time-keeping"
  | "carpark"
  | "any-occasion";

export interface ServiceItem {
  id: ServiceId;
  shortTitle: string;
  title: string;
  inquiryLabel: InquiryOption;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  environments: string;
  imageSrc: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "bus-ticketing",
    shortTitle: "Bus Ticketing",
    title: "Bus Ticketing",
    inquiryLabel: "Bus Ticketing",
    category: "Transit Hardware",
    tagline: "Fast, dependable fare machines built for daily passenger routes",
    description:
      "Practical handheld and onboard bus ticketing machines that simplify ticket issuing, minimize manual fare errors, and keep passenger boarding smooth from depot to destination.",
    highlights: [
      "Fast printed thermal tickets",
      "Simple route & stage selection",
      "Reliable daily trip records",
    ],
    environments: "Public & private bus fleets, intercity corridors, transit depots",
    imageSrc: "/images/service-bus-ticketing.jpg",
    imageAlt:
      "Modern handheld electronic bus ticketing machine with thermal ticket stub",
  },
  {
    id: "time-keeping",
    shortTitle: "Time Keeping",
    title: "Time Keeping Terminal",
    inquiryLabel: "Time Keeping Terminal",
    category: "Workplace Terminals",
    tagline: "Accurate attendance and shift terminals for modern organizations",
    description:
      "Easy-to-use wall-mounted timekeeping terminals that replace manual sign-in books, keep daily attendance records accurate, and support smooth workforce administration.",
    highlights: [
      "Effortless staff check-in & out",
      "Clear, dependable attendance logs",
      "Low-maintenance daily operation",
    ],
    environments: "Government institutions, offices, municipal departments, enterprises",
    imageSrc: "/images/service-time-keeping.svg",
    imageAlt:
      "Wall-mounted smart timekeeping attendance terminal in a bright modern office",
  },
  {
    id: "carpark",
    shortTitle: "Carpark",
    title: "Carpark",
    inquiryLabel: "Carpark",
    category: "Parking Systems",
    tagline: "Organized entry, exit, and ticket control for busy parking sites",
    description:
      "Automated car parking ticketing machines and barrier lane solutions designed to improve vehicle flow, track entry and exit accurately, and enhance visitor convenience.",
    highlights: [
      "Time-stamped entry & exit tickets",
      "Accurate fee & duration control",
      "Smoother gate traffic flow",
    ],
    environments: "Municipal car parks, commercial complexes, hospitals, public venues",
    imageSrc: "/images/service-carpark.jpg",
    imageAlt:
      "Modern smart car parking ticket dispenser beside an automated barrier gate",
  },
  {
    id: "any-occasion",
    shortTitle: "Any Occasion",
    title: "A Ticketing Machine for Any Occasion",
    inquiryLabel: "A Ticketing Machine for Any Occasion",
    category: "Versatile Equipment",
    tagline: "Adaptable ticketing machines ready for events, counters, and venues",
    description:
      "Flexible countertop and portable ticketing machines built to handle exhibitions, public gatherings, institutional queues, and custom ticketing needs wherever structured access matters.",
    highlights: [
      "Custom ticket & pass formats",
      "Easy setup for any venue",
      "Dependable everyday performance",
    ],
    environments: "Exhibitions, festivals, municipal counters, gated attractions & events",
    imageSrc: "/images/service-any-occasion.jpg",
    imageAlt:
      "Versatile modern countertop smart ticketing machine issuing a visitor pass",
  },
];

export interface SuccessPillar {
  index: string;
  title: string;
  description: string;
  iconKey:
    | "sparkles"
    | "shield"
    | "heart"
    | "award"
    | "wallet"
    | "refresh"
    | "handshake";
  featured?: boolean;
}

export const KEY_TO_SUCCESS: SuccessPillar[] = [
  {
    index: "01",
    title: "Innovation",
    description:
      "Embracing modern technology to solve real-world operational challenges.",
    iconKey: "sparkles",
  },
  {
    index: "02",
    title: "Reliability",
    description: "Providing dependable and efficient technology solutions.",
    iconKey: "shield",
  },
  {
    index: "03",
    title: "Customer Satisfaction",
    description:
      "Understanding customer requirements and delivering tailored solutions.",
    iconKey: "heart",
  },
  {
    index: "04",
    title: "Quality and Excellence",
    description:
      "Maintaining high standards across our products and services.",
    iconKey: "award",
  },
  {
    index: "05",
    title: "Affordability",
    description:
      "Delivering cost-effective solutions without compromising quality.",
    iconKey: "wallet",
  },
  {
    index: "06",
    title: "Continuous Improvement",
    description:
      "Adapting to evolving technologies and industry requirements.",
    iconKey: "refresh",
  },
  {
    index: "07",
    title: "Trust and Integrity",
    description:
      "Building lasting professional relationships through transparency and commitment.",
    iconKey: "handshake",
    featured: true,
  },
];

export interface ClientItem {
  id: string;
  name: string;
  shortTag: string;
  sector: string;
  summary: string;
  iconKey: "landmark" | "building";
}

export const CLIENTS: ClientItem[] = [
  {
    id: "etf",
    name: "Employees’ Trust Fund",
    shortTag: "ETF · Sri Lanka",
    sector: "Public Statutory Institution",
    summary:
      "Serving institutional operations with dependable, accurate, and user-friendly ticketing and terminal equipment backed by responsive local support.",
    iconKey: "landmark",
  },
  {
    id: "rathnapura-mc",
    name: "Rathnapura Municipal Council",
    shortTag: "Local Government Authority",
    sector: "Municipal Public Administration",
    summary:
      "Supporting municipal service delivery through practical ticketing and management machines designed for reliable day-to-day public use.",
    iconKey: "building",
  },
];

export const INQUIRY_OPTIONS = [
  "Bus Ticketing",
  "Time Keeping Terminal",
  "Carpark",
  "A Ticketing Machine for Any Occasion",
  "Technical Support",
  "General Inquiry",
] as const;

export type InquiryOption = (typeof INQUIRY_OPTIONS)[number];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question:
      "What ticketing and terminal solutions does Smart Metro Tech provide?",
    answer:
      "Smart Metro Tech provides four core solutions in Sri Lanka: bus ticketing machines, timekeeping terminals, car parking ticketing systems, and versatile ticketing machines designed for any occasion.",
  },
  {
    question:
      "When was Smart Metro Tech established and where is the office located?",
    answer:
      "Smart Metro Tech was established on 18th March 2021. Our office is located at No 40/2/10, Malay Street, Colombo 2, Sri Lanka.",
  },
  {
    question:
      "Which public institutions and organizations use Smart Metro Tech?",
    answer:
      "Smart Metro Tech’s valued clients include the Employees’ Trust Fund (ETF) and Rathnapura Municipal Council, along with businesses and organizations seeking dependable ticketing and timekeeping solutions.",
  },
  {
    question:
      "Can Smart Metro Tech provide a ticketing machine for events or custom occasions?",
    answer:
      "Yes. Smart Metro Tech supplies versatile ticketing machines designed for any occasion, adaptable for exhibitions, festivals, municipal counters, gated venues, and other structured ticketing requirements.",
  },
  {
    question:
      "What sets Smart Metro Tech apart from other ticketing and terminal providers?",
    answer:
      "Smart Metro Tech is guided by seven core principles: Innovation, Reliability, Customer Satisfaction, Quality and Excellence, Affordability, Continuous Improvement, and Trust and Integrity—backed by dedicated customer support.",
  },
  {
    question:
      "How can organizations request a quote or reach Smart Metro Tech customer support?",
    answer:
      "Call +94 71 329 0286, email info@smartmetrotech.lk for quotations and general inquiries, email support@smartmetrotech.lk for customer support, or visit No 40/2/10, Malay Street, Colombo 2.",
  },
];
