import { industrySectors } from "@/data/industrySectors";

export const IndustrySectorGrid = () => (
  <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
    {industrySectors.map((sector) => (
      <article key={sector.title} className="group">
        <div className="image-frame aspect-[4/3] border border-hairline/40 bg-surface/60 shadow-[0_8px_32px_-12px_hsl(0_0%_0%_/_0.4)]">
          <img
            src={sector.image}
            alt={sector.alt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
        <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">{sector.title}</h3>
        <p className="mt-1 text-sm text-gold/75">{sector.subtitle}</p>
      </article>
    ))}
  </div>
);
