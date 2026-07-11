import { Helmet } from "react-helmet-async";
import { defaultSeo, SITE_URL } from "@/seo/metadata";

interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noindex?: boolean;
}

export const Seo = ({
  title = defaultSeo.title,
  description = defaultSeo.description,
  path = "/",
  image = defaultSeo.ogImage,
  noindex = false,
}: SeoProps) => {
  const canonical = `${SITE_URL}${path}`;
  const ogImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content="Ali Shahroz, Global AI Group" />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content="Ali Shahroz, Director of Operations at Global AI Group" />
      <meta property="og:site_name" content={defaultSeo.siteName} />
      <meta property="og:locale" content={defaultSeo.locale} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={defaultSeo.twitterSite} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};
