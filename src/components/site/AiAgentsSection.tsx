import { useCallback, useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { agentCategories } from "@/data/content";

const AUTO_SWITCH_MS = 5000;
const PAUSE_AFTER_MANUAL_MS = 10000;

type AiAgentsSectionProps = {
  title?: string;
  description?: string;
  showHandoff?: boolean;
  className?: string;
  id?: string;
};

export const AiAgentsSection = ({
  title = "Enterprise AI Agents That Move Work Forward",
  description = "Practical enterprise AI agents for sales, operations and finance — built to advance AI automation, reduce admin, and keep humans in control.",
  showHandoff = false,
  className,
  id,
}: AiAgentsSectionProps) => {
  const [activeAgentTab, setActiveAgentTab] = useState(agentCategories[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCategory = agentCategories.find((c) => c.id === activeAgentTab)!;

  const selectTab = useCallback((tabId: string) => {
    setActiveAgentTab(tabId);
    setIsPaused(true);

    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
    }

    pauseTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, PAUSE_AFTER_MANUAL_MS);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveAgentTab((current) => {
        const idx = agentCategories.findIndex((c) => c.id === current);
        const next = (idx + 1) % agentCategories.length;
        return agentCategories[next].id;
      });
    }, AUTO_SWITCH_MS);

    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) {
        clearTimeout(pauseTimerRef.current);
      }
    };
  }, []);

  return (
    <section
      id={id}
      className={cn("border-y border-hairline/60 bg-surface/40", className)}
    >
      <div className="container-x section-pad">
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="display-2">{title}</h2>
          {description && (
            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </header>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {agentCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectTab(cat.id)}
              className={cn(
                "relative overflow-hidden px-6 py-2.5 text-sm font-medium rounded-full border transition-all duration-300",
                activeAgentTab === cat.id
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_4px_20px_-4px_hsl(var(--primary)/0.5)]"
                  : "border-hairline/60 bg-surface-elev/50 text-muted-foreground hover:text-foreground hover:border-primary/30",
              )}
            >
              {cat.label}
              {activeAgentTab === cat.id && !isPaused && (
                <span
                  key={activeAgentTab}
                  className="absolute bottom-0 left-0 h-0.5 origin-left animate-tab-progress bg-primary-foreground/40"
                  aria-hidden
                />
              )}
            </button>
          ))}
        </div>

        <div
          key={activeCategory.id}
          className="mt-10 hidden animate-in fade-in duration-500 md:grid md:grid-cols-3 md:gap-6"
        >
          {activeCategory.agents.map((agent) => (
            <AgentCard
              key={agent.title}
              agent={agent}
              showHandoff={showHandoff}
            />
          ))}
        </div>

        <div key={`mobile-${activeCategory.id}`} className="mt-10 animate-in fade-in duration-500 md:hidden">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {activeCategory.agents.map((agent) => (
                <CarouselItem key={agent.title} className="pl-4 basis-[88%] sm:basis-[75%]">
                  <AgentCard
                    agent={agent}
                    showHandoff={showHandoff}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-2 border-hairline/60 bg-surface-elev/90" />
            <CarouselNext className="-right-2 border-hairline/60 bg-surface-elev/90" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

type AgentCardProps = {
  agent: (typeof agentCategories)[number]["agents"][number];
  showHandoff?: boolean;
};

const AgentCard = ({ agent, showHandoff }: AgentCardProps) => (
  <article className="grid min-h-[280px] grid-cols-[1fr_45%] overflow-hidden rounded-card border border-hairline/50 bg-surface-elev/80 shadow-[var(--shadow-glass)] transition-colors hover:border-primary/30 md:min-h-[300px] md:grid-cols-2">
    <div className="flex flex-col justify-center p-5 md:p-7">
      <h3 className="font-display text-base leading-tight text-foreground md:text-xl">{agent.title}</h3>
      <ul className="mt-5 space-y-3">
        {agent.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
              <Check className="h-3 w-3 text-primary" strokeWidth={3} />
            </span>
            <span className="text-sm text-muted-foreground leading-snug">{bullet}</span>
          </li>
        ))}
      </ul>
      {showHandoff && (
        <p className="mt-5 text-xs text-muted-foreground leading-relaxed">
          Designed for seamless handoff between AI and your human teams.
        </p>
      )}
    </div>

    <div className="relative h-full min-h-0 overflow-hidden">
      <img
        src={agent.image}
        alt={agent.imageAlt}
        width={400}
        height={600}
        className="absolute inset-0 h-full w-full object-cover object-top"
        loading="lazy"
        decoding="async"
      />
    </div>
  </article>
);
