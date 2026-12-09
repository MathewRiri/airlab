import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, MapPin, Users } from "lucide-react";
import { ButtonLink, CtaBand, SectionIntro, TextLink } from "@/components/site/chrome";
import { SiteIcon } from "@/components/site/icons";
import { PartnerSlider } from "@/components/site/partner-slider";
import { formatDate, latestInsights, sortedProgrammes, themes } from "@/lib/content";

const description =
  "AI research lab at the Kenya School of Government, Nairobi. We test how AI behaves in public institutions, publish the evidence, and train the people who deploy it.";

const organization = {
  "@context": "https://schema.org",
  "@type": "ResearchOrganization",
  name: "AIRLAB",
  url: "https://www.airlab.africa/",
  description,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kenya School of Government, Lower Kabete",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  parentOrganization: [
    { "@type": "Organization", name: "Kenya School of Government" },
    { "@type": "Organization", name: "Cyberpro Foundation" },
  ],
  knowsAbout: ["AI safety", "AI security", "AI governance", "public sector AI", "responsible AI"],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AIRLAB | AI safety and security research, Nairobi" },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "AI research lab Kenya, AI safety Africa, AI security research Nairobi, responsible AI Kenya, AI governance Africa, public sector AI Kenya, Kenya School of Government AI, Cyberpro",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.airlab.africa/" }],
  }),
  component: Home,
});

function Home() {
  const programmes = sortedProgrammes();
  const insights = latestInsights(3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <section className="hero-pad border-b border-primary-foreground/15 bg-primary text-primary-foreground">
        <div className="site-container grid-hero">
          <div>
            <p className="eyebrow flex items-center gap-2 text-secondary">
              <span className="inline-block size-1.5 rounded-full bg-secondary" aria-hidden />
              Nairobi, Kenya · Kenya School of Government
            </p>
            <h1 className="type-hero mt-5 max-w-xl text-primary-foreground">
              Research that makes AI safe enough to trust in public hands.
            </h1>
            <p className="lead mt-5 text-primary-foreground/70">
              AIRLAB is the AI research lab hosted at the Kenya School of Government, in partnership with Cyberpro Foundation. We test how AI systems behave inside African public institutions, publish what we find, and train the people who deploy them.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="#research" variant="cyan">
                Our research areas
              </ButtonLink>
              <ButtonLink to="#programmes" variant="outlineNavy">
                Programmes
              </ButtonLink>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-6">
              <div>
                <dt className="font-display text-2xl font-extrabold tracking-tight text-primary-foreground">6</dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-primary-foreground/60">Active themes</dd>
              </div>
              <div>
                <dt className="font-display text-2xl font-extrabold tracking-tight text-primary-foreground">4</dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-primary-foreground/60">Ways we test</dd>
              </div>
              <div>
                <dt className="font-display text-2xl font-extrabold tracking-tight text-primary-foreground">1</dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-primary-foreground/60">National host</dd>
              </div>
            </dl>
          </div>
          <aside className="rounded-lg border border-primary-foreground/20 p-6 sm:p-8">
            <p className="eyebrow text-secondary">On the bench</p>
            <ol className="mt-5 divide-y divide-primary-foreground/15">
              {themes.map((theme) => (
                <li key={theme.id}>
                  <a href={`#${theme.id}`} className="flex items-baseline gap-4 py-3 text-sm text-primary-foreground/85 hover:text-secondary">
                    <span className="font-display text-xs font-bold tracking-widest text-secondary">{theme.number}</span>
                    <span>{theme.title}</span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 border-t border-primary-foreground/15 pt-4 text-sm text-primary-foreground/65">
              Hosted at the Kenya School of Government, Lower Kabete, Nairobi.
            </p>
          </aside>
        </div>
      </section>

      <section id="lab" className="section-pad bg-background">
        <div className="site-container grid-split">
          <div className="order-2 lg:order-1">
            <div className="rounded-lg border border-border p-6 sm:p-8">
              <p className="eyebrow text-accent">Lower Kabete</p>
              <p className="mt-4 font-display text-2xl font-bold tracking-tight text-primary">
                A lab inside Kenya’s public-service institution.
              </p>
              <ul className="mt-6 space-y-4 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
                <li className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-secondary" aria-hidden />
                  Applied AI security and safety research, written so a ministry can use it.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-secondary" aria-hidden />
                  Support for public institutions that need evidence before deployment.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-secondary" aria-hidden />
                  Fellowships, executive courses, and convenings for the people who will be accountable.
                </li>
              </ul>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow text-accent">The lab</p>
            <h2 className="type-section mt-4 text-primary">A trusted place for Africa to test AI before it reaches citizens.</h2>
            <div className="mt-5 max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Adoption across governments is moving faster than the capacity to check what a system does. AIRLAB exists to close that gap with tests, not with a slogan.
              </p>
              <p>
                We are hosted at the Kenya School of Government and founded with Cyberpro Foundation. The work is applied: adversarial testing, language evaluation, data governance, agents, critical infrastructure, and the supply chain behind a procured model.
              </p>
            </div>
            <div className="mt-6">
              <TextLink to="/about">How AIRLAB is structured</TextLink>
            </div>
          </div>
        </div>
      </section>

      <section id="research" className="section-pad bg-muted">
        <div className="site-container">
          <SectionIntro
            eyebrow="01 / Research"
            title="Six themes we are actively researching."
            note="Each theme pairs a technical test with the governance question an institution actually has to answer."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {themes.map((theme) => (
              <article id={theme.id} key={theme.id} className="rounded-lg border border-border bg-background p-6 transition-colors hover:border-accent/40">
                <SiteIcon name={theme.icon} className="size-5 text-accent" />
                <h3 className="mt-5 font-display text-base font-bold tracking-tight text-primary">{theme.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{theme.summary}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <TextLink to="/research">Explore the research programme</TextLink>
          </div>
        </div>
      </section>

      <section id="programmes" className="section-pad bg-background">
        <div className="site-container">
          <SectionIntro
            eyebrow="02 / Programmes"
            title="Building the people who will hold AI accountable."
            note="Courses and a fellowship for public managers and early-career researchers. Convenings stay on cases, not product launches."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {programmes.map((programme) => (
              <article key={programme.title} className="flex flex-col rounded-lg border border-border bg-background p-6">
                <p className="eyebrow text-accent">{programme.programme_type}</p>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-primary">{programme.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{programme.summary}</p>
                <ul className="mt-6 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Calendar className="size-4 text-accent" aria-hidden />
                    {programme.duration}
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="size-4 text-accent" aria-hidden />
                    {programme.location}
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="size-4 text-accent" aria-hidden />
                    {programme.audience}
                  </li>
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <TextLink to="/programmes">See all programmes</TextLink>
          </div>
        </div>
      </section>

      <PartnerSlider />

      <section className="section-pad bg-muted">
        <div className="site-container">
          <SectionIntro
            eyebrow="03 / Insights"
            title="Evidence, published openly."
            note="Policy briefs, field notes, and analysis written for people who have to decide about a system."
          />
          <div className="mt-12 overflow-hidden rounded-lg bg-border">
            <div className="grid gap-px md:grid-cols-3">
              {insights.map((insight) => (
                <article key={insight.slug} className="flex flex-col bg-background p-6">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="eyebrow text-accent">{insight.category}</span>
                    <span className="text-xs text-muted-foreground">{formatDate(insight.published_date)}</span>
                  </p>
                  <h3 className="mt-4 font-display text-base font-bold leading-snug tracking-tight text-primary">
                    <Link to="/insights/$slug" params={{ slug: insight.slug }} className="hover:text-accent">
                      {insight.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{insight.excerpt}</p>
                  <div className="mt-auto pt-6">
                    <TextLink to={`/insights/${insight.slug}`}>Read</TextLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <TextLink to="/insights">All insights</TextLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
