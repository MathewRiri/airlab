import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const primaryNav = [
  { to: "/research", label: "Research" },
  { to: "/public-sector", label: "Public sector" },
  { to: "/programmes", label: "Programmes" },
  { to: "/insights", label: "Insights" },
  { to: "/about", label: "About" },
] as const;

const mobileExtra = [
  { to: "/team", label: "Team and governance" },
  { to: "/contact", label: "Contact" },
] as const;

function isActive(path: string, to: string) {
  return path === to || path.startsWith(`${to}/`);
}

export function Header() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="site-container flex h-16 items-center justify-between gap-6 md:h-19">
        <Link to="/" className="flex items-baseline gap-2.5" aria-label="AIRLAB home">
          <span className="font-display text-xl font-extrabold tracking-tight text-primary">AIRLAB</span>
          <span className="eyebrow hidden text-muted-foreground sm:inline">Nairobi</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "text-sm font-medium text-foreground/75 hover:text-accent",
                isActive(path, item.to) && "text-accent",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink to="/contact" variant="primary" className="hidden md:inline-flex">
            Work with us
          </ButtonLink>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-primary lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="absolute inset-x-0 top-full border-b border-border bg-background lg:hidden">
          <div className="site-container flex flex-col">
            {[...primaryNav, ...mobileExtra].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex min-h-11 items-center justify-between border-b border-border py-3 text-base font-medium text-foreground",
                  isActive(path, item.to) && "text-accent",
                )}
              >
                {item.label}
                <ArrowUpRight className="size-4 text-accent" aria-hidden />
              </Link>
            ))}
            <div className="py-4">
              <ButtonLink to="/contact" variant="primary" className="w-full justify-center">
                Work with us
              </ButtonLink>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

const buttonVariants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  ghost: "border border-border bg-transparent text-primary hover:border-primary/40 hover:bg-muted",
  cyan: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
  outlineNavy:
    "border border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10",
} as const;

export function ButtonLink({
  to,
  variant = "primary",
  children,
  className,
  external,
}: {
  to: string;
  variant?: keyof typeof buttonVariants;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  const classNames = cn(
    "inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold",
    buttonVariants[variant],
    className,
  );
  const icon = to.startsWith("#") ? (
    <ArrowDown className="size-4" aria-hidden />
  ) : (
    <ArrowUpRight className="size-4" aria-hidden />
  );

  if (external || to.startsWith("http") || to.startsWith("#")) {
    return (
      <a href={to} className={classNames} {...(external || to.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link to={to as never} className={classNames}>
      {children}
      {icon}
    </Link>
  );
}

export function TextLink({
  to,
  children,
  tone = "accent",
  external,
}: {
  to: string;
  children: React.ReactNode;
  tone?: "accent" | "cyan";
  external?: boolean;
}) {
  const classNames = cn(
    "inline-flex items-center gap-2 text-sm font-semibold hover:underline",
    tone === "cyan" ? "text-secondary" : "text-accent",
  );
  const icon = <ArrowUpRight className="size-4" aria-hidden />;
  if (external || to.startsWith("http")) {
    return (
      <a href={to} className={classNames} target="_blank" rel="noreferrer">
        {children}
        {icon}
      </a>
    );
  }
  return (
    <Link to={to as never} className={classNames}>
      {children}
      {icon}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="site-container section-pad grid-footer !pb-10">
        <div>
          <p className="font-display text-xl font-extrabold tracking-tight">AIRLAB</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/65">
            The AI research lab at the Kenya School of Government. We test systems before they reach citizens, publish what we find, and train the people who deploy them.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-primary-foreground/65">
            Kenya School of Government
            <br />
            Lower Kabete, Nairobi, Kenya
          </p>
        </div>
        <nav aria-label="Research">
          <p className="eyebrow text-secondary">Research</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/research" className="text-primary-foreground/80 hover:text-primary-foreground">
                Research themes
              </Link>
            </li>
            <li>
              <Link to="/public-sector" className="text-primary-foreground/80 hover:text-primary-foreground">
                Public sector
              </Link>
            </li>
            <li>
              <Link to="/insights" className="text-primary-foreground/80 hover:text-primary-foreground">
                Insights
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="The lab">
          <p className="eyebrow text-secondary">The lab</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/about" className="text-primary-foreground/80 hover:text-primary-foreground">
                About
              </Link>
            </li>
            <li>
              <Link to="/team" className="text-primary-foreground/80 hover:text-primary-foreground">
                Team and governance
              </Link>
            </li>
            <li>
              <Link to="/programmes" className="text-primary-foreground/80 hover:text-primary-foreground">
                Programmes
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow text-secondary">Work with us</p>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/65">
            Ministries, regulators, universities, and companies with a problem that can be tested.
          </p>
          <div className="mt-5">
            <ButtonLink to="/contact" variant="cyan">
              Start a conversation
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="site-container flex flex-col gap-2 py-5 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AIRLAB. Hosted at the Kenya School of Government.</p>
          <p>A partnership with Cyberpro Foundation.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="hero-pad border-b border-border bg-background">
      <div className="site-container">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h1 className="type-page mt-4 max-w-3xl text-primary">{title}</h1>
        <p className="lead mt-5 text-muted-foreground">{lede}</p>
      </div>
    </header>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  note,
  dark = false,
  titleId,
}: {
  eyebrow?: string;
  title: string;
  note?: string;
  dark?: boolean;
  titleId?: string;
}) {
  return (
    <div className="grid-intro">
      <div>
        {eyebrow ? <p className={cn("eyebrow", dark ? "text-secondary" : "text-accent")}>{eyebrow}</p> : null}
        <h2 id={titleId} className={cn("type-section max-w-xl", eyebrow ? "mt-4" : "", dark ? "text-primary-foreground" : "text-primary")}>
          {title}
        </h2>
      </div>
      {note ? (
        <p className={cn("max-w-md text-sm leading-relaxed lg:justify-self-end lg:text-right", dark ? "text-primary-foreground/65" : "text-muted-foreground")}>
          {note}
        </p>
      ) : null}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="section-pad bg-background" aria-label="Collaborate">
      <div className="site-container">
        <div className="rounded-lg bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-14">
          <p className="eyebrow text-secondary">Collaborate</p>
          <h2 className="type-cta mt-4 max-w-xl text-primary-foreground">Bring us a problem worth researching.</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/65 sm:text-base">
            We work with ministries, regulators, universities, and companies when the question can be tested and the result can be written down.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contact" variant="cyan">
              Partner with AIRLAB
            </ButtonLink>
            <ButtonLink to="/research" variant="outlineNavy">
              Read our research
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone =
    status === "Applications open"
      ? "bg-secondary/15 text-accent"
      : status === "Upcoming"
        ? "bg-accent/10 text-accent"
        : "bg-muted text-muted-foreground";
  return <span className={cn("text-tag rounded-full px-2.5 py-1", tone)}>{status}</span>;
}
