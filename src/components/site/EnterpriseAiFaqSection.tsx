import { Helmet } from "react-helmet-async";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { enterpriseAiFaqs, leftColumnFaqs, rightColumnFaqs } from "@/data/contactFaqs";
import { cn } from "@/lib/utils";

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: enterpriseAiFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

type FaqColumnProps = {
  items: typeof enterpriseAiFaqs;
  className?: string;
};

const FaqColumn = ({ items, className }: FaqColumnProps) => (
  <div className={cn("min-w-0", className)}>
    {items.map((faq) => {
      const questionId = `enterprise-ai-faq-q-${faq.id}`;
      const answerId = `enterprise-ai-faq-a-${faq.id}`;

      return (
        <AccordionPrimitive.Item
          key={faq.id}
          value={faq.id}
          className="border-b border-hairline/60 last:border-b-0"
        >
          <h3 className="m-0">
            <AccordionPrimitive.Trigger
              id={questionId}
              aria-controls={answerId}
              className="group flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base md:text-lg leading-snug transition-all hover:text-foreground/90 [&[data-state=open]>svg]:rotate-180"
            >
              <span className="flex-1 pr-2">{faq.question}</span>
              <ChevronDown className="h-4 w-4 shrink-0 text-primary transition-transform duration-200" />
            </AccordionPrimitive.Trigger>
          </h3>
          <AccordionPrimitive.Content
            id={answerId}
            role="region"
            aria-labelledby={questionId}
            className="overflow-hidden text-sm md:text-[15px] text-muted-foreground leading-relaxed data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
          >
            <p className="pb-5">{faq.answer}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      );
    })}
  </div>
);

export const EnterpriseAiFaqSection = () => (
  <section
    id="enterprise-ai-faqs"
    className="border-t border-hairline/60 bg-surface/40"
    aria-labelledby="enterprise-ai-faqs-heading"
  >
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(faqPageSchema)}</script>
    </Helmet>

    <div className="container-x section-pad">
      <header className="mx-auto max-w-3xl text-center reveal">
        <p className="eyebrow mb-6">FAQ</p>
        <h2 id="enterprise-ai-faqs-heading" className="display-2">
          Frequently Asked Questions About Enterprise AI
        </h2>
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
          Explore common questions about private AI, enterprise AI agents, intelligent operations and AI strategy. For
          a more specific discussion, use the contact form to start a conversation.
        </p>
      </header>

      <AccordionPrimitive.Root type="single" collapsible className="mt-12 md:mt-14 reveal reveal-delay-1">
        <div className="grid gap-0 md:grid-cols-2 md:gap-x-12 lg:gap-x-16">
          <FaqColumn items={leftColumnFaqs} />
          <FaqColumn items={rightColumnFaqs} className="md:border-l md:border-hairline/40 md:pl-12 lg:pl-16" />
        </div>
      </AccordionPrimitive.Root>
    </div>
  </section>
);
