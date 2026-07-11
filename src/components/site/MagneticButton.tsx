import { Link } from "react-router-dom";
import { ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

interface Props {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export const MagneticButton = ({ to, href, children, variant = "primary", className, onClick, type }: Props) => {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const cls = cn(
    "btn-magnetic rounded-card text-[12px] uppercase tracking-[0.16em]",
    variant === "primary" ? "btn-primary" : "btn-ghost",
    className
  );

  const inner = (
    <span ref={ref} className="inline-flex items-center gap-2 transition-transform duration-300 ease-out">
      {children}
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={cls} onMouseMove={onMove} onMouseLeave={onLeave}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} onMouseMove={onMove} onMouseLeave={onLeave}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={cls} onMouseMove={onMove} onMouseLeave={onLeave}>
      {inner}
    </button>
  );
};