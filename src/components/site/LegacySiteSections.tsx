import { ExternalLink, Check } from "lucide-react";
import { HowItWorksSection } from "@/components/site/HowItWorksSection";
import { SectionHeader } from "@/components/site/SectionHeader";
import { OutcomesGrid } from "@/components/site/OutcomesGrid";
import { PartnershipGallery } from "@/components/site/PartnershipGallery";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  companies,
  humanAiModel,
  faqs,
  partnerships,
} from "@/data/content";

export const FaqSection = () => (
  <section className="border-y border-hairline/60 bg-surface/40">
    <div className="container-x py-24 md:py-32">
      <SectionHeader
        eyebrow="FAQ"
        title="Common Questions"
        description="Honest answers to the questions enterprise leaders ask most."
      />
      <Accordion type="single" collapsible className="mt-12 max-w-3xl">
        {faqs.map((faq, i) => (
          <AccordionItem key={faq.q} value={`faq-${i}`}>
            <AccordionTrigger className="text-left font-display text-lg">{faq.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

/** My Companies — rendered separately on homepage after AI Agents + Global Reach */
export const CompaniesSection = () => (
  <section className="container-x section-pad-lg">
    <SectionHeader eyebrow="My Companies" title="Digital Platforms Designed for Enterprise Growth" />
    <div className="mt-12 grid gap-6 md:grid-cols-2 md:items-stretch">
          {companies.map((company) => (
            <article
              key={company.name}
              className="relative flex h-full flex-col overflow-hidden rounded-card border p-8 transition-colors md:p-10"
              style={{
                borderColor: `${company.accentColor}55`,
                background: `linear-gradient(145deg, ${company.accentColor}18 0%, hsl(222 18% 9% / 0.95) 48%, hsl(222 22% 7% / 0.98) 100%)`,
                boxShadow: `0 24px 70px -36px ${company.accentColor}66, inset 0 1px 0 ${company.accentColor}22`,
              }}
            >
              <div
                className="absolute inset-x-0 top-0 h-1"
                style={{ backgroundColor: company.accentColor }}
                aria-hidden
              />
              <h3 className="font-display text-2xl md:text-3xl">{company.name}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{company.description}</p>
              <a
                href={company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm link-underline transition-opacity hover:opacity-80"
                style={{ color: company.accentColor }}
              >
                Visit site <ExternalLink className="h-4 w-4" />
              </a>
            </article>
          ))}
    </div>
  </section>
);

/** Sections from alishahroz.com — combined with the original homepage */
export const LegacySiteSections = () => {
  return (
    <>
      <HowItWorksSection />

      {/* Outcomes — animated icon grid */}
      <OutcomesGrid />

      {/* 80/20 model */}
      <section className="container-x section-pad">
        <div className="split-section lg:max-w-none">
          <div className="content-stack">
            <div>
              <h3 className="display-2">{humanAiModel.title}</h3>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-xl">{humanAiModel.subtitle}</p>
              <p className="mt-5 text-2xl md:text-3xl font-display text-primary">{humanAiModel.ratio}</p>
            </div>

            <div className="space-y-4">
              <p className="eyebrow">How It Works</p>
              <ul className="space-y-3">
                {humanAiModel.howItWorks.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                    <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="pt-2 text-muted-foreground italic">{humanAiModel.tagline}</p>
            </div>
          </div>

          <div className="relative min-h-[320px] sm:min-h-[400px] lg:min-h-[480px]">
            <div className="absolute inset-0 image-frame glass-panel">
              <img
                src="/images/alishahroz-ai-human-accountability.png"
                alt="AI execution with human oversight — enterprise automation and governance"
                width={800}
                height={640}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, hsl(var(--background) / 0.85) 0%, hsl(var(--background) / 0.2) 45%, transparent 70%)",
                }}
                aria-hidden
              />
            </div>

            <div className="absolute bottom-0 left-0 right-0 grid grid-cols-2 gap-3 p-4 sm:p-5">
              {humanAiModel.stats.map((stat) => (
                <div key={stat.label} className="glass-panel p-5 sm:p-6 text-center backdrop-blur-md bg-background/60">
                  <p className="font-display text-3xl sm:text-4xl text-primary">{stat.value}</p>
                  <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships gallery */}
      <section className="container-x section-pad-lg">
        <SectionHeader
          as="h3"
          eyebrow={partnerships.eyebrow}
          title={partnerships.title}
          description={partnerships.description}
        />
        <PartnershipGallery images={partnerships.images} />
      </section>
    </>
  );
};
