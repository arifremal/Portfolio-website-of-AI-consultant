import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "backdrop-blur-xl bg-background/70 border-b border-hairline/60" : "bg-transparent"
      )}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="group flex items-center gap-3" aria-label="Ali Shahroz — Home">
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
          <span className="text-sm tracking-[0.22em] uppercase">
            Ali <span className="text-muted-foreground">Shahroz</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9" aria-label="Main navigation">
          {siteConfig.nav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              className={({ isActive }) =>
                cn(
                  "text-[13px] tracking-wide text-muted-foreground hover:text-foreground transition-colors link-underline",
                  isActive && "text-foreground"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={siteConfig.cta.href}
            className="hidden md:inline-flex btn-magnetic btn-primary text-[12px] tracking-[0.14em] uppercase px-5 py-3"
          >
            {siteConfig.cta.label}
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 min-h-[44px] items-center justify-center rounded-control border border-hairline text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-out",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="container-x pb-8 pt-2">
          <div className="glass-panel p-6">
            <ul className="flex flex-col divide-y divide-hairline/60">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    end={item.href === "/"}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between py-4 text-base tracking-wide",
                        isActive ? "text-foreground" : "text-muted-foreground"
                      )
                    }
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-muted-foreground">→</span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link
              to={siteConfig.cta.href}
              className="mt-6 inline-flex w-full justify-center btn-magnetic btn-primary text-[12px] uppercase tracking-[0.14em]"
            >
              {siteConfig.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
