import { cn } from "@/lib/utils";
import { images } from "@/data/images";

const collageImages = [
  {
    src: images.visionGallery.leadershipTeam,
    alt: "Global AI Group leadership team",
    objectPosition: "object-top",
  },
  {
    src: images.visionGallery.celebrationEvent,
    alt: "Global AI Group celebration event",
    objectPosition: "object-top",
  },
  {
    src: images.visionGallery.teamGathering,
    alt: "Global AI Group leadership team celebrating together at a professional event",
    objectPosition: "object-top",
    featured: true,
  },
  {
    src: images.visionGallery.teamEvent,
    alt: "Global AI Group team at an event",
    objectPosition: "object-[center_25%]",
  },
  {
    src: images.visionGallery.advisoryTeam,
    alt: "Global AI Group advisory team",
    objectPosition: "object-top",
  },
] as const;

type GalleryImageProps = {
  src: string;
  alt: string;
  objectPosition?: string;
  featured?: boolean;
  className?: string;
};

const GalleryImage = ({ src, alt, objectPosition = "object-top", featured, className }: GalleryImageProps) => (
  <div
    className={cn(
      "group relative h-full min-h-0 overflow-hidden rounded-card border border-hairline/60 bg-surface-elev shadow-[0_8px_24px_rgba(0,0,0,0.25)]",
      featured && "shadow-[0_16px_40px_rgba(0,0,0,0.35)]",
      className
    )}
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn(
        "absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]",
        objectPosition
      )}
    />
  </div>
);

export const VisionGalleryHero = () => {
  const [topLeft, bottomLeft, featured, topRight, bottomRight] = collageImages;

  return (
    <div className="mt-16 md:mt-20 reveal reveal-delay-3">
      <div className="glass-panel p-2.5 sm:p-3 md:p-4">
        <div className="hidden lg:grid lg:h-[min(440px,52vw)] lg:max-h-[480px] lg:grid-cols-[1fr_2.35fr_1fr] lg:grid-rows-2 lg:gap-3 xl:h-[460px] xl:gap-3.5">
          <div className="col-start-1 row-start-1 min-h-0">
            <GalleryImage {...topLeft} />
          </div>
          <div className="col-start-1 row-start-2 min-h-0">
            <GalleryImage {...bottomLeft} />
          </div>
          <div className="col-start-2 row-span-2 row-start-1 min-h-0">
            <GalleryImage {...featured} featured />
          </div>
          <div className="col-start-3 row-start-1 min-h-0">
            <GalleryImage {...topRight} />
          </div>
          <div className="col-start-3 row-start-2 min-h-0">
            <GalleryImage {...bottomRight} />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:gap-3 md:gap-3.5 lg:hidden">
          <div className="aspect-[16/10] min-h-0 w-full sm:aspect-[5/3]">
            <GalleryImage {...featured} featured className="h-full" />
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-2.5 sm:gap-3 md:gap-3.5">
            {[topLeft, bottomLeft, topRight, bottomRight].map((image) => (
              <div key={image.src} className="aspect-[5/4] min-h-0">
                <GalleryImage {...image} className="h-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
