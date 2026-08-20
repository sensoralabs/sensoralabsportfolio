export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  category: "app" | "web" | "ai" | "design";
  link?: string;
  featured?: boolean;
  playStore?: boolean;
  accent?: string;
  status?: "live" | "building";
};

export const apps: Project[] = [
  {
    id: "billtap",
    title: "Bill Tap: VAT Invoice & Bill",
    tagline: "Offline & Online VAT/GST Bill Generator",
    description:
      "A fully featured billing ecosystem supporting offline-first operations and cloud sync. Invoices are VAT/GST ready. Generates clean PDF invoices and exports professional Excel reports with daily, weekly, and monthly insights. Crafted with high-grade Flutter code design, Firebase back-end services, AdMob monetization, and secure Google Play Billing.",
    stack: ["Flutter", "Firebase", "AdMob", "Google Billing", "Excel Export"],
    category: "app",
    link: "https://play.google.com/store/apps/details?id=com.sensoralabs.billtap",
    playStore: true,
    featured: true,
  },
  {
    id: "aquaflow",
    title: "AquaFlow",
    tagline: "Water Management & AI Analytics Charts",
    description:
      "A smart utility application featuring high-fidelity Flutter UI and Firebase database syncing. Incorporates advanced AI Charts for real-time tracking, leak detection heuristics, and complex consumption analytics on daily, weekly, and monthly scales.",
    stack: ["Flutter", "Firebase", "AI Charts", "Dart SDK"],
    category: "app",
    link: "https://play.google.com/store/apps/details?id=com.sensoralabs.aquaflow",
    playStore: true,
    featured: true,
  },
  {
    id: "planora",
    title: "Planora: Tasks and Notes",
    tagline: "AI-Powered High-Fidelity Client App",
    description:
      "A flagship productivity and note-taking application designed with a massive design system and direct integration with future-proof AI services. Engineered inside Flutter for butter-smooth animations, local/cloud synchronization, and rich client-side workflow organization.",
    stack: ["Flutter", "AI Future Tech", "State Management", "Design System"],
    category: "app",
    link: "https://play.google.com/store/apps/details?id=com.planona.app",
    playStore: true,
  },
];

export const publicProjects: Project[] = [
  {
    id: "next-commerce",
    title: "Lumen Commerce",
    tagline: "Headless storefront on the edge",
    description:
      "A high-performance Next.js 15 storefront with server components, edge caching, and a content-driven catalog. Sub-100ms TTFB on the public surface.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Vercel Edge"],
    category: "web",
    featured: true,
  },
  {
    id: "agent-studio",
    title: "Agent Studio",
    tagline: "Composable AI agents with a ChatGPT-class UX",
    description:
      "A black-and-white, conversation-first interface for orchestrating multi-agent workflows. Streaming, tool-use, memory, and a developer console.",
    stack: ["Next.js", "OpenAI", "LangGraph", "Pinecone"],
    category: "ai",
    featured: true,
  },
  {
    id: "monochrome-ui",
    title: "Monochrome UI Kit",
    tagline: "ChatGPT-inspired design system in pure B/W",
    description:
      "A stripped-back, type-driven design language. Glass surfaces, hairline borders, and motion that whispers. The system that powers Agent Studio.",
    stack: ["Figma", "Design System", "Motion"],
    category: "design",
    featured: true,
  },
];

export const workingOn = [
  {
    id: "w-1",
    codename: "Project NORTH",
    blurb: "A Flutter-first productivity suite. Long-running. NDA.",
  },
  {
    id: "w-2",
    codename: "Project AURORA",
    blurb: "Next.js + AI for a US-based legaltech client. Stealth mode.",
  },
  {
    id: "w-3",
    codename: "Project FORGE",
    blurb: "Multi-agent backend. Internal tooling. Almost there.",
  },
];

export const clients = [
  {
    name: "Halcyon Living",
    country: "United States",
    work: "Mobile + Web",
  },
  {
    name: "Northwind Realty",
    country: "Canada",
    work: "Flutter App",
  },
  {
    name: "Kintsugi Studio",
    country: "United Kingdom",
    work: "AI Agent",
  },
  {
    name: "Meridian Health",
    country: "UAE",
    work: "Web Platform",
  },
  {
    name: "Atelier Vingt",
    country: "France",
    work: "Design System",
  },
];

export const stack = [
  "Flutter",
  "Firebase",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "OpenAI",
  "LangGraph",
  "Node.js",
  "PostgreSQL",
  "Figma",
  "Vercel",
  "Stripe",
];
