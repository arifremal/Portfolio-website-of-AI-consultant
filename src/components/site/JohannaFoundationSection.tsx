const foundationStats = [
  {
    value: "13B+",
    description: "Private model capacity engineered for enterprise-grade intelligence and scalable AI workflows.",
  },
  {
    value: "Controlled",
    description: "Designed around secure environments where business information remains within approved systems.",
  },
  {
    value: "Private",
    description: "Supports deployment models that reduce unnecessary reliance on public AI environments.",
  },
  {
    value: "Domain-Aware",
    description: "Can be adapted with business-specific knowledge for more relevant and accurate operational support.",
  },
] as const;

export const JohannaFoundationSection = () => (
  <section className="border-y border-hairline/60 bg-surface/40">
    <div className="container-x section-pad">
      <div className="content-stack max-w-3xl">
        <p className="eyebrow">The Foundation</p>
        <h2 className="display-2">Private AI Architecture Built for Enterprise Control</h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          Designed to support private intelligence, controlled data environments and enterprise-grade AI systems that can
          operate with confidence.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[55fr_45fr] lg:items-stretch lg:gap-8">
        <div className="image-frame border border-hairline/50 shadow-[0_24px_60px_rgba(0,0,0,0.35)] aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]">
          <img
            src="/images/alishahroz-private-ai-architecture-shield.png"
            alt="Private AI architecture for enterprise intelligence and secure operations"
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="flex flex-col gap-4">
          {foundationStats.map((stat) => (
            <article
              key={stat.value}
              className="flex flex-1 items-center gap-5 rounded-card border border-hairline/50 bg-surface-elev/70 px-6 py-5 transition-colors hover:border-primary/30 md:gap-6 md:px-7 md:py-6"
            >
              <p className="w-24 shrink-0 font-display text-2xl leading-tight text-primary md:w-32 md:text-3xl">
                {stat.value}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">{stat.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);
