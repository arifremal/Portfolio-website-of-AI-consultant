import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  serif?: boolean;
  as?: "h2" | "h3";
}

export const SectionHeader = ({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  serif = true,
  as: Heading = "h2",
}: SectionHeaderProps) => (
  <header className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
    {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
    <Heading className={cn(serif ? "display-2" : "text-3xl md:text-5xl font-light tracking-tight")}>{title}</Heading>
    {description && <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">{description}</p>}
  </header>
);