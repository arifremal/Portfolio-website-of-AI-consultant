import { Link } from "react-router-dom";
import { ArrowRight, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { siteConfig } from "@/config/site";
import { globalOfficeRegions } from "@/data/globalOffices";

const CONTACT_ROWS = [
  {
    icon: Phone,
    text: "Email to schedule a call",
    href: `mailto:${siteConfig.email}?subject=Call%20request`,
  },
  {
    icon: MapPin,
    text: "Perth, Western Australia",
  },
  {
    icon: Mail,
    text: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    text: "Mon – Fri: 9:00 AM – 6:00 PM AWST",
  },
] as const;

const SOCIAL_LINKS = [
  { icon: Facebook, label: "Facebook", href: siteConfig.social.facebook },
  { icon: Instagram, label: "Instagram", href: siteConfig.social.instagram },
  { icon: Linkedin, label: "LinkedIn", href: siteConfig.social.linkedin },
  { icon: Twitter, label: "Twitter", href: siteConfig.social.twitter },
] as const;

export const Footer = () => {
  return (
    <footer className="mt-32 border-t border-hairline/40 bg-surface/40">
      {/* Get In Touch banner */}
      <div className="container-x pt-16 md:pt-20 pb-12 md:pb-16">
        <Link to="/contact" className="group mx-auto block w-fit text-center">
          <span className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-[0.06em] text-primary transition-colors group-hover:text-primary-glow">
            Get In Touch
          </span>
          <span className="mt-4 block h-1 w-full rounded-full bg-primary transition-all group-hover:bg-primary-glow group-hover:shadow-[0_0_24px_hsl(var(--primary)_/_0.45)]" />
        </Link>
      </div>

      {/* Main columns */}
      <div className="container-x pb-14 md:pb-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand & social */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
              <span className="text-sm font-medium uppercase tracking-[0.22em]">
                Ali <span className="text-muted-foreground">Shahroz</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {siteConfig.tagline} Strategic AI leadership across private intelligence, intelligent operations,
              and global growth initiatives.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-base font-semibold text-foreground">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-semibold text-foreground">Contact Us</h3>
            <ul className="mt-5 space-y-4">
              {CONTACT_ROWS.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex gap-3">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} />
                  {href ? (
                    <a
                      href={href}
                      className="text-sm leading-relaxed text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm leading-relaxed text-muted-foreground">{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Global Reach */}
          <div>
            <h3 className="text-base font-semibold text-foreground">Global Reach</h3>
            <ul className="mt-5 space-y-3">
              {globalOfficeRegions.map((office) => (
                <li key={office.id} className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <p className="text-sm text-foreground/90">{office.headline}</p>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground/80">
                      {office.region}
                      {office.id === "australia" && " · Sydney · Melbourne"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              to="/global-reach"
              className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-primary transition-colors hover:text-primary-glow"
            >
              Full office details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-hairline/50">
        <div className="container-x py-6 text-center">
          <p className="text-xs text-muted-foreground tracking-wide">
            Copyright © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.title}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
