import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, TextLink } from "@/components/site/chrome";
import { SiteIcon } from "@/components/site/icons";
import { engagement, offers } from "@/lib/content";

const description =
  "How AIRLAB works with Kenyan public institutions: readiness, controlled pilots, independent evaluation, and oversight — hosted at the Kenya School of Government.";

export const Route = createFileRoute("/public-sector")({
  head: () => ({
    meta: [
      { title: "Public sector | AIRLAB" },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "public sector AI Kenya, AI procurement Kenya, AI assurance Africa, AI governance Africa, Kenya School of Government AI, pre-procurement assurance, AI pilot evaluation",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.airlab.africa/public-sector" }],
  }),
  component: PublicSectorPage,
});

function PublicSectorPage() {
  return (
    <>
      <PageHero
        eyebrow="Public sector"
        title="Adoption with evidence attached."
        lede="Institutions need to know what a system does on their task, with their data rules, before it meets a citizen. We write that down."
      />

      <section className="section-pad bg-background">
        <div className="site-container">
          <h2 className="type-section-sm max-w-xl text-primary">Four stages, each useful on its own.</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            You do not have to buy a programme. A scoping note, a pilot protocol, an evaluation, or an oversight design can stand alone.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {engagement.map((stage) => (
              <article key={stage.number} className="rounded-lg border border-border p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-display text-xs font-bold tracking-widest text-accent">{stage.number}</p>
                  <SiteIcon name={stage.icon} className="size-5 text-accent" />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-primary">{stage.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stage.body}</p>
                <p className="mt-4 text-sm leading-relaxed text-foreground">
                  <span className="font-semibold">Output. </span>
                  {stage.output}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-primary text-primary-foreground">
        <div className="site-container grid-split">
          <div>
            <p className="eyebrow text-secondary">What you leave with</p>
            <h2 className="type-section mt-4 text-primary-foreground">Independent work, documented clearly enough to act on.</h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-primary-foreground/65 sm:text-base">
              The point is a file a procurement officer, a data-protection lead, or a regulator can read without us in the room.
            </p>
          </div>
          <div className="divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
            {offers.map((offer) => (
              <div key={offer.title} className="py-5">
                <h3 className="font-display text-base font-bold text-primary-foreground">{offer.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">{offer.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-muted">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="type-section-sm text-primary">Start with a scoping conversation.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Tell us the system, who it serves, and the decision you are trying to make. The first conversation is short and there is no fee for it. If we are the wrong lab, we will say so.
            </p>
            <div className="mt-6">
              <TextLink to="/contact">Request a scoping conversation</TextLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
