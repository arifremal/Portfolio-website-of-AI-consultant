import { images } from "./images";

export const hero = {
  eyebrow: "Global AI Group",
  title: "Building the Next Era of Business with AI",
  description:
    "I'm Ali Shahroz, Founder of Global AI Group. I help large organisations adopt AI that's practical, trusted, and built for real operations.",
  ctaPrimary: "Start Your AI Journey",
  ctaSecondary: "Learn About Me",
};

export const companies = [
  {
    name: "Global AI Group",
    description:
      "AI Automation & AI Agents in Perth. Enterprise-ready AI solutions that help organisations adopt AI with confidence - secure, scalable, and commercially valuable.",
    url: "https://globalaigroup.com.au/",
    accentColor: "#056FEB",
  },
  {
    name: "Perfect Web Solution",
    description:
      "AI Automation & Digital Solutions in Perth. Smart automation, web development, graphic design, SEO, and social media - built to grow your brand.",
    url: "https://perfectwebsolution.com.au/",
    accentColor: "#FE7F38",
  },
];

export const howItWorksSection = {
  title: "A Clear Path from Idea to Adoption",
  subtitle: "A structured journey from exploration to enterprise-wide adoption.",
};

export const processSteps = [
  {
    num: "01",
    title: "Align the Vision",
    desc: "Share your goals, workflows and priorities — we define what success looks like for your organisation.",
    image: "/images/process/alishahroz-ai-process-discovery.webp",
  },
  {
    num: "02",
    title: "Design the Blueprint",
    desc: "We build a practical AI roadmap tailored to your teams, systems and compliance requirements.",
    image: "/images/process/alishahroz-ai-process-design.webp",
  },
  {
    num: "03",
    title: "Deploy AI Assistants",
    desc: "Our team rolls out private AI capability step by step — integrated, governed and ready to use.",
    image: "/images/process/alishahroz-ai-process-deploy.webp",
  },
  {
    num: "04",
    title: "Improve and Scale",
    desc: "Refine performance, expand use cases and grow AI capability as your organisation evolves.",
    image: "/images/process/alishahroz-ai-process-scale.webp",
  },
];

export const outcomesSection = {
  eyebrow: "Real Business Outcomes",
  title: "Intelligent Operations for Scalable Growth",
  description: "We focus on measurable results that matter to your business.",
  image: "/images/alishahroz-outcomes-hero.webp",
  stats: [
    { value: "13B+", label: "Private LLM Parameters" },
    { value: "6", label: "Global Office Locations" },
    { value: "80/20", label: "AI + Human Execution" },
  ],
  cards: [
    {
      title: "Faster Customer Response",
      description:
        "AI agents handle enquiries, follow-ups and service requests around the clock — so customers get answers faster and teams stay focused on high-value work.",
      href: "/contact",
      variant: "primary" as const,
    },
    {
      title: "Operational Efficiency",
      description:
        "Automate repetitive workflows, improve internal communication and deliver consistent daily execution across departments.",
      href: "/contact",
      variant: "surface" as const,
    },
    {
      title: "Intelligence at Scale",
      description:
        "Give your organisation enhanced knowledge access and data-driven decision making — with private AI that learns your business context and grows with you.",
      href: "/johanna",
      variant: "wide" as const,
    },
  ],
};

export const outcomes = [
  "Faster customer response times",
  "Improved operational efficiency",
  "Better internal communication",
  "Consistent daily execution",
  "Enhanced knowledge access",
  "Data-driven decision making",
];

export const humanAiModel = {
  title: "AI Speed. Human Control. Full Accountability.",
  subtitle: "Specialised human expertise meets AI operational agents for faster, safer, scalable outcomes.",
  ratio: "80% AI. 20% Human.",
  howItWorks: [
    "15 to 20 domain specialists guide strategy and governance",
    "80% operational execution handled by AI agents for business",
    "20% human validation, approvals, and final control",
  ],
  benefits: [
    "Faster response cycles",
    "Improved client experience",
    "Reduced operational friction",
  ],
  tagline: "AI increases speed. Humans ensure accountability.",
  stats: [
    { value: "80%", label: "AI Execution" },
    { value: "20%", label: "Human Oversight" },
  ],
};

export const infrastructure = {
  eyebrow: "Infrastructure",
  title: "Built for Controlled Environments",
  description:
    "Our infrastructure is designed from the ground up to keep your AI operations secure, private, and compliant.",
  features: [
    "Private model deployment",
    "Air-gapped option",
    "Onshore data",
    "Full governance layer",
  ],
  image: images.enterpriseArchitecture,
};

export const agentCategories = [
  {
    id: "sales",
    label: "Sales AI",
    agents: [
      {
        title: "Data Reactivation AI Agent",
        bullets: ["Reactivation sequences", "Personalised outreach", "Lead warming"],
        image: "/images/alishahroz-sales-ai-data-reactivation.png",
        imageAlt: "Sales AI agent reviewing a lead re-engagement dashboard with campaign performance",
      },
      {
        title: "AI Sales Agent",
        bullets: ["Cold & warm follow ups", "Objection handling", "Pipeline nurturing"],
        image: "/images/alishahroz-sales-ai-pipeline-followups.png",
        imageAlt: "Sales team reviewing an AI sales pipeline with follow-ups and objection handling",
      },
      {
        title: "Client Intake AI Agent",
        bullets: ["Form data collection", "Lead qualification", "Document gathering"],
        image: "/images/alishahroz-sales-ai-client-intake.png",
        imageAlt: "Client intake AI agent capturing lead qualification details on a tablet form",
      },
    ],
  },
  {
    id: "operations",
    label: "Operations AI",
    agents: [
      {
        title: "Operations Coordinator AI Agent",
        bullets: ["Task routing & workflows", "Status updates & nudges", "Cross-team coordination"],
        image: "/images/alishahroz-operations-ai-coordinator.png",
        imageAlt: "Operations AI agent coordinating task routing and cross-team workflows",
      },
      {
        title: "Service Desk AI Agent",
        bullets: ["Triage and ticket creation", "Knowledge-base answers", "Escalation to humans"],
        image: "/images/alishahroz-operations-ai-service-desk.png",
        imageAlt: "Service desk AI agent triaging support tickets with knowledge-base answers",
      },
      {
        title: "Reporting & Insights AI Agent",
        bullets: ["Automated reporting packs", "KPI tracking dashboards", "Anomaly alerts"],
        image: "/images/alishahroz-operations-ai-reporting-insights.png",
        imageAlt: "Operations AI agent monitoring KPI dashboards and automated reporting insights",
      },
    ],
  },
  {
    id: "finance",
    label: "Finance AI",
    agents: [
      {
        title: "Accounts Payable AI Agent",
        bullets: ["Invoice intake & matching", "Approvals workflow support", "Payment status updates"],
        image: "/images/alishahroz-finance-ai-accounts-payable.png",
        imageAlt: "Finance AI agent processing invoice intake, matching and approval workflows",
      },
      {
        title: "Revenue Ops AI Agent",
        bullets: ["Pipeline quality checks", "Revenue forecast support", "Deal health monitoring"],
        image: "/images/alishahroz-finance-ai-revenue-ops.png",
        imageAlt: "Finance AI agent supporting revenue forecasting and deal health analytics",
      },
      {
        title: "Compliance & Controls AI Agent",
        bullets: ["Policy-aware checks", "Audit trail preparation", "Exception flagging"],
        image: "/images/alishahroz-finance-ai-compliance-controls.png",
        imageAlt: "Compliance AI agent reviewing policy checks, audit trails and exception flags",
      },
    ],
  },
];

export const caseStudies = [
  {
    industry: "Construction Firm",
    result: "60% reduction in document search time",
    image: images.constructionCaseStudy,
    imageAlt: "Construction firm adopting enterprise AI for project documentation",
  },
  {
    industry: "Insurance Provider",
    result: "Response times: 4 hours to 10 minutes",
    image: images.boardroomReviewing,
    imageAlt: "Insurance executives reviewing AI automation outcomes",
  },
];

export const industries = [
  "Government & Public Sector",
  "Finance & Insurance",
  "Construction & Infrastructure",
  "Healthcare & Aged Care",
  "Mining & Energy",
  "Large Retail & Logistics",
];

export const about = {
  eyebrow: "About",
  title: "Ali Shahroz",
  role: "Founder at Global AI Group",
  paragraphs: [
    "I focus on creating AI systems that feel human-friendly, business-ready, and aligned with how organisations really operate.",
    "My role is to guide AI adoption end-to-end: shaping the vision, designing the approach, and building systems that feel simple to use and strong enough to rely on.",
  ],
  portrait: images.portraitHome,
};

export const aboutPage = {
  story: {
    eyebrow: "The Story Behind Global AI Group",
    title: "Why I Started",
    paragraphs: [
      "I saw organisations spending millions on AI and getting very little in return. Not because the technology was wrong, but because the approach was.",
      'Too many AI initiatives started with hype and ended with confusion. Leaders were told AI would "change everything," but nobody showed them how.',
      "That's why I founded Global AI Group, to bridge the gap between AI's potential and business reality. To build systems that actually work, for people who actually use them.",
      "My long-term vision? To make AI as trusted and essential as electricity: quiet, reliable, and always working in the background to make organisations better.",
    ],
  },
  intro: {
    eyebrow: "Introduction",
    title: "A Quick Introduction to Global AI Group",
    description:
      "A short overview of how we help organisations adopt AI with clarity, trust, and real operational outcomes.",
    video: "/media/final-1.mp4",
  },
  vision: {
    eyebrow: "My Vision for AI",
    title: "AI is the most powerful advantage a business can build",
    description:
      "The future belongs to organisations that treat AI like infrastructure: governed, integrated, and built for the people who use it every day.",
  },
  principles: [
    { title: "Long-term capability, not quick demos", body: "We build systems designed to last, not flashy pilots that fade." },
    { title: "Ethical Use & Accountability", body: "Every deployment includes clear governance, human oversight, and responsible use frameworks." },
  ],
  portrait: images.portraitAbout,
  portraitAlt: images.portraitAboutAlt,
};

export const faqs = [
  {
    q: "Will this replace our staff?",
    a: "No. Our AI is designed to support your people, not replace them. It handles repetitive tasks so your teams can focus on higher-value work.",
  },
  {
    q: "How do we stay in control?",
    a: "Every system we build includes clear access rules, human approval steps, and governance frameworks. You decide what AI can and can't do.",
  },
  {
    q: "Is our data safe?",
    a: "Absolutely. We use air-gapped, controlled environments to ensure your business data stays inside your organisation and is never shared externally.",
  },
  {
    q: "How long until we see value?",
    a: "Most organisations see meaningful improvements within 4 - 8 weeks of deployment. We focus on quick wins first, then scale.",
  },
  {
    q: "Can it fit our existing systems?",
    a: "Yes. We design AI to integrate with your current tools and workflows - not replace them. Compatibility is built into the process from day one.",
  },
  {
    q: "What if our team isn't technical?",
    a: "That's expected. We build AI that's intuitive and easy to use, and we provide hands-on training so your teams feel confident from day one.",
  },
];

export type PartnershipGalleryImage = {
  src: string;
  alt: string;
  objectPosition?: string;
};

export const communitySupport = {
  eyebrow: "Our Support",
  title: "Supporting our community heroes",
  description:
    "We proudly support Ability Enabled through our AI-powered solutions and community initiatives — helping build a more inclusive future where technology empowers everyone.",
  highlights: [
    "AI-powered accessibility and inclusion solutions",
    "Community-driven partnership and long-term support",
    "Technology built to serve people, not replace them",
  ],
  logo: images.abilityHeroesLogo,
  logoUrl: "https://abilityheroes.org.au/",
  portrait: images.abilityEnabledPortrait,
  accentColor: "#D71920",
  gallery: [
    {
      src: images.supportGallery.communityDog,
      alt: "Ability Heroes community event — inclusive support with service dog",
      objectPosition: "object-center",
    },
    {
      src: images.supportGallery.presentationVenue,
      alt: "Ability Heroes presentation at community venue",
      objectPosition: "object-[center_42%]",
    },
    {
      src: images.supportGallery.presenterDemo,
      alt: "Ability Heroes technology demonstration with community partners",
      objectPosition: "object-[center_35%]",
    },
    {
      src: images.supportGallery.audienceEvent,
      alt: "Community audience at Ability Heroes empowerment event",
      objectPosition: "object-center",
    },
  ] satisfies PartnershipGalleryImage[],
};

export const partnerships = {
  eyebrow: "Global Partnerships",
  title: "Our International Company Collaboration",
  description: "Trusted by organisations worldwide. Click any image to view full size.",
  images: [
    ...images.gallery.map((src, i) => ({
      src,
      alt: `Global AI Group partnership gallery ${i + 1}`,
      objectPosition: "object-center",
    })),
    {
      src: images.visionGallery.teamGathering,
      alt: "Global AI Group team gathering",
      objectPosition: "object-top",
    },
    {
      src: images.visionGallery.leadershipTeam,
      alt: "Global AI Group leadership team",
      objectPosition: "object-top",
    },
    {
      src: images.visionGallery.advisoryTeam,
      alt: "Global AI Group advisory team",
      objectPosition: "object-top",
    },
    {
      src: "/images/DSC02139-Edit.jpg",
      alt: "Global AI Group international team collaboration",
      objectPosition: "object-top",
    },
  ] satisfies PartnershipGalleryImage[],
};

export const cta = {
  title: "Ready to Transform Your Business?",
  description:
    "Let's discuss how AI can drive real outcomes for your organisation. Book a strategy call to explore your goals.",
  primary: "Start Your AI Journey",
  secondary: "Get in Touch",
};

export const contactPage = {
  title: "Get in Touch",
  description:
    "Contact Ali Shahroz and Global AI Group in Perth for enterprise AI agents, automation, and consulting. Book a strategy call or send a message.",
  location: "Perth, Western Australia 6000",
  email: "hello@alishahroz.com",
};
