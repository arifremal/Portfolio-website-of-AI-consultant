import type { LucideIcon } from "lucide-react";
import { Globe, Layers, Shield, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const principles = [
  {
    title: "Private intelligence",
    body: "Owned, not rented. Built around the institution itself.",
    icon: Shield,
    animation: "outcome-icon-glow",
  },
  {
    title: "Human judgment",
    body: "Technology amplifies leadership — it does not replace it.",
    icon: Users,
    animation: "outcome-icon-pulse",
  },
  {
    title: "Exceptional operations",
    body: "The connective tissue that turns intent into outcomes.",
    icon: Layers,
    animation: "outcome-icon-rise",
  },
  {
    title: "Global market ambition",
    body: "A mindset built for the next era of growth.",
    icon: Globe,
    animation: "outcome-icon-bounce",
  },
] as const;

type PrincipleCardProps = {
  title: string;
  body: string;
  icon: LucideIcon;
  animation: string;
};

const PrincipleCard = ({ title, body, icon: Icon, animation }: PrincipleCardProps) => (
  <div className="glass-panel p-5 md:p-6 text-left transition-colors hover:border-primary/40">
    <div className="relative mb-5 inline-flex">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-foreground text-background shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
        <Icon className={cn("h-5 w-5", animation)} aria-hidden />
      </div>
      <span className={cn("absolute inset-0 rounded-xl outcome-ring", animation === "outcome-icon-glow" && "outcome-ring-slow")} aria-hidden />
    </div>
    <h3 className="font-display text-xl md:text-2xl">{title}</h3>
    <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">{body}</p>
  </div>
);

export const PrinciplesSection = () => (
  <section className="border-y border-hairline/60 bg-surface/40">
    <div className="container-x section-pad-lg">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-16">
        <div className="content-stack">
          <p className="eyebrow text-left">Principles</p>
          <h2 className="display-2 max-w-xl text-left">Built for the next era of leadership.</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((principle) => (
              <PrincipleCard key={principle.title} {...principle} />
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none lg:sticky lg:top-28">
          <div className="image-frame border border-hairline/60 bg-surface-elev shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <img
              src="/images/alishahroz-vision-global-growth-team.png"
              alt="Global business team and connected markets driving enterprise growth"
              className="aspect-[4/5] w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);
