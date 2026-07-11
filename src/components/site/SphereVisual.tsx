import type { CSSProperties } from "react";
import { siteConfig } from "@/config/site";

const ORBIT_DOTS = [
  { radius: 118, duration: 22, reverse: false },
  { radius: 146, duration: 27, reverse: true },
  { radius: 174, duration: 32, reverse: false },
  { radius: 202, duration: 38, reverse: true },
  { radius: 230, duration: 44, reverse: false },
  { radius: 258, duration: 50, reverse: true },
] as const;

type SphereVisualProps = {
  variant?: "orb" | "portrait";
  portraitSrc?: string;
  portraitAlt?: string;
  priority?: boolean;
};

export const SphereVisual = ({
  variant = "orb",
  portraitSrc = siteConfig.portraitImage,
  portraitAlt = siteConfig.portraitAlt,
  priority = false,
}: SphereVisualProps) => {
  const showPortrait = variant === "portrait" && portraitSrc;

  return (
    <div
      className={
        showPortrait
          ? "relative flex h-full w-full min-h-[420px] sm:min-h-[500px] items-center justify-center"
          : "relative mx-auto aspect-square w-full max-w-[min(100%,560px)] lg:ml-auto lg:mr-0"
      }
    >
      <div
        className={
          showPortrait
            ? "relative aspect-square w-full max-w-[min(100%,680px)]"
            : "relative h-full w-full"
        }
      >
      <div className="absolute inset-0 aurora opacity-50" aria-hidden />

      {/* Rotating orbital rings */}
      <div className="absolute inset-0 animate-spin-slow" aria-hidden>
        <div className="absolute inset-6 rounded-full border border-hairline/70" />
        <div className="absolute inset-16 rounded-full border border-hairline/50" />
        <div className="absolute inset-28 rounded-full border border-primary/30" />
        <div className="absolute inset-[7.5rem] rounded-full border border-hairline/35" />
      </div>

      <div className="absolute inset-0 animate-spin-slow-reverse" aria-hidden>
        <div className="absolute inset-10 rounded-full border border-dashed border-primary/15" />
        <div className="absolute inset-[8.25rem] rounded-full border border-primary/10" />
      </div>

      {/* Center — portrait or glowing orb */}
      <div className="absolute inset-0 flex items-center justify-center">
        {showPortrait ? (
          <div className="relative h-[72%] w-[72%]">
            <div
              className="absolute inset-[-5%] rounded-full animate-pulse-ring border border-primary/20"
              aria-hidden
            />
            <div
              className="absolute inset-[-5%] rounded-full animate-pulse-ring border border-primary/12"
              style={{ animationDelay: "1.5s" }}
              aria-hidden
            />
            <div
              className="absolute inset-0 rounded-full border border-primary/25 pointer-events-none z-10 translate-x-1.5 translate-y-1.5"
              aria-hidden
            />
            <div className="relative h-full w-full overflow-hidden rounded-full glass-panel shadow-[0_32px_80px_-32px_hsl(210_100%_50%_/_0.35)] ring-2 ring-primary/20">
              <img
                src={portraitSrc}
                alt={portraitAlt}
                width={680}
                height={680}
                fetchpriority={priority ? "high" : undefined}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover object-[center_34%] scale-[1.3]"
              />
              <div
                className="absolute inset-0 pointer-events-none rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 50% 88%, hsl(var(--background) / 0.55) 0%, transparent 48%), linear-gradient(to right, hsl(var(--background) / 0.15) 0%, transparent 20%)",
                }}
                aria-hidden
              />
              <p className="absolute bottom-[10%] left-0 right-0 z-20 text-center eyebrow text-foreground/85">
                Ali Shahroz
              </p>
            </div>
          </div>
        ) : (
          <div className="relative h-2/3 w-2/3" aria-hidden>
            <div className="absolute inset-[-8%] rounded-full animate-pulse-ring border border-primary/25" />
            <div
              className="absolute inset-[-8%] rounded-full animate-pulse-ring border border-primary/15"
              style={{ animationDelay: "1.5s" }}
            />
            <div
              className="relative h-full w-full rounded-full animate-float-slow"
              style={{
                background:
                  "radial-gradient(circle at 35% 30%, hsl(210 100% 70% / 0.6), hsl(210 80% 35% / 0.25) 42%, hsl(222 30% 6% / 0.95) 68%)",
                boxShadow:
                  "0 40px 120px -20px hsl(210 100% 50% / 0.4), inset -20px -40px 80px hsl(222 30% 4%), inset 8px 12px 40px hsl(210 100% 70% / 0.12)",
              }}
            />
          </div>
        )}
      </div>

      {/* Orbiting signal dots */}
      {ORBIT_DOTS.map((dot, i) => (
        <div
          key={i}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-orbit"
          style={
            {
              "--r": `${dot.radius}px`,
              animationDuration: `${dot.duration}s`,
              animationDirection: dot.reverse ? "reverse" : "normal",
            } as CSSProperties
          }
          aria-hidden
        >
          <div className="h-1.5 w-1.5 rounded-full bg-foreground shadow-[0_0_12px_hsl(var(--primary)),0_0_4px_hsl(var(--foreground))]" />
        </div>
      ))}

      {/* Frame accents */}
      <div className="absolute -bottom-2 -left-2 h-16 w-16 border-l border-b border-primary/60" aria-hidden />
      <div className="absolute -top-2 -right-2 h-16 w-16 border-r border-t border-gold/60" aria-hidden />

      {/* Small identity card — orb variant only */}
      {!showPortrait && (
        <div className="absolute bottom-6 left-0 z-20 w-[min(58%,220px)] glass-panel border border-hairline/60 p-3 shadow-[0_20px_50px_-24px_hsl(210_100%_50%_/_0.35)] backdrop-blur-sm">
          {siteConfig.portraitImage ? (
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-hairline">
                <img
                  src={siteConfig.portraitImage}
                  alt=""
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Ali Shahroz
                </p>
                <p className="mt-0.5 truncate text-xs text-foreground/85">Global AI Group</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline font-display text-sm text-muted-foreground">
                AS
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Portrait Placeholder
                </p>
                <p className="mt-0.5 truncate text-xs text-foreground/85">{siteConfig.portraitAlt}</p>
              </div>
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
};
