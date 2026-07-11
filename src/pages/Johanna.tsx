import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { Seo } from "@/components/site/Seo";
import { MagneticButton } from "@/components/site/MagneticButton";
import { MeetJohannaSection } from "@/components/site/MeetJohannaSection";
import { JohannaFoundationSection } from "@/components/site/JohannaFoundationSection";
import { JohannaCapabilitiesSections } from "@/components/site/JohannaCapabilitiesSections";

const Johanna = () => (
  <Layout>
    <Seo
      title="Johanna Private AI | Ali Shahroz | Enterprise AI Solutions"
      description="Johanna is Global AI Group's private enterprise LLM — secure private AI for Australian organisations requiring data control, compliance and intelligent operations."
      path="/johanna"
    />
    <MeetJohannaSection variant="hero" />

    <JohannaFoundationSection />

    <JohannaCapabilitiesSections />

    <section className="relative overflow-hidden border-y border-hairline/60">
      <img
        src="/images/alishahroz-next-frontier-background.png"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-background/55" aria-hidden />
      <div className="relative container-x section-pad-lg">
        <div className="split-section">
          <div className="content-stack">
            <p className="eyebrow">Next Frontier</p>
            <h2 className="display-2">Industry intelligence is the next frontier.</h2>
          </div>
          <div className="content-stack text-lg text-muted-foreground leading-relaxed">
            <p>
              Global AI Group is building multiple private industry-specific LLMs tailored to sector language, workflows, operating realities and compliance needs.
            </p>
            <p>
              The ambition is a family of trusted models that feel native to the industries they serve — and unmistakably useful to the leaders running them.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="container-x section-pad-lg pb-28 md:pb-32">
      <div className="glass-panel p-10 md:p-16 lg:p-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 aurora" aria-hidden />
        <div className="relative">
          <h2 className="display-2">Discuss Private AI.</h2>
          <div className="mt-10 flex justify-center">
            <MagneticButton to="/contact">Start a Strategic Conversation <ArrowRight className="h-4 w-4" /></MagneticButton>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Johanna;