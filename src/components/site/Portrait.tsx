import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const Portrait = ({
  className = "",
  src,
  alt = siteConfig.portraitAlt,
  priority = false,
  frameClassName = "",
}: {
  className?: string;
  src?: string;
  alt?: string;
  priority?: boolean;
  frameClassName?: string;
}) => {
  const imageSrc = src ?? siteConfig.portraitImage;

  if (imageSrc) {
    return (
      <div className={cn("image-frame h-full w-full", frameClassName)}>
        <img
          src={imageSrc}
          alt={alt}
          width={800}
          height={600}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchpriority={priority ? "high" : undefined}
          className={cn("h-full w-full object-cover", className)}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={siteConfig.portraitAlt}
      className={cn("image-frame relative h-full w-full overflow-hidden", frameClassName, className)}
      style={{
        background:
          "linear-gradient(160deg, hsl(222 22% 12%), hsl(222 30% 6%) 60%, hsl(210 60% 14%))",
      }}
    >
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <div className="h-20 w-20 rounded-full border border-hairline mb-6 flex items-center justify-center text-2xl font-display text-muted-foreground">
          AS
        </div>
        <p className="eyebrow text-muted-foreground/80">Portrait Placeholder</p>
        <p className="mt-2 text-sm text-foreground/80">Portrait of Ali Shahroz</p>
        <p className="mt-1 text-[11px] text-muted-foreground">Replace via <code className="text-foreground/70">siteConfig.portraitImage</code></p>
      </div>
      <div className="absolute inset-3 border border-hairline/60 pointer-events-none rounded-[14px]" />
    </div>
  );
};
