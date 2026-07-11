import {
  ArrowDown,
  BookOpen,
  Bot,
  BrainCircuit,
  Check,
  ClipboardCheck,
  Cpu,
  Database,
  FileSearch,
  FileText,
  KeyRound,
  LayoutDashboard,
  LineChart,
  Lock,
  Puzzle,
  Scale,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const privateLlmBenefits = [
  {
    icon: ShieldCheck,
    title: "Stronger Data Privacy",
    text: "Sensitive prompts, documents and business knowledge stay within approved environments.",
  },
  {
    icon: Scale,
    title: "Governance by Design",
    text: "Role-based controls, approval flows and policy alignment support responsible AI use.",
  },
  {
    icon: Puzzle,
    title: "Better Business Fit",
    text: "AI can be shaped around internal terminology, workflows and operational standards.",
  },
  {
    icon: Lock,
    title: "Lower Risk Exposure",
    text: "Reduced reliance on public AI tools helps organisations manage privacy and compliance concerns.",
  },
];

const architectureSteps = [
  {
    icon: FileText,
    title: "Data Ingestion",
    text: "Connect approved enterprise data sources, documents and knowledge into a controlled pipeline.",
  },
  {
    icon: Database,
    title: "Processing Layer",
    text: "Normalise, index and structure information for governed AI operations.",
  },
  {
    icon: BrainCircuit,
    title: "AI Reasoning",
    text: "Apply private AI reasoning aligned with business rules, context and approved knowledge.",
  },
  {
    icon: LayoutDashboard,
    title: "Output Layer",
    text: "Deliver responses, actions, dashboards or automations with traceability and oversight.",
  },
];

const nodePositions = [
  "lg:absolute lg:left-0 lg:top-0",
  "lg:absolute lg:right-0 lg:top-0",
  "lg:absolute lg:bottom-0 lg:right-0",
  "lg:absolute lg:bottom-0 lg:left-0",
];

const nodeConnectors = [
  { x: 24, y: 24 },
  { x: 76, y: 24 },
  { x: 76, y: 76 },
  { x: 24, y: 76 },
];

const useCases = [
  {
    icon: Bot,
    title: "AI Agents",
    text: "Support sales, operations, finance or service agents with private enterprise context.",
  },
  {
    icon: BookOpen,
    title: "Knowledge Systems",
    text: "Enable internal search and Q&A across approved policies, SOPs and business documents.",
  },
  {
    icon: FileSearch,
    title: "Document Intelligence",
    text: "Extract, classify and reason over contracts, reports, forms and operational files.",
  },
  {
    icon: LineChart,
    title: "Decision Support",
    text: "Assist teams with context-aware recommendations and governed AI insights.",
  },
];

const governanceCards = [
  {
    icon: ClipboardCheck,
    title: "Compliance Readiness",
    text: "Deployment patterns can be aligned with internal policies and governance requirements.",
  },
  {
    icon: KeyRound,
    title: "Role-Based Access",
    text: "Access can be structured around teams, roles, functions and approved permissions.",
  },
  {
    icon: ScrollText,
    title: "Audit Visibility",
    text: "Track interactions, outputs and system activity for stronger oversight.",
  },
  {
    icon: Lock,
    title: "Data Protection",
    text: "Support secure handling of business information across controlled infrastructure.",
  },
];

const infrastructurePoints = [
  "Controlled knowledge access",
  "Business-context reasoning",
  "Enterprise governance support",
];

export const JohannaCapabilitiesSections = () => (
  <>
    {/* Private LLM Benefits */}
    <section className="border-y border-hairline/60 bg-surface/40">
      <div className="container-x section-pad">
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-6">Private LLM Benefits</p>
          <h2 className="display-2">Why Private AI Deployment Matters</h2>
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            Private AI gives organisations greater control over sensitive knowledge, safer adoption, and a stronger
            foundation for long-term intelligent operations.
          </p>
        </header>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:items-stretch lg:grid-cols-4">
          {privateLlmBenefits.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="glass-panel flex h-full flex-col p-7 transition-colors duration-300 hover:border-primary/40">
                <span className="flex h-14 w-14 items-center justify-center rounded-card border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-xl md:text-2xl">{card.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    {/* How Johanna Works — Architecture Flow */}
    <section className="container-x section-pad">
      <header className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6">How Johanna Works</p>
        <h2 className="display-2">Architecture Flow</h2>
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
          Johanna is designed to connect approved business knowledge, structured processing and private AI reasoning into
          controlled operational outputs.
        </p>
      </header>

      <div className="relative mx-auto mt-14 flex max-w-md flex-col gap-6 lg:mt-20 lg:block lg:aspect-square lg:max-w-[720px]">
        {/* Radial connectors — desktop only, decorative */}
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          aria-hidden
        >
          <circle cx="50" cy="50" r="41" fill="none" stroke="hsl(var(--hairline))" strokeWidth="0.25" />
          <circle
            cx="50"
            cy="50"
            r="41"
            fill="none"
            stroke="hsl(var(--primary) / 0.45)"
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeDasharray="2 6"
            className="map-route-line"
          />
          {nodeConnectors.map((point) => (
            <line
              key={`${point.x}-${point.y}`}
              x1="50"
              y1="50"
              x2={point.x}
              y2={point.y}
              stroke="hsl(var(--primary) / 0.3)"
              strokeWidth="0.35"
              strokeLinecap="round"
              strokeDasharray="1.5 2.5"
              className="map-route-line"
            />
          ))}
        </svg>

        {/* Central intelligence hub */}
        <div className="relative z-20 mx-auto flex w-full max-w-[240px] flex-col items-center text-center lg:absolute lg:left-1/2 lg:top-1/2 lg:w-auto lg:-translate-x-1/2 lg:-translate-y-1/2">
          <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-primary/30 bg-primary/10 shadow-[0_0_60px_-8px_hsl(var(--primary)/0.55)] backdrop-blur-md md:h-40 md:w-40">
            <span className="absolute inset-0 rounded-full border border-primary/25 animate-pulse-ring" aria-hidden />
            <span className="flex flex-col items-center gap-2 px-5">
              <Cpu className="h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden />
              <span className="font-display text-sm leading-tight text-foreground">Johanna Intelligence Core</span>
            </span>
          </div>
          <p className="mt-4 max-w-[210px] text-xs leading-relaxed text-muted-foreground">
            Controlled intelligence for enterprise workflows
          </p>
        </div>

        {/* Step nodes */}
        {architectureSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="contents">
              <article
                aria-label={`Step ${index + 1}: ${step.title}`}
                className={cn(
                  "group relative z-10 flex flex-col rounded-card border border-hairline/50 bg-surface-elev/80 p-5 shadow-[var(--shadow-glass)] backdrop-blur-sm transition-colors duration-300 hover:border-primary/40 lg:w-[248px]",
                  nodePositions[index],
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-card border border-primary/30 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="font-display text-2xl leading-none text-primary/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.text}</p>
              </article>

              {index < architectureSteps.length - 1 && (
                <span className="flex justify-center text-primary/60 lg:hidden" aria-hidden>
                  <ArrowDown className="h-5 w-5" />
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>

    {/* Use Cases Across the Business */}
    <section className="border-y border-hairline/60 bg-surface/40">
      <div className="container-x section-pad">
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-6">Applications</p>
          <h2 className="display-2">Use Cases Across the Business</h2>
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            Johanna can support multiple operational areas where teams need faster access to knowledge, better coordination
            and controlled AI assistance.
          </p>
        </header>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:items-stretch">
          {useCases.map((block, index) => {
            const Icon = block.icon;
            const accent = index === 0 || index === 3;
            return (
              <article
                key={block.title}
                className={cn(
                  "flex h-full min-h-[220px] flex-col rounded-card border p-8 transition-colors duration-300 md:p-10",
                  accent
                    ? "border-primary/30 bg-primary/10 hover:border-primary/50"
                    : "border-hairline/50 bg-surface-elev/70 hover:border-primary/30",
                )}
              >
                <span
                  className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-card border",
                    accent ? "border-primary/40 bg-primary/15 text-primary" : "border-hairline/60 bg-surface/60 text-primary",
                  )}
                >
                  <Icon className="h-9 w-9" strokeWidth={1.5} aria-hidden />
                </span>
                <div className="mt-auto pt-8">
                  <h3 className="font-display text-2xl md:text-3xl">{block.title}</h3>
                  <p className="mt-3 max-w-md text-sm text-muted-foreground leading-relaxed md:text-[15px]">{block.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    {/* Security & Governance */}
    <section className="container-x section-pad">
      <header className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6">Security &amp; Governance</p>
        <h2 className="display-2">Built for Controlled Enterprise Environments</h2>
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
          Private AI systems require clear governance, secure access and operational visibility from the beginning.
        </p>
      </header>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 sm:items-stretch lg:grid-cols-4">
        {governanceCards.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.title}
              className="flex h-full items-start gap-4 rounded-card border border-hairline/50 bg-surface/40 p-5 transition-colors duration-300 hover:border-primary/40"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card border border-primary/25 bg-primary/10 text-primary">
                <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-base md:text-lg">{card.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{card.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>

    {/* Private AI Infrastructure Summary — split */}
    <section className="border-y border-hairline/60 bg-surface/40">
      <div className="container-x section-pad">
        <div className="split-section">
          <div className="content-stack">
            <p className="eyebrow">Enterprise Adoption</p>
            <h2 className="display-2">Designed for Scale, Context and Enterprise Adoption</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Johanna is shaped to support real business environments, combining private AI capability with controlled
              knowledge access, workflow awareness and enterprise-ready governance.
            </p>
            <ul className="grid gap-3">
              {infrastructurePoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                    <Check className="h-3 w-3 text-primary" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-sm text-muted-foreground leading-snug">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="image-frame border border-hairline/50 shadow-[var(--shadow-glass)] aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]">
            <img
              src="/images/alishahroz-johanna-private-ai-infrastructure.png"
              alt="Johanna private AI architecture flow for enterprise operations"
              width={800}
              height={600}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  </>
);
