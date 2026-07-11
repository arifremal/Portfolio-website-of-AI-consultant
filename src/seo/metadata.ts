export const SITE_URL = "https://alishahroz.com";

export const defaultSeo = {
  title: "Ali Shahroz | Enterprise AI Strategy, AI Agents & Automation",
  description:
    "Ali Shahroz, Director of Operations at Global AI Group, focused on private AI, enterprise AI agents, intelligent operations and global growth.",
  ogImage: "/images/alishahroz-og-image.jpg",
  locale: "en_AU",
  siteName: "Ali Shahroz | Global AI Group",
  twitterSite: "@GlobalAIGroup",
} as const;

export const prerenderRoutes = [
  "/",
  "/vision",
  "/johanna",
  "/global-reach",
  "/insights",
  "/contact",
] as const;

export const sitemapRoutes = [...prerenderRoutes] as const;

export const pageSeo: Record<string, { title: string; description: string }> = {
  "/": {
    title: defaultSeo.title,
    description: defaultSeo.description,
  },
  "/vision": {
    title: "Vision | Ali Shahroz | Enterprise AI Strategy & Global Growth",
    description:
      "Ali Shahroz on enterprise AI strategy, digital transformation and a global growth mindset for organisations building with private intelligence.",
  },
  "/johanna": {
    title: "Johanna Private AI | Ali Shahroz | Enterprise AI Solutions",
    description:
      "Johanna is Global AI Group's private enterprise LLM — secure private AI for Australian organisations requiring data control, compliance and intelligent operations.",
  },
  "/global-reach": {
    title: "Global Reach | Ali Shahroz | Global AI Group Offices",
    description:
      "Explore Ali Shahroz's global reach through enterprise AI strategy, private intelligence, digital platforms and intelligent operations for international business growth.",
  },
  "/insights": {
    title: "Insights | Ali Shahroz | Private AI & Enterprise Leadership",
    description:
      "Perspectives on private AI, industry intelligence, intelligent operations and the architecture of modern leadership from Ali Shahroz.",
  },
  "/contact": {
    title: "Contact Ali Shahroz | Enterprise AI Strategy Consultation",
    description:
      "Contact Ali Shahroz, Director of Operations at Global AI Group, to discuss private AI, enterprise AI agents, intelligent operations and digital transformation.",
  },
};
