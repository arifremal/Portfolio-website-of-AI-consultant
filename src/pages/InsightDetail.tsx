import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Seo } from "@/components/site/Seo";
import { MagneticButton } from "@/components/site/MagneticButton";
import { insights } from "@/data/insights";

const InsightDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const insight = insights.find((i) => i.slug === slug);

  if (!insight) {
    return (
      <Layout>
        <Seo title="Perspective not found" description="This perspective could not be found." path={`/insights/${slug ?? ""}`} noindex />
        <section className="container-x py-32 text-center">
          <p className="eyebrow">Perspective</p>
          <h1 className="display-2 mt-6">Not found.</h1>
          <div className="mt-10 flex justify-center">
            <MagneticButton to="/insights" variant="ghost">
              <ArrowLeft className="h-4 w-4" /> Back to Insights
            </MagneticButton>
          </div>
        </section>
      </Layout>
    );
  }

  const idx = insights.findIndex((i) => i.slug === insight.slug);
  const next = insights[(idx + 1) % insights.length];

  return (
    <Layout>
      <Seo
        title={`${insight.title} | Ali Shahroz Insights`}
        description={`${insight.kicker} ${insight.paragraphs[0].slice(0, 120)}`.trim()}
        path={`/insights/${insight.slug}`}
        image={insight.image}
      />
      <article>
        <div className="container-x pt-20 md:pt-28 pb-12">
          <Link to="/insights" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground link-underline">
            <ArrowLeft className="h-4 w-4" /> All perspectives
          </Link>
          <p className="eyebrow mt-12">Perspective</p>
          <h1 className="display-1 mt-6 max-w-4xl">{insight.title}</h1>
          <p className="mt-8 max-w-2xl text-xl text-muted-foreground font-light leading-relaxed">{insight.kicker}</p>
        </div>

        <div className="container-x">
          <div className="glass-panel aspect-[16/7] relative overflow-hidden">
            <img
              src={insight.image}
              alt={insight.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
          </div>
        </div>

        <div className="container-x py-20 md:py-28 max-w-3xl">
          {insight.paragraphs.map((p, i) => (
            <p key={i} className="text-lg md:text-xl text-foreground/85 leading-[1.75] mb-8 font-light">
              {p}
            </p>
          ))}
        </div>

        <div className="container-x pb-24">
          <div className="border-t border-hairline/60 pt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Next Perspective</p>
              <Link to={`/insights/${next.slug}`} className="mt-3 block font-display text-2xl md:text-3xl link-underline">
                {next.title}
              </Link>
            </div>
            <MagneticButton to="/contact">
              Start a Strategic Conversation <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </article>
    </Layout>
  );
};

export default InsightDetail;