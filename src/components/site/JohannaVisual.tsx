import { Check, Mic } from "lucide-react";
import { JohannaOrbCanvas } from "@/components/site/JohannaOrbCanvas";
import { cn } from "@/lib/utils";

const floatingBadges = [
  "Air gapped or VPC, no public APIs",
  "Full data control",
  "Australian and industry tuned",
] as const;

const desktopBadgePositions = [
  "left-4 top-3",
  "right-4 top-3",
  "bottom-2 left-1/2 -translate-x-1/2",
] as const;

const pillClass =
  "inline-flex items-center gap-1.5 rounded-full border border-hairline/60 bg-surface/95 px-3 py-1.5 text-[11px] font-medium leading-snug text-muted-foreground shadow-[0_10px_24px_-16px_rgba(0,0,0,0.55)] backdrop-blur sm:px-4";

const BadgePill = ({ text, className }: { text: string; className?: string }) => (
  <span className={cn(pillClass, className)}>
    <Check className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2.5} />
    {text}
  </span>
);

export const JohannaVisual = () => (
  <div className="group relative mx-auto w-full max-w-[430px] md:mt-8 md:h-[430px]">
    {/* Orb — centered on all breakpoints */}
    <div className="relative mx-auto flex h-[252px] w-[252px] shrink-0 items-center justify-center sm:h-[300px] sm:w-[300px] md:absolute md:left-1/2 md:top-0 md:h-[362px] md:w-[362px] md:-translate-x-1/2">
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-primary/20 bg-background shadow-[inset_0_0_60px_hsl(var(--primary)/0.15)]">
        <JohannaOrbCanvas />

        <div className="pointer-events-none absolute inset-[8%] rounded-full border border-primary/25 bg-[radial-gradient(circle,_hsl(var(--primary)/0.12)_0%,_transparent_70%)]" />

        <button
          type="button"
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-elegant)] ring-4 ring-primary/20 transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-16 sm:w-16"
          aria-label="Click to talk to Johanna"
        >
          <Mic className="h-5 w-5" />
        </button>
      </div>
    </div>

    {/* Mobile — badges stacked below circle so nothing clips */}
    <div className="mt-5 flex w-full flex-col items-start gap-2 px-1 md:hidden">
      {floatingBadges.map((text) => (
        <BadgePill key={text} text={text} />
      ))}
      <span className={pillClass}>
        <span className="text-primary">●</span>
        Click to talk
      </span>
    </div>

    {/* Desktop — floating badges around the orb */}
    {floatingBadges.map((text, index) => (
      <BadgePill
        key={text}
        text={text}
        className={cn("absolute z-20 hidden md:inline-flex", desktopBadgePositions[index])}
      />
    ))}

    <span
      className={cn(
        pillClass,
        "absolute bottom-12 left-1/2 z-20 hidden -translate-x-1/2 md:inline-flex",
      )}
    >
      <span className="text-primary">●</span>
      Click to talk
    </span>
  </div>
);
