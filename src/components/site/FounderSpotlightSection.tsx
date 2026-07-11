import { about, aboutPage } from "@/data/content";
import { cn } from "@/lib/utils";

export const FounderSpotlightSection = ({ className }: { className?: string }) => (
  <section className={cn("border-y border-hairline/60 bg-surface/40", className)}>
    <div className="container-x section-pad">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="image-frame border border-hairline/60 bg-surface-elev shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <div className="aspect-[4/5]">
              <img
                src={aboutPage.portrait}
                alt="Ali Shahroz, Director of Operations at Global AI Group"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="content-stack">
          <h2 className="display-1">{about.title}</h2>
          <p className="text-lg font-medium text-primary md:text-xl">{about.role}</p>

          <p className="font-display text-2xl leading-snug text-foreground md:text-[1.75rem] md:leading-[1.35] lg:text-3xl max-w-xl">
            {about.paragraphs[0]}
          </p>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {about.paragraphs[1]}
          </p>

          <p className="text-sm font-medium tracking-wide text-foreground/80 md:text-base">
            — Ali Shahroz, founder of Global AI Group
          </p>
        </div>
      </div>
    </div>
  </section>
);
