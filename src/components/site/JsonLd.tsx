import { Helmet } from "react-helmet-async";
import { defaultSeo, pageSeo, SITE_URL } from "@/seo/metadata";
import { siteConfig } from "@/config/site";

type JsonLdProps = {
  path?: string;
};

export const JsonLd = ({ path = "/" }: JsonLdProps) => {
  const meta = pageSeo[path] ?? defaultSeo;
  const pageUrl = `${SITE_URL}${path}`;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ali Shahroz",
    url: SITE_URL,
    jobTitle: "Director of Operations",
    worksFor: {
      "@type": "Organization",
      name: "Global AI Group",
      url: siteConfig.urls.globalAiGroup,
    },
    description:
      "Ali Shahroz is Director of Operations at Global AI Group, focused on private AI, enterprise AI agents, intelligent operations, digital platforms and global growth.",
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.twitter,
      siteConfig.social.facebook,
      siteConfig.social.instagram,
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ali Shahroz",
    url: SITE_URL,
    description: meta.description,
    publisher: {
      "@type": "Person",
      name: "Ali Shahroz",
    },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: meta.title,
    url: pageUrl,
    description: meta.description,
    isPartOf: {
      "@type": "WebSite",
      url: SITE_URL,
      name: "Ali Shahroz",
    },
    about: {
      "@type": "Person",
      name: "Ali Shahroz",
      jobTitle: "Director of Operations",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Global AI Group",
    url: siteConfig.urls.globalAiGroup,
    founder: {
      "@type": "Person",
      name: "Ali Shahroz",
    },
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [personSchema, websiteSchema, webPageSchema, organizationSchema],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};
