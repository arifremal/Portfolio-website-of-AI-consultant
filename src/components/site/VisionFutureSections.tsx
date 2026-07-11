import { Bot, Check, Cpu, Globe, Layers, Network, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const visionPillars = [
  {
    icon: ShieldCheck,
    title: "Private Intelligence",
    text: "Controlled AI environments designed around trust, business knowledge and enterprise confidence.",
  },
  {
    icon: Bot,
    title: "Enterprise AI Agents",
    text: "Intelligent agents that support teams, workflows and operational execution.",
  },
  {
    icon: Layers,
    title: "Digital Platforms",
    text: "Scalable platforms that connect systems, people and business momentum.",
  },
  {
    icon: Globe,
    title: "Global Growth",
    text: "A wider outlook focused on bringing AI capability into ambitious markets and organisations.",
  },
];

const executionPoints = [
  "Strategy before technology",
  "Human-led, AI-supported operations",
  "Scalable systems for long-term growth",
  "Practical transformation across industries",
];

const executionLabels = [
  { label: "Strategy", position: "left-4 top-4" },
  { label: "Systems", position: "right-4 top-1/3" },
  { label: "Execution", position: "bottom-4 left-6" },
];

const roadmapSteps = [
  {
    icon: Cpu,
    title: "Build Private AI Foundations",
    text: "Create controlled intelligence systems for enterprise use.",
  },
  {
    icon: Bot,
    title: "Expand AI Agent Capability",
    text: "Support business workflows with intelligent automation.",
  },
  {
    icon: Network,
    title: "Connect Digital Platforms",
    text: "Bring systems, data and decisions closer together.",
  },
  {
    icon: Globe,
    title: "Scale Across Global Markets",
    text: "Move from local innovation to international business growth.",
  },
];

export const VisionFutureSections = () => (
  <>
    {/* Vision Pillars */}
    <section className="container-x section-pad">
      <header className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6">Vision Pillars</p>
        <h2 className="display-2">The Pillars Behind the Vision</h2>
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
          The vision is built around intelligent systems, private AI, operational clarity and global business growth.
        </p>
      </header>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:items-stretch lg:grid-cols-4">
        {visionPillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.title}
              className="group glass-panel flex h-full flex-col p-7 transition-colors duration-300 hover:border-primary/40"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-card border border-primary/30 bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-[0_0_40px_-12px_hsl(var(--primary)/0.6)] transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden />
              </span>
              <h3 className="mt-6 font-display text-xl md:text-2xl">{pillar.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{pillar.text}</p>
            </article>
          );
        })}
      </div>
    </section>

    {/* From Vision to Execution — split */}
    <section className="border-y border-hairline/60 bg-surface/40">
      <div className="container-x section-pad">
        <div className="split-section">
          <div className="relative order-2 lg:order-1">
            <div className="pointer-events-none absolute -inset-6 rounded-card bg-primary/10 blur-3xl" aria-hidden />
            <div className="image-frame relative border border-hairline/50 shadow-[var(--shadow-glass)] aspect-[4/3] lg:aspect-[5/4]">
              <img
                src="/images/process/alishahroz-ai-process-design.webp"
                alt="AI vision and enterprise execution strategy"
                width={800}
                height={640}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            {executionLabels.map((item) => (
              <span
                key={item.label}
                className={cn(
                  "absolute hidden items-center gap-2 rounded-card border border-hairline/60 bg-background/80 px-3.5 py-2 text-xs font-medium tracking-wide text-foreground shadow-[var(--shadow-glass)] backdrop-blur-md md:flex",
                  item.position,
                )}
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {item.label}
              </span>
            ))}
          </div>

          <div className="order-1 content-stack lg:order-2">
            <p className="eyebrow">From Vision to Execution</p>
            <h2 className="display-2">Turning Vision Into Real-World Progress</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A strong AI vision becomes meaningful when it connects strategy, systems and execution. The focus is on
              building practical AI capability that supports real operations, better decisions and scalable growth.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The future is not only about adopting technology. It is about designing the right operating model for
              intelligent growth.
            </p>

            <ul className="grid gap-3 sm:grid-cols-2">
              {executionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                    <Check className="h-3 w-3 text-primary" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-sm text-muted-foreground leading-snug">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* The Direction Ahead — roadmap / timeline */}
    <section className="container-x section-pad">
      <header className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6">The Direction Ahead</p>
        <h2 className="display-2">A Clear Path Toward Intelligent Growth</h2>
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
          The vision moves through clear stages: building private AI foundations, expanding intelligent capability,
          connecting platforms and scaling growth across markets.
        </p>
      </header>

      <ol className="relative mt-16 flex flex-col gap-0 lg:grid lg:grid-cols-4 lg:gap-6">
        <span
          className="absolute left-[12%] right-[12%] top-7 z-0 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block"
          aria-hidden
        />
        {roadmapSteps.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === roadmapSteps.length - 1;
          return (
            <li key={step.title} className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
              <div className="flex flex-col items-center lg:block">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-surface-elev text-primary shadow-[0_0_30px_-10px_hsl(var(--primary)/0.6)]">
                  <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                </span>
                {!isLast && <span className="mt-2 w-px grow bg-primary/20 lg:hidden" aria-hidden />}
              </div>

              <div className="pb-8 lg:mt-6 lg:pb-0">
                <span className="font-display text-sm text-primary/50">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-display text-lg md:text-xl">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed lg:mx-auto lg:max-w-[220px]">{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  </>
);
