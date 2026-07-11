import { useCallback, useEffect, useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { communitySupport } from "@/data/content";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const accentBorder = (opacity: string) => `${communitySupport.accentColor}${opacity}`;

export const CommunitySupportSection = () => {
  const allImages = [
    {
      src: communitySupport.portrait,
      alt: "Ability Enabled community partnership",
      objectPosition: "object-center",
    },
    ...communitySupport.gallery,
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;
  const activeImage = activeIndex !== null ? allImages[activeIndex] : null;

  const goPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current - 1 + allImages.length) % allImages.length;
    });
  }, [allImages.length]);

  const goNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + 1) % allImages.length;
    });
  }, [allImages.length]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, goPrev, goNext]);

  return (
    <section className="border-y border-hairline/60 bg-surface/30">
      <div className="container-x section-pad">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="content-stack lg:col-span-7">
            <p className="eyebrow">{communitySupport.eyebrow}</p>
            <h2 className="display-2 max-w-2xl">{communitySupport.title}</h2>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              {communitySupport.description}
            </p>

            <ul className="space-y-3">
              {communitySupport.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground/90 md:text-base">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: communitySupport.accentColor }}
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={communitySupport.logoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block transition-opacity hover:opacity-85"
              aria-label="Visit Ability Heroes"
            >
              <img
                src={communitySupport.logo}
                alt="Ability Heroes"
                className="h-12 w-auto object-contain md:h-14"
              />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                className="absolute inset-0 rounded-card border pointer-events-none translate-x-2 translate-y-2"
                style={{ borderColor: accentBorder("44") }}
                aria-hidden
              />

              <div
                className="relative overflow-hidden rounded-card border bg-surface-elev p-2 shadow-[0_28px_70px_-32px_rgba(0,0,0,0.55)] sm:p-2.5"
                style={{
                  borderColor: accentBorder("55"),
                  boxShadow: `0 28px 70px -32px ${communitySupport.accentColor}33`,
                }}
              >
                <div
                  className="absolute inset-x-0 top-0 z-10 h-1 rounded-t-card"
                  style={{ backgroundColor: communitySupport.accentColor }}
                  aria-hidden
                />

                <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(0)}
                    className="group relative col-span-1 row-span-2 min-h-[220px] overflow-hidden rounded-card border border-hairline/50 text-left transition-colors hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:min-h-[280px]"
                    aria-label="View Ability Enabled community partnership"
                  >
                    <img
                      src={communitySupport.portrait}
                      alt="Ability Enabled community partnership"
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to top, hsl(var(--background) / 0.72) 0%, transparent 42%)",
                      }}
                      aria-hidden
                    />
                    <p className="absolute bottom-3 left-3 right-3 text-[10px] font-medium uppercase tracking-[0.18em] text-foreground/90 sm:text-[11px]">
                      Ability Enabled Partnership
                    </p>
                  </button>

                  {communitySupport.gallery.map((image, index) => (
                    <button
                      key={image.src}
                      type="button"
                      onClick={() => setActiveIndex(index + 1)}
                      className="group aspect-[4/3] overflow-hidden rounded-card border border-hairline/50 text-left transition-colors hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                      aria-label={`View ${image.alt}`}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        className={cn(
                          "h-full w-full object-cover transition-transform duration-300 group-hover:scale-105",
                          image.objectPosition ?? "object-center",
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <DialogContent className="max-w-[min(96vw,1100px)] gap-0 overflow-hidden border-hairline bg-background/95 p-2 sm:p-4">
          <DialogTitle className="sr-only">{activeImage?.alt ?? "Support gallery image"}</DialogTitle>

          {activeImage && (
            <div className="relative flex items-center justify-center">
              {allImages.length > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-hairline/70 bg-background/80 text-foreground transition-colors hover:border-primary/40 hover:bg-background"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[min(85vh,820px)] w-full object-contain"
              />

              {allImages.length > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-hairline/70 bg-background/80 text-foreground transition-colors hover:border-primary/40 hover:bg-background"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          )}

          {activeImage && allImages.length > 1 && activeIndex !== null && (
            <p className="mt-3 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {activeIndex + 1} / {allImages.length}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
