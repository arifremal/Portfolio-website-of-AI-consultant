import { useState } from "react";
import { ArrowRight, BrainCircuit, Check, Globe, Layers, LayoutGrid, ShieldCheck, TrendingUp, Workflow } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Seo } from "@/components/site/Seo";
import { MagneticButton } from "@/components/site/MagneticButton";
import { WorldMap } from "@/components/site/WorldMap";
import { GlobalOfficeCards } from "@/components/site/GlobalOfficeCards";

const growthVisionPoints = [
  "International business perspective",
  "Enterprise AI and digital transformation",
  "Scalable systems for growth",
  "Strategic market expansion",
];

const globalCapabilities = [
  {
    icon: BrainCircuit,
    title: "Enterprise AI Strategy",
    text: "Supporting leaders with clearer direction for adopting AI across operations, platforms and growth initiatives.",
  },
  {
    icon: ShieldCheck,
    title: "Private Intelligence",
    text: "Helping organisations explore secure and structured ways to use internal knowledge, data and AI-powered workflows.",
  },
  {
    icon: LayoutGrid,
    title: "Digital Platforms",
    text: "Designing scalable technology foundations that can support growth, automation and connected business operations.",
  },
  {
    icon: Workflow,
    title: "Intelligent Operations",
    text: "Bringing people, systems and decision-making closer together through practical AI and operational transformation.",
  },
];

const outlookHighlights = [
  {
    icon: Globe,
    title: "Connected Markets",
    text: "Stronger growth begins with wider business perspective.",
  },
  {
    icon: Layers,
    title: "Scalable Systems",
    text: "Digital platforms help support consistency and expansion.",
  },
  {
    icon: TrendingUp,
    title: "Future Momentum",
    text: "Intelligent operations create a more prepared path forward.",
  },
];

const GlobalReach = () => {
  const [activeOfficeRegion, setActiveOfficeRegion] = useState<string | null>(null);

  return (
    <Layout>
      <Seo
        title="Global Reach | Ali Shahroz | Global AI Group Offices"
        description="Explore Ali Shahroz's global reach through enterprise AI strategy, private intelligence, digital platforms and intelligent operations for international business growth."
        path="/global-reach"
      />
      <section className="container-x pt-20 md:pt-28 pb-12 md:pb-16">
        <div className="content-stack max-w-5xl">
          <p className="eyebrow reveal">Global Reach</p>
          <h1 className="display-1 reveal reveal-delay-1">
            A global mindset, <br />
            <span className="text-muted-foreground italic font-display">built for high-growth markets.</span>
          </h1>
        </div>
      </section>

      <section className="container-x pb-12 md:pb-16">
        <GlobalOfficeCards
          activeRegionId={activeOfficeRegion}
          onRegionHover={setActiveOfficeRegion}
        />
      </section>

      <section className="container-x pb-12 md:pb-16">
        <WorldMap activeRegionId={activeOfficeRegion} onRegionHover={setActiveOfficeRegion} />
      </section>

      {/* Global Growth Vision */}
      <section className="container-x section-pad">
        <div className="split-section">
          <div className="content-stack">
            <p className="eyebrow">Global Growth Vision</p>
            <h2 className="display-2">Connecting Markets, Ideas and Intelligent Growth</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Global reach is built through more than location. It comes from connecting the right ideas, technologies, people
              and opportunities across markets with a clear strategic direction.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Through enterprise AI, private intelligence and scalable digital platforms, the focus is on helping organisations
              think beyond local limits and prepare for future growth.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {growthVisionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                    <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                  </span>
                  <span className="text-sm text-muted-foreground leading-snug">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="image-frame border border-hairline/50 shadow-[var(--shadow-glass)] aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[440px]">
            <img
              src="/images/alishahroz-global-business-network-collaboration.png"
              alt="Global business network and enterprise AI growth"
              width={800}
              height={600}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* Global Outlook — visual split */}
      <section className="container-x section-pad">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="image-frame border border-hairline/50 shadow-[var(--shadow-glass)] aspect-[4/3] lg:aspect-[5/4]">
              <img
                src="/images/alishahroz-global-outlook-connected-growth.png"
                alt="Connected markets and enterprise transformation across regions"
                width={800}
                height={640}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="order-1 content-stack lg:order-2">
            <p className="eyebrow">Global Outlook</p>
            <h2 className="display-2">Expanding Opportunity Through Connected Growth</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Global growth is shaped by clear direction, connected systems and the ability to move ideas across markets
              with purpose.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With the right foundation, enterprise AI, digital platforms and intelligent operations can support stronger
              momentum across regions and industries.
            </p>

            <ul className="space-y-4">
              {outlookHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 rounded-card border border-hairline/50 bg-surface/40 p-4 transition-colors duration-300 hover:border-primary/40"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-card border border-primary/25 bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-foreground">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Global Capability Cards */}
      <section className="border-y border-hairline/60 bg-surface/40">
        <div className="container-x section-pad">
          <header className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-6">Global Capabilities</p>
            <h2 className="display-2">Built for Cross-Market Opportunity</h2>
            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              A global mindset requires the ability to connect strategy, systems and execution across different markets and
              business environments.
            </p>
          </header>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:items-stretch lg:grid-cols-4">
            {globalCapabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <article key={capability.title} className="glass-panel flex h-full flex-col p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-card border border-primary/30 bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 font-display text-xl md:text-2xl">{capability.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{capability.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-x section-pad-lg pb-28 md:pb-32">
        <div className="glass-panel p-10 md:p-16 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 aurora" aria-hidden />
          <div className="relative content-stack mx-auto max-w-3xl">
            <p className="eyebrow">Let's Connect</p>
            <h2 className="display-1">Start the Global Growth Conversation</h2>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
              For enterprise leaders exploring AI, digital platforms or international business growth, the next step begins
              with a focused conversation.
            </p>
            <div className="flex justify-center">
              <MagneticButton to="/contact">
                Contact Ali <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GlobalReach;
