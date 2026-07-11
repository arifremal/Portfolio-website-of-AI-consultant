import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Seo } from "@/components/site/Seo";
import { insights } from "@/data/insights";

const Insights = () => (
  <Layout>
    <Seo
      title="Insights | Ali Shahroz | Private AI & Enterprise Leadership"
      description="Perspectives on private AI, industry intelligence, intelligent operations and the architecture of modern leadership from Ali Shahroz."
      path="/insights"
    />
    <section className="container-x pt-20 md:pt-28 pb-20">
      <p className="eyebrow reveal">Insights</p>
      <h1 className="display-1 mt-8 max-w-4xl reveal reveal-delay-1">
        Perspectives on what comes next.
      </h1>
      <p className="mt-8 max-w-2xl text-muted-foreground text-lg leading-relaxed reveal reveal-delay-2">
        Short reflections on private intelligence, industry-shaped AI and the operating posture of leaders building for the next era.
      </p>
    </section>

    <section className="container-x pb-32">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {insights.map((insight, i) => (
          <Link
            key={insight.slug}
            to={`/insights/${insight.slug}`}
            className="group relative glass-panel overflow-hidden min-h-[360px] flex flex-col hover:border-primary/40 transition-all duration-500"
          >
            <div className="relative aspect-[16/9] overflow-hidden border-b border-hairline/60">
              <img
                src={insight.image}
                alt={insight.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
            </div>

            <div className="relative flex flex-1 flex-col justify-between p-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-gold">Perspective · 0{i + 1}</span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <div className="mt-6">
                <h2 className="font-display text-2xl md:text-[26px] leading-tight">{insight.title}</h2>
                <p className="mt-4 text-sm text-muted-foreground">{insight.kicker}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  </Layout>
);

export default Insights;
