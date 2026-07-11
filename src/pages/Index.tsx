import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Seo } from "@/components/site/Seo";
import { MagneticButton } from "@/components/site/MagneticButton";
import { SectionHeader } from "@/components/site/SectionHeader";
import { IndustrySectorGrid } from "@/components/site/IndustrySectorGrid";
import { Portrait } from "@/components/site/Portrait";
import { MeetJohannaSection } from "@/components/site/MeetJohannaSection";
import { WorldMap } from "@/components/site/WorldMap";
import { GlobalOfficeCards } from "@/components/site/GlobalOfficeCards";
import { CommunitySupportSection } from "@/components/site/CommunitySupportSection";
import { LegacySiteSections, CompaniesSection } from "@/components/site/LegacySiteSections";
import { AiAgentsSection } from "@/components/site/AiAgentsSection";
import { SphereVisual } from "@/components/site/SphereVisual";
import { images } from "@/data/images";
import { siteConfig } from "@/config/site";
import { defaultSeo } from "@/seo/metadata";

const credibility = [
  "Private Intelligence",
  "Industry LLMs",
  "Agentic Operations",
  "Global Growth Systems",
];

const Index = () => {
  const [activeOfficeRegion, setActiveOfficeRegion] = useState<string | null>(null);

  return (
    <Layout>
      <Seo title={defaultSeo.title} description={defaultSeo.description} path="/" />

      {/* Announcement strip */}
      <div className="border-b border-hairline/60">
        <div className="container-x flex items-center justify-center gap-6 py-3 overflow-x-auto whitespace-nowrap text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>Australia × Saudi Arabia</span>
          <span className="opacity-40">•</span>
          <span>Private AI</span>
          <span className="opacity-40">•</span>
          <span>Intelligent Operations</span>
          <span className="opacity-40">•</span>
          <span>Global Growth</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden py-10 md:py-14 lg:py-16">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{ backgroundImage: `url(${images.heroBg})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40" aria-hidden />
        <div className="absolute inset-0 grid-lines opacity-30" aria-hidden />
        <div className="absolute top-0 right-0 w-[min(60vw,700px)] h-[min(60vw,700px)] aurora opacity-40 -translate-y-1/3 translate-x-1/4" aria-hidden />

        <div className="container-x relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="contents lg:flex lg:flex-col lg:justify-center lg:gap-8 lg:col-start-1 lg:row-start-1">
            <div className="order-1 space-y-5 md:space-y-7">
              <p className="eyebrow reveal">ALI SHAHROZ / DIRECTOR OF OPERATIONS, GLOBAL AI GROUP</p>
              <h1 className="display-1 reveal reveal-delay-1">
                Build the <span className="font-display italic text-foreground/90">intelligence</span> behind what's next.
              </h1>
              <p className="max-w-lg text-base md:text-lg text-muted-foreground leading-relaxed reveal reveal-delay-2">
                Private AI, intelligent operations and digital platforms for organisations ready to lead the next era of growth.
              </p>
            </div>

            <div className="order-3 space-y-8 reveal reveal-delay-3">
              <div className="flex flex-wrap gap-4">
                <MagneticButton to="/contact">
                  Start a Strategic Conversation <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton to="/johanna">
                  Explore Johanna
                </MagneticButton>
              </div>
              <div className="flex items-center gap-6">
                <div className="h-px w-12 bg-hairline shrink-0" />
                <p className="eyebrow">Private Intelligence. Global Growth.</p>
              </div>
            </div>
          </div>

          <div className="relative order-2 lg:order-none lg:col-start-2 lg:row-start-1 flex items-center justify-center min-h-[360px] sm:min-h-[440px] w-full py-2 lg:py-0 reveal reveal-delay-2">
            <SphereVisual
              variant="portrait"
              portraitSrc={images.portraitAbout}
              portraitAlt={siteConfig.portraitAlt}
              priority
            />
          </div>
        </div>
      </section>

      {/* Credibility strip */}
      <section className="border-y border-hairline/60 bg-surface/40" aria-label="Enterprise AI capabilities">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 divide-x divide-hairline/60">
          {credibility.map((c, i) => (
            <div key={c} className="px-6 py-8 flex items-center gap-4">
              <span className="font-display text-2xl text-gold/90">0{i + 1}</span>
              <p className="text-sm tracking-wide">{c}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ali profile */}
      <section className="container-x section-pad" id="about">
        <div className="grid gap-10 md:gap-12 lg:grid-cols-2 lg:items-center">
          <div className="aspect-[4/3] w-full">
            <Portrait
              src={images.portraitProfile}
              alt="Ali Shahroz with colleagues — enterprise AI operations leadership"
              className="object-center"
            />
          </div>
          <div className="content-stack lg:pl-2 xl:pl-6">
            <p className="eyebrow">Profile</p>
            <h3 className="display-2">Operator. Builder. <br />Global Growth Leader.</h3>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Ali Shahroz leads operational strategy, technology delivery and growth initiatives across private AI, AI automation, custom software and digital platforms at Global AI Group.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              His focus: build world-class capability, turn bold vision into momentum and help organisations compete in an increasingly intelligent economy.
            </p>
            <div>
              <MagneticButton to="/vision" variant="ghost">
                Learn more about Ali <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Industry intelligence */}
      <section className="border-y border-hairline/60 bg-surface/40">
        <div className="container-x section-pad">
          <SectionHeader
            as="h3"
            eyebrow="Industry Intelligence"
            title="One powerful model. Many industry realities."
            description="Global AI Group is developing private LLM environments shaped around the language, workflows and operating context of specific sectors."
          />
          <IndustrySectorGrid />
        </div>
      </section>

      <MeetJohannaSection />

      <LegacySiteSections />

      <AiAgentsSection />

      {/* Global reach */}
      <section className="container-x section-pad-lg" id="global-reach">
        <div className="grid gap-10 md:gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 content-stack">
            <p className="eyebrow">Global Reach</p>
            <h2 className="display-2">From Australian Innovation to Global Opportunity</h2>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              From Perth to Riyadh and Manchester — seven locations across Australia, Saudi Arabia, the United Kingdom and the United States.
            </p>
            <a href="/global-reach" className="inline-flex items-center gap-2 text-sm text-primary link-underline">
              View global offices <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="lg:col-span-8">
            <GlobalOfficeCards
              activeRegionId={activeOfficeRegion}
              onRegionHover={setActiveOfficeRegion}
            />
          </div>
        </div>
        <div className="mt-12 md:mt-16">
          <WorldMap activeRegionId={activeOfficeRegion} onRegionHover={setActiveOfficeRegion} />
        </div>
      </section>

      <CompaniesSection />

      <CommunitySupportSection />

      {/* Final CTA */}
      <section className="container-x section-pad-lg pb-28 md:pb-32" id="contact">
        <div className="relative overflow-hidden glass-panel p-10 md:p-16 lg:p-20 text-center">
          <div className="absolute inset-0 aurora" aria-hidden />
          <div className="relative">
            <h2 className="display-1">Start a Conversation</h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
              Bring a bold idea, a growth agenda or a market-defining opportunity in enterprise AI strategy.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <MagneticButton to="/contact">
                Start a Strategic Conversation <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
