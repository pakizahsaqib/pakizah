export const siteConfig = {
  name: "Pakizah Saqib",
  title: "Pakizah Saqib — Software Engineer",
  description:
    "Full-stack software engineer building SaaS products, AI applications, and developer tools used by thousands of users in production.",
  url: "https://pakizahsaqib.com",
  email: "pakizahsaqib@gmail.com",
  role: "Software Engineer",
  tagline: "Full Stack Software Engineer",
  headline: "Your go-to engineer for production SaaS products",
  supporting:
    "Building SaaS platforms, Chrome extensions, AI-powered applications, and developer tools with clean, scalable architecture. From billing systems to dashboards — I ship software used by thousands of users.",
  links: {
    github: "https://github.com/pakizahsaqib",
    linkedin: "https://linkedin.com/in/pakizahsaqib",
    email: "mailto:pakizahsaqib@gmail.com",
    resume:
      "https://docs.google.com/document/d/1KxUyZsQlkaskCpvMk_tSjSbJ8YS7G5t2/view?usp=sharing",
  },
  nav: [
    { label: "Portfolio", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "FAQs", href: "#faq" },
  ],
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Supabase",
    "Stripe",
    "OpenRouter",
    "AdminJS",
  ],
} as const;

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  href: string;
  previewUrl?: string;
  stack: readonly string[];
  category: string;
  impact?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "wawcd",
    name: "WAWCD",
    tagline: "Chrome extension · 25,000+ users",
    description:
      "Production Chrome extension and SaaS platform — customer dashboard, Stripe billing, admin portal, Google integrations, OpenRouter AI, and extension-side features shipped end-to-end.",
    href: "https://my.wawcd.com/dashboard",
    previewUrl: "https://my.wawcd.com/dashboard",
    stack: ["Chrome Extension", "Next.js", "NestJS", "PostgreSQL"],
    category: "Extension & SaaS",
    featured: true,
  },
  {
    id: "syncport",
    name: "SyncPort",
    tagline: "JSON → CRM pipelines",
    description:
      "IDE-style playground to transform, validate, and export payloads to HubSpot, Airtable, CSV, and Sheets.",
    href: "https://syncport.vercel.app/",
    previewUrl: "https://syncport.vercel.app/",
    stack: ["Next.js", "TypeScript", "TurboRepo"],
    category: "Dev Tool",
  },
  {
    id: "errmate",
    name: "ErrMate",
    tagline: "AI error intelligence",
    description:
      "Turns stack traces into plain-English explanations, root cause analysis, and fixes with tiered Stripe billing.",
    href: "https://errmate.vercel.app/",
    previewUrl: "https://errmate.vercel.app/",
    stack: ["Next.js", "NestJS", "Supabase", "Stripe"],
    category: "AI SaaS",
  },
  {
    id: "groovify",
    name: "Groovify",
    tagline: "Music platform · Full stack",
    description:
      "Spotify-inspired music app with playback UX, user auth, and a Node.js API backed by PostgreSQL — built with React on the frontend.",
    href: "https://github.com/pakizahsaqib",
    stack: ["React", "Node.js", "PostgreSQL"],
    category: "Full Stack",
  },
];

export const wawcdDetail = {
  headline: "25,000+ users · Chrome extension & SaaS",
  description:
    "Contributed across the Chrome extension, website, dashboard, backend, admin portal, database architecture, Stripe billing, Google integrations, and OpenRouter AI.",
  areas: [
    "Chrome Extension",
    "Website",
    "Dashboard",
    "Backend",
    "Admin Portal",
    "Stripe Billing",
    "OpenRouter AI",
  ],
} as const;

export const aboutContent = {
  title: "Software engineer who ships real software",
  paragraphs: [
    "I'm Pakizah Saqib, a full-stack software engineer who builds SaaS products, Chrome extensions, AI applications, and developer tools — not portfolio demos.",
    "I thrive on solving business problems: shipping features that scale, designing systems that last, and owning work from database architecture to customer-facing UI — including extension development with Manifest V3, content scripts, and background services.",
    "My experience includes production platforms used by thousands of users, payment systems with Stripe, and AI integrations with OpenRouter.",
  ],
} as const;

export const testimonials = [
  {
    quote:
      "Pakizah delivered production-ready features across our entire stack — dashboard, billing, and AI integrations. Strong ownership, clear communication, and real impact at scale.",
    initials: "PL",
    name: "Product Lead",
    role: "SaaS Platform · 25K+ users",
  },
  {
    quote:
      "A rare engineer who thinks in products, not tickets. She shipped full-stack work end-to-end with attention to performance, UX, and long-term architecture.",
    initials: "EM",
    name: "Engineering Manager",
    role: "B2B Software",
  },
] as const;

export const faqItems = [
  {
    question: "What kind of products do you build?",
    answer:
      "I build SaaS applications, Chrome extensions, AI-powered platforms, developer tools, and production full-stack systems — typically with Next.js, NestJS, PostgreSQL, Stripe, and modern cloud services.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "Next.js, React, TypeScript, NestJS, PostgreSQL, Supabase, Stripe, OpenRouter, AdminJS, and MERN-stack architectures. I focus on shipping production software, not tool lists.",
  },
  {
    question: "Tell me about your experience at scale.",
    answer:
      "At WAWCD, I contributed to a Chrome extension and SaaS platform serving 25,000+ users globally — across the extension, website, dashboard, backend, admin portal, billing, and AI integrations.",
  },
  {
    question: "Are you open to new opportunities?",
    answer:
      "Yes. I'm open to roles with teams building SaaS products, AI platforms, and developer tools. Reach out via email or LinkedIn and I'll respond promptly.",
  },
  {
    question: "How do you approach building production systems?",
    answer:
      "Business-first engineering: understand the problem, design for scale, ship iteratively, and own quality from database schema to user-facing UI. I prioritize maintainability and real user impact.",
  },
  {
    question: "Can you work across the full stack?",
    answer:
      "Absolutely. My work spans frontend, backend APIs, database design, Chrome extension development, payment flows, third-party integrations, and admin tooling — end to end.",
  },
] as const;
