export const site = {
  name: "Kova Studio",
  shortName: "Kova",
  email: "hello@kova.studio",
  location: "Helsinki, Finland",
  url: "https://kova-studio-design-agency.vercel.app",
  description:
    "Kova is an independent design studio building bold brand identities, digital products, and websites for ambitious teams.",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "Behance", href: "https://www.behance.net" },
  ],
} as const;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export const clients = ["Lumen", "Aster", "Orbit", "Marlow", "Northwind"] as const;

export const stats = [
  { value: "07", label: "Years independent" },
  { value: "120+", label: "Projects shipped" },
  { value: "14", label: "Design awards" },
  { value: "96%", label: "Client retention" },
] as const;

export type ServiceIcon = "brand" | "product" | "code" | "motion";

export type Service = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: ServiceIcon;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Brand Identity",
    description:
      "Strategy, naming, and visual systems that give your brand a clear point of view — and the confidence to use it.",
    tags: ["Strategy", "Naming", "Visual identity"],
    icon: "brand",
  },
  {
    number: "02",
    title: "Digital Products",
    description:
      "Research-led UI/UX for apps and platforms people actually enjoy using, from first wireframe to shipped design system.",
    tags: ["UX research", "UI design", "Design systems"],
    icon: "product",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Fast, accessible Next.js websites built to look sharp and perform even sharper — on every screen and connection.",
    tags: ["Next.js", "Headless CMS", "E-commerce"],
    icon: "code",
  },
  {
    number: "04",
    title: "Motion & Interaction",
    description:
      "Micro-interactions, motion systems, and launch films that bring interfaces to life without slowing them down.",
    tags: ["Motion design", "Prototyping", "3D"],
    icon: "motion",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  year: string;
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    slug: "lumen",
    title: "Lumen",
    category: "Brand identity & website",
    summary: "A luminous identity for a next-generation banking platform.",
    year: "2026",
    image: "/work/lumen.webp",
    alt: "Lumen brand artwork — glowing lime and teal rings on a dark background",
  },
  {
    slug: "aster",
    title: "Aster",
    category: "Packaging & art direction",
    summary: "Quiet, botanical packaging for a modern skincare ritual.",
    year: "2025",
    image: "/work/aster.webp",
    alt: "Aster packaging artwork — sage green arches and cream skincare bottles",
  },
  {
    slug: "orbit",
    title: "Orbit",
    category: "Product design & design system",
    summary: "A clear, confident interface for a fast-growing SaaS team.",
    year: "2026",
    image: "/work/orbit.webp",
    alt: "Orbit product artwork — a cobalt dashboard interface with lime accents",
  },
  {
    slug: "marlow",
    title: "Marlow",
    category: "Brand & e-commerce",
    summary: "Warm, typographic storytelling for a specialty coffee roaster.",
    year: "2025",
    image: "/work/marlow.webp",
    alt: "Marlow brand artwork — cream typography on a terracotta background",
  },
];

export const marqueeItems = [
  "Brand identity",
  "Digital products",
  "Web development",
  "Motion & interaction",
  "Art direction",
] as const;
