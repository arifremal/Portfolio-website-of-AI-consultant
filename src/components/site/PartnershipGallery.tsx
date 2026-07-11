import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { PartnershipGalleryImage } from "@/data/content";

type PartnershipGalleryProps = {
  images: PartnershipGalleryImage[];
};

export const PartnershipGallery = ({ images }: PartnershipGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;
  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  const goPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const goNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + 1) % images.length;
    });
  }, [images.length]);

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
    <>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="aspect-square glass-panel group overflow-hidden text-left transition-colors hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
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

      <Dialog open={isOpen} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <DialogContent className="max-w-[min(96vw,1100px)] gap-0 overflow-hidden border-hairline bg-background/95 p-2 sm:p-4">
          <DialogTitle className="sr-only">
            {activeImage?.alt ?? "Partnership gallery image"}
          </DialogTitle>

          {activeImage && (
            <div className="relative flex items-center justify-center">
              {images.length > 1 && (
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

              {images.length > 1 && (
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

          {activeImage && images.length > 1 && activeIndex !== null && (
            <p className="mt-3 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {activeIndex + 1} / {images.length}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
