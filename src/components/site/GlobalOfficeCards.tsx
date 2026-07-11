import { cn } from "@/lib/utils";
import { globalOfficeRegions } from "@/data/globalOffices";

type GlobalOfficeCardsProps = {
  activeRegionId?: string | null;
  onRegionHover?: (regionId: string | null) => void;
};

export const GlobalOfficeCards = ({ activeRegionId, onRegionHover }: GlobalOfficeCardsProps) => (
  <div className="grid gap-6 sm:grid-cols-2 sm:items-stretch">
    {globalOfficeRegions.map((office) => (
      <article
        key={office.id}
        className={cn(
          "glass-panel flex h-full flex-col p-7 transition-all duration-500",
          activeRegionId === office.id && "border-primary/50 shadow-[0_0_40px_-12px_hsl(var(--primary)_/_0.35)]",
          activeRegionId && activeRegionId !== office.id && "opacity-60",
        )}
        onMouseEnter={() => onRegionHover?.(office.id)}
        onMouseLeave={() => onRegionHover?.(null)}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{office.region}</p>
            <h3 className="mt-2 font-display text-xl md:text-2xl">{office.headline}</h3>
          </div>
          {office.badge ? (
            <span className="shrink-0 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-primary">
              {office.badge}
            </span>
          ) : (
            <span
              className={cn(
                "shrink-0 eyebrow",
                office.accent === "gold" ? "text-gold" : "text-primary",
              )}
            >
              {office.cities.length > 1 ? office.cities.join(" · ") : office.cities[0]}
            </span>
          )}
        </div>

        <address className="mt-5 space-y-1 text-sm not-italic text-muted-foreground leading-relaxed">
          {office.address.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </address>

        {office.id === "australia" && (
          <p className="mt-3 text-sm font-medium text-foreground/80">Sydney · Melbourne</p>
        )}

        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{office.description}</p>
      </article>
    ))}
  </div>
);
