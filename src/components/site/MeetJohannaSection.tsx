import { ArrowRight, Check, Lock } from "lucide-react";
import { JohannaVisual } from "@/components/site/JohannaVisual";
import { MagneticButton } from "@/components/site/MagneticButton";
import { cn } from "@/lib/utils";

const features = [
  "Deploy air-gapped or inside your VPC. Run AI without relying on public LLMs or external APIs.",
  "Full data control: your information stays within your own secure environment.",
  "Enhanced with domain-specific Australian business datasets to support high-accuracy enterprise workflows.",
];

type MeetJohannaSectionProps = {
  variant?: "section" | "hero";
  className?: string;
  title?: string;
};

export const MeetJohannaSection = ({
  variant = "section",
  className,
  title = "Private AI Built for Enterprise Confidence",
}: MeetJohannaSectionProps) => {
  const isHero = variant === "hero";
  const HeadingTag = isHero ? "h1" : "h2";

  return (
    <section
      className={cn(
        isHero ? "border-b border-hairline/60 bg-surface/30" : "border-y border-hairline/60 bg-surface/30",
        className,
      )}
    >
      <div className={cn("container-x", isHero ? "pb-16 pt-20 md:pb-24 md:pt-28" : "section-pad-lg")}>
        <div className="relative overflow-hidden rounded-card border border-hairline/50 bg-surface-elev/80 shadow-[var(--shadow-glass)] transition-colors hover:border-primary/25">
          <div className="pointer-events-none absolute inset-0 aurora opacity-[0.07]" aria-hidden />
          <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" aria-hidden />

          <div className="relative grid md:grid-cols-2 md:items-center">
            <div className="order-2 md:order-none flex items-center justify-center overflow-visible border-b border-hairline/50 px-4 py-6 sm:px-7 sm:py-8 md:border-b-0 md:border-r md:p-9">
              <JohannaVisual />
            </div>

            <div className="contents md:flex md:flex-col md:justify-center md:col-start-2 md:row-start-1 md:gap-6">
              <div className="order-1 px-5 pt-7 text-left sm:px-7 md:p-9 md:pb-0 lg:px-10 lg:pt-10 lg:pb-0">
                <HeadingTag className="font-display text-[38px] leading-[1.05] text-primary md:mt-0 md:text-[52px] md:leading-[1.02]">
                  {title}
                </HeadingTag>
                <p className="mt-3 font-display text-xl text-foreground/90 md:text-2xl">Meet Johanna.</p>
              </div>

              <div className="order-3 flex flex-col items-start gap-6 px-5 pb-7 text-left sm:px-7 md:px-9 md:pb-9 lg:px-10 lg:pb-10">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  <Lock className="h-3.5 w-3.5" />
                  Enterprise Private LLM
                </span>

                <p className="mt-4 text-lg font-medium text-foreground">
                  Our private enterprise LLM, built for Australian organisations.
                </p>

                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Our 13B model is designed for organisations that require full data control, compliance, privacy, and security.
                </p>

                <ul className="mt-8 w-full space-y-4">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                        <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.5} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  {isHero ? (
                    <MagneticButton to="/contact">
                      Start a Strategic Conversation <ArrowRight className="h-4 w-4" />
                    </MagneticButton>
                  ) : (
                    <MagneticButton to="/johanna">
                      Meet Johanna <ArrowRight className="h-4 w-4" />
                    </MagneticButton>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
