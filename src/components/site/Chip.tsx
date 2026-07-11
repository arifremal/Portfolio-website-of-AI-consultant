import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export const Chip = ({ children, className, tone = "default" }: { children: ReactNode; className?: string; tone?: "default" | "gold" | "blue" }) => (
  <span
    className={cn(
      "chip",
      tone === "gold" && "text-gold border-gold/30",
      tone === "blue" && "text-primary border-primary/30",
      className
    )}
  >
    {children}
  </span>
);