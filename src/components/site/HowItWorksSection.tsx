import { processSteps, howItWorksSection } from "@/data/content";
import { cn } from "@/lib/utils";

const revealDelays = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3", "reveal-delay-4"] as const;

export const HowItWorksSection = ({ className = "" }: { className?: string }) => (
  <section className={`border-y border-hairline/60 bg-surface/40 ${className}`}>
    <div className="container-x section-pad">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 reveal">
          <p className="eyebrow">
            <span className="border-b border-gold/80 pb-1">How</span> It Works
          </p>
          <h3 className="display-2 mt-5">{howItWorksSection.title}</h3>
        </div>
        <div className="lg:col-span-5 lg:pb-2 lg:text-right reveal reveal-delay-1">
          <p className="text-lg leading-relaxed text-muted-foreground">{howItWorksSection.subtitle}</p>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {processSteps.map((step, index) => (
          <article
            key={step.num}
            className={cn(
              "group relative min-h-[240px] overflow-hidden rounded-card border border-hairline/50 reveal md:min-h-[260px]",
              revealDelays[index],
            )}
          >            <img
              src={step.image}
              alt={`${step.title} — enterprise AI strategy and digital transformation`}
              width={640}
              height={260}
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/50" />

            <div className="relative flex h-full min-h-[240px] items-stretch p-7 md:min-h-[260px] md:p-8">
              <span
                className="pointer-events-none select-none self-center pr-4 font-display leading-none text-transparent md:pr-6"
                style={{
                  fontSize: "clamp(5.5rem, 12vw, 8.5rem)",
                  WebkitTextStroke: "1.5px hsl(var(--foreground) / 0.2)",
                }}
                aria-hidden
              >
                {step.num}
              </span>

              <div className="flex max-w-md flex-col justify-center py-2">
                <h3 className="font-display text-2xl tracking-tight text-foreground md:text-[1.75rem]">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">{step.desc}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
