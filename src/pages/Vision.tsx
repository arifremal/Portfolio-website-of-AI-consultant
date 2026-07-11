import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Seo } from "@/components/site/Seo";
import { MagneticButton } from "@/components/site/MagneticButton";
import { VisionGalleryHero } from "@/components/site/VisionGalleryHero";
import { FounderSpotlightSection } from "@/components/site/FounderSpotlightSection";
import { PrinciplesSection } from "@/components/site/PrinciplesSection";
import { VisionFutureSections } from "@/components/site/VisionFutureSections";

const Vision = () => (
  <Layout>
    <Seo
      title="Vision | Ali Shahroz | Enterprise AI Strategy & Global Growth"
      description="Ali Shahroz on enterprise AI strategy, digital transformation and a global growth mindset for organisations building with private intelligence."
      path="/vision"
    />
    <section className="container-x pt-20 md:pt-28 pb-16 md:pb-20">
      <div className="content-stack max-w-4xl">
        <p className="eyebrow reveal">Vision</p>
        <h1 className="display-1 reveal reveal-delay-1">A global growth mindset.</h1>
        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed reveal reveal-delay-2">
          Technology is becoming the intelligence layer behind how leading organisations grow, compete and create enduring value.
        </p>
      </div>
      <VisionGalleryHero />
    </section>

    <FounderSpotlightSection />

    <section className="border-y border-hairline/60 bg-surface/40">
      <div className="container-x section-pad grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="content-stack">
          <p className="eyebrow">Capability</p>
          <h2 className="display-2">Turning vision into capability.</h2>
        </div>
        <div className="content-stack text-lg text-muted-foreground leading-relaxed">
          <p>
            Ali Shahroz leads operations, technology delivery and growth at Global AI Group — building the systems that make bold ambition actually executable.
          </p>
          <p>
            The work is quiet, deliberate and architectural: shaping how private AI, intelligent operations and digital platforms come together as a single capability.
          </p>
        </div>
      </div>
    </section>

    <PrinciplesSection />

    <VisionFutureSections />

    <section className="container-x section-pad-lg">
      <div className="glass-panel p-10 md:p-16 lg:p-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 aurora" aria-hidden />
        <div className="relative content-stack mx-auto max-w-3xl">
          <p className="eyebrow">Beyond Technology</p>
          <h2 className="display-2">A vision beyond technology.</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
            The goal is to build organisations that are more intelligent, more capable, more connected and more ready for opportunity.
          </p>
          <div className="flex justify-center">
            <MagneticButton to="/contact">Start a Strategic Conversation <ArrowRight className="h-4 w-4" /></MagneticButton>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Vision;