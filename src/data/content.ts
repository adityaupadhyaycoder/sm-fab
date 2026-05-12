import type {
  NavItem,
  ProcessStep,
  Project,
  Service,
  Testimonial,
  TrustMetric,
} from "@/types/content";

export const COMPANY_NAME = "S Moat Fabrications";
export const PHONE_DISPLAY = "01945 700061";
export const PHONE_HREF = "tel:+441945700061";
export const EMAIL = "smoatfabricationsltd@gmail.com";
export const SERVICE_AREA = "Serving Manchester, Cheshire, and the wider North West";
export const INSTAGRAM_URL = "https://www.instagram.com";
export const INSTAGRAM_HANDLE = "@smoatfabrications";
export const WHATSAPP_URL = "https://wa.me/441945700061";
export const WHATSAPP_DISPLAY = "+44 1945 700061";

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const TRUST_METRICS: TrustMetric[] = [
  { label: "Years Trading", value: "20+" },
  { label: "Projects Delivered", value: "500+" },
  { label: "Sectors Served", value: "5" },
  { label: "Response Time", value: "< 4 Hours" },
];

export const SERVICES: Service[] = [
  {
    title: "Structural Steel Fabrication",
    description:
      "Fabrication and installation support for commercial and industrial steelwork built to project tolerances.",
    href: "#quote",
    image: "/project-01.png",
    imageAlt: "Structural steel beams and framework prepared for installation",
  },
  {
    title: "On-Site Welding",
    description:
      "Rapid-response repair and welding for operational sites where downtime and safety are critical.",
    href: "#quote",
    image: "/project-02.png",
    imageAlt: "Welder performing on-site fabrication work with active sparks",
  },
  {
    title: "Custom Metalwork",
    description:
      "Bespoke stairs, gates, railings, and fabricated components for builders, developers, and facilities teams.",
    href: "#quote",
    image: "/project-03.png",
    imageAlt: "Precision-crafted custom metal component in a workshop",
  },
  {
    title: "Industrial Repairs",
    description:
      "Replacement and reinforcement work for worn, failed, or damaged steel components in heavy-use environments.",
    href: "#quote",
    image: "/project-04.png",
    imageAlt: "Industrial machinery component undergoing repair and restoration",
  },
  {
    title: "Fabrication Drawings Support",
    description:
      "Practical pre-fabrication review to align technical requirements, lead times, and delivery expectations.",
    href: "#quote",
    image: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Engineer reviewing fabrication drawings and CAD models on screen",
  },
  {
    title: "Machining and Finishing",
    description:
      "High-accuracy machining followed by finishing treatments to improve fit, performance, and long-term durability.",
    href: "#quote",
    image: "https://images.unsplash.com/photo-1565071559227-20ab25b7685e?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "CNC machining tool finishing a metal workpiece",
  },
];

export const PROJECTS: Project[] = [
  {
    image: "/project-01.png",
    alt: "Industrial steel framework installation",
    category: "Structural",
    description: "Steel frame package delivered for a multi-unit commercial development.",
  },
  {
    image: "/project-02.png",
    alt: "On-site welding in a manufacturing environment",
    category: "On-Site",
    description: "Emergency weld repair completed during production shutdown window.",
  },
  {
    image: "/project-03.png",
    alt: "Fabricated metal stair and handrail",
    category: "Commercial",
    description: "Custom staircase and handrail set manufactured and installed to spec.",
  },
  {
    image: "/project-04.png",
    alt: "Fabrication workshop with steel materials",
    category: "Industrial",
    description: "High-volume fabrication run for recurring maintenance contracts.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "S Moat handled a difficult structural package and kept to the agreed delivery dates without excuses.",
    name: "Daniel Brooks",
    role: "Project Manager",
    company: "Westline Construction",
    avatar: "/reviewer-1.svg",
  },
  {
    quote:
      "Their on-site welding team responded quickly and prevented costly downtime on our production line.",
    name: "Hassan Ali",
    role: "Maintenance Lead",
    company: "NorthEdge Manufacturing",
    avatar: "/reviewer-2.svg",
  },
  {
    quote:
      "Clear communication, practical advice, and quality workmanship throughout our refurb project.",
    name: "Noel Jensen",
    role: "Facilities Director",
    company: "Crest Property Services",
    avatar: "/reviewer-3.svg",
  },
  {
    quote:
      "From first call to final install, timelines were realistic and the finish quality was consistently strong.",
    name: "Jorge Martinez",
    role: "Site Supervisor",
    company: "Delta Build Group",
    avatar: "/reviewer-4.svg",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Initial Enquiry",
    description: "Share your scope, location, and timeline. We confirm fit and next steps quickly.",
  },
  {
    title: "Site Visit or Review",
    description: "We review drawings or site conditions to define practical fabrication requirements.",
  },
  {
    title: "Fabrication and Delivery",
    description: "Work is fabricated to agreed tolerances with clear communication on lead time.",
  },
  {
    title: "Installation and Handover",
    description: "On-site support and final sign-off to ensure the package is completed correctly.",
  },
  {
    title: "Aftercare and Optimisation",
    description: "We stay available for adjustments, additional scope, and ongoing support as your project evolves.",
  },
];
