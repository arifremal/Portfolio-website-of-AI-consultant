import { images } from "@/data/images";

export const siteConfig = {
  name: "Ali Shahroz",
  title: "Director of Operations, Global AI Group",
  tagline: "Private Intelligence. Global Growth.",
  email: "hello@alishahroz.com",
  portraitImage: images.portraitHome,
  portraitAlt: "Ali Shahroz, Director of Operations at Global AI Group",
  location: "Perth, Western Australia 6000",
  social: {
    facebook: "https://www.facebook.com/share/1GCEEPc2FZ/",
    instagram: "https://www.instagram.com/alishahr0z?utm_source=qr",
    linkedin:
      "https://www.linkedin.com/in/ali-shahroz?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    twitter: "https://twitter.com/GlobalAIGroup",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Vision", href: "/vision" },
    { label: "Johanna", href: "/johanna" },
    { label: "Global Reach", href: "/global-reach" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Start a Strategic Conversation", href: "/contact" },
  urls: {
    globalAiGroup: "https://globalaigroup.com.au/",
    perfectWebSolution: "https://perfectwebsolution.com.au/",
  },
} as const;

export type SiteConfig = typeof siteConfig;
