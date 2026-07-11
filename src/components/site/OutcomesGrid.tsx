import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { outcomesSection } from "@/data/content";

type OutcomesGridProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
};

export const OutcomesGrid = ({
  eyebrow = outcomesSection.eyebrow,
  title = outcomesSection.title,
  description = outcomesSection.description,
  className = "",
}: OutcomesGridProps) => {
  const [cardA, cardB, cardWide] = outcomesSection.cards;

  return (
    <section className={cn("container-x section-pad", className)}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display-2 mt-5 max-w-2xl">{title}</h2>
          {description && (
            <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">{description}</p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-6 lg:col-span-5 lg:gap-8">
          {outcomesSection.stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-right">
              <p className="text-3xl font-semibold tracking-tight text-primary md:text-4xl">{stat.value}</p>
              <p className="mt-2 text-xs leading-snug text-muted-foreground md:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <div className="h-full min-h-[360px] image-frame border border-hairline/50 glass-panel lg:min-h-[480px]">
            <img
              src={outcomesSection.image}
              alt="Enterprise AI strategy and intelligent operations in a modern workplace"
              width={800}
              height={520}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="grid gap-5 lg:col-span-7 lg:grid-rows-[auto_auto]">
          <div className="grid gap-5 sm:grid-cols-2">
            {[cardA, cardB].map((card) => (
              <article
                key={card.title}
                className={cn(
                  "flex min-h-[240px] flex-col justify-between rounded-card border p-7 md:p-8",
                  card.variant === "primary"
                    ? "border-primary/30 bg-primary/10"
                    : "border-hairline/50 glass-panel",
                )}
              >
                <div>
                  <h3 className="font-display text-2xl leading-tight text-foreground">{card.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-[15px]">{card.description}</p>
                </div>
                <Link
                  to={card.href}
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-hairline/60 bg-background/40 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  Read More
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>

          <article className="flex min-h-[200px] flex-col justify-between rounded-card border border-hairline/50 glass-panel p-7 md:flex-row md:items-center md:gap-10 md:p-8">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl leading-tight text-foreground">{cardWide.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-[15px]">{cardWide.description}</p>
            </div>
            <Link
              to={cardWide.href}
              className="mt-8 inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-hairline/60 bg-background/40 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary md:mt-0"
            >
              Read More
              <ChevronRight className="h-4 w-4" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
};
