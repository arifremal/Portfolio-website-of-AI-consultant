import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Asterisk,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { EnterpriseAiFaqSection } from "@/components/site/EnterpriseAiFaqSection";
import { Layout } from "@/components/site/Layout";
import { Seo } from "@/components/site/Seo";
import { Chip } from "@/components/site/Chip";
import { siteConfig } from "@/config/site";
import { globalOfficeRegions } from "@/data/globalOffices";
import { cn } from "@/lib/utils";

const AREAS = [
  "Private AI",
  "Johanna",
  "Industry LLMs",
  "AI Agents",
  "Intelligent Operations",
  "Digital Growth",
  "AI Automation",
  "Enterprise AI Consulting",
  "Strategic Partnership",
  "Other",
];

type Field = "fullName" | "email" | "phone" | "area" | "message";

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Phone Number",
    value: "Email to schedule a call",
    href: `mailto:${siteConfig.email}?subject=Call%20request`,
  },
  {
    icon: Mail,
    label: "Email Address",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon – Fri: 9:00 AM – 6:00 PM AWST",
  },
  {
    icon: MapPin,
    label: "Office Address",
    value: "Level 28, 140 St Georges Terrace, Perth WA 6000",
  },
] as const;

const Contact = () => {
  const [values, setValues] = useState<Record<Field, string>>({
    fullName: "",
    email: "",
    phone: "",
    area: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: Field, v: string) => setValues((s) => ({ ...s, [k]: v }));

  const validate = () => {
    const e: Partial<Record<Field, string>> = {};
    if (!values.fullName.trim()) e.fullName = "Required";
    if (!values.email.trim()) e.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "Enter a valid email";
    if (!values.area) e.area = "Choose one";
    if (!values.message.trim() || values.message.trim().length < 10) e.message = "A short note please";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const fieldClass =
    "w-full min-h-[48px] rounded-control border border-hairline/80 bg-primary/[0.06] px-4 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/50 focus:bg-primary/[0.1] focus:ring-2 focus:ring-primary/20";
  const labelClass = "mb-2 block text-sm font-medium text-foreground/90";

  return (
    <Layout>
      <Seo
        title="Contact Ali Shahroz | Enterprise AI Strategy Consultation"
        description="Contact Ali Shahroz, Director of Operations at Global AI Group, to discuss private AI, enterprise AI agents, intelligent operations and digital transformation."
        path="/contact"
      />

      <section className="container-x pt-20 md:pt-28 pb-16 md:pb-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr] lg:items-start lg:gap-10 xl:gap-14">
          <aside className="glass-panel h-fit p-8 md:p-10 reveal">
            <h2 className="font-display text-2xl md:text-3xl text-foreground">Contact Information</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Our team is ready to assist you with any inquiries. Reach out through any of the channels below.
            </p>

            <ul className="mt-8 divide-y divide-hairline/70">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-4 py-6 first:pt-0 last:pb-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-sm font-semibold text-primary">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-1 block text-sm leading-relaxed text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          {/* Contact Form */}
          <div
            className="rounded-card border border-hairline/60 p-8 md:p-10 lg:p-12 reveal reveal-delay-1"
            style={{
              background:
                "linear-gradient(145deg, hsl(var(--surface-elev) / 0.95), hsl(var(--surface) / 0.85)), var(--gradient-gold)",
            }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-hairline/80 bg-background/40 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <Asterisk className="h-3.5 w-3.5 text-primary" />
              Get In Touch
            </div>

            <h2 className="mt-6 font-display text-3xl md:text-4xl lg:text-[2.75rem] text-foreground leading-tight">
              Get In Touch
            </h2>
            <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-muted-foreground">
              For private AI, intelligent operations, enterprise AI agents, digital platforms and growth initiatives.
              Share enough context to make the conversation worth your time.
            </p>

            {submitted ? (
              <div className="mt-12 py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
                  <Check className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-3xl md:text-4xl mt-8">Thank you, {values.fullName.split(" ")[0]}.</h3>
                <p className="mt-6 text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
                  Your note has been received. You'll hear back personally.
                </p>
                <p className="mt-3 text-xs text-muted-foreground/70">(Demo form — no message was sent.)</p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setValues({ fullName: "", email: "", phone: "", area: "", message: "" });
                  }}
                  className="mt-10 inline-flex min-h-[44px] items-center gap-2 rounded-card border border-hairline px-6 py-3 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:border-foreground/50"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-10 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="fullName">
                      Name
                    </label>
                    <input
                      id="fullName"
                      className={fieldClass}
                      placeholder="Your name"
                      value={values.fullName}
                      onChange={(e) => set("fullName", e.target.value)}
                      aria-invalid={!!errors.fullName}
                    />
                    {errors.fullName && <p className="mt-1.5 text-xs text-destructive">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={fieldClass}
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="phone">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className={fieldClass}
                      placeholder="Optional"
                      value={values.phone}
                      onChange={(e) => set("phone", e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <label className={labelClass} htmlFor="area">
                      Service You're Interested In
                    </label>
                    <select
                      id="area"
                      className={`${fieldClass} appearance-none pr-10`}
                      value={values.area}
                      onChange={(e) => set("area", e.target.value)}
                      aria-invalid={!!errors.area}
                    >
                      <option value="" className="bg-background">
                        Select a service
                      </option>
                      {AREAS.map((a) => (
                        <option key={a} value={a} className="bg-background">
                          {a}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-[2.65rem] h-4 w-4 text-muted-foreground" />
                    {errors.area && <p className="mt-1.5 text-xs text-destructive">{errors.area}</p>}
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className={`${fieldClass} resize-none`}
                    placeholder="Tell us about your initiative..."
                    value={values.message}
                    onChange={(e) => set("message", e.target.value)}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="group mt-2 inline-flex min-h-[48px] items-center gap-3 rounded-card bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-all hover:bg-primary-glow hover:shadow-[0_20px_50px_-20px_hsl(var(--primary)_/_0.55)] hover:-translate-y-px"
                >
                  Send Message
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/15 transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="relative overflow-hidden border-t border-hairline/40 section-pad">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(var(--primary) / 0.12), transparent 70%), radial-gradient(ellipse 60% 50% at 80% 100%, hsl(var(--gold) / 0.08), transparent 60%)",
          }}
        />

        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center reveal">
            <Chip tone="blue" className="mb-6">
              Where We Operate
            </Chip>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">Office locations</h2>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-muted-foreground">
              With presence in Perth, across Australia, and internationally, we support partners face to face and
              remotely.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4 reveal reveal-delay-1">
            {globalOfficeRegions.map((office, index) => {
              const isGradient = index % 2 === 1;

              return (
                <article
                  key={office.id}
                  className={cn(
                    "relative flex min-h-[260px] flex-col rounded-card p-6 md:p-7 transition-transform duration-300 hover:-translate-y-1",
                    isGradient
                      ? "border border-primary/30 text-primary-foreground shadow-[0_24px_60px_-30px_hsl(var(--primary)_/_0.45)]"
                      : "glass-panel",
                  )}
                  style={
                    isGradient
                      ? {
                          background:
                            "linear-gradient(145deg, hsl(var(--primary) / 0.95), hsl(230 70% 42% / 0.95))",
                        }
                      : undefined
                  }
                >
                  <div className="flex items-start justify-between gap-3">
                    <p
                      className={cn(
                        "text-[10px] font-semibold uppercase tracking-[0.22em]",
                        isGradient ? "text-primary-foreground/75" : "text-primary",
                      )}
                    >
                      {office.region}
                    </p>
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                        isGradient ? "bg-primary-foreground/15" : "border border-primary/30 bg-primary/10",
                      )}
                    >
                      <MapPin
                        className={cn("h-4 w-4", isGradient ? "text-primary-foreground" : "text-primary")}
                        strokeWidth={1.75}
                      />
                    </div>
                  </div>

                  <h3
                    className={cn(
                      "mt-4 font-display text-2xl md:text-[1.65rem] leading-tight",
                      isGradient ? "text-primary-foreground" : "text-foreground",
                    )}
                  >
                    {office.headline}
                  </h3>

                  <address
                    className={cn(
                      "mt-4 flex-1 space-y-0.5 text-sm not-italic leading-relaxed",
                      isGradient ? "text-primary-foreground/85" : "text-muted-foreground",
                    )}
                  >
                    {office.address.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </address>

                  {office.id === "australia" && (
                    <p
                      className={cn(
                        "mt-4 text-sm font-semibold",
                        isGradient ? "text-primary-foreground" : "text-foreground/90",
                      )}
                    >
                      Sydney · Melbourne
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <EnterpriseAiFaqSection />
    </Layout>
  );
};

export default Contact;
