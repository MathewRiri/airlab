import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, TextLink } from "@/components/site/chrome";
import { principles, structure } from "@/lib/content";

const description =
  "AIRLAB is an independent AI research lab inside the Kenya School of Government, Lower Kabete, Nairobi, founded with Cyberpro Foundation.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | AIRLAB" },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "AIRLAB Nairobi, AI research lab Kenya, Kenya School of Government, Cyberpro Foundation, responsible AI Kenya, AI safety Africa",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.airlab.africa/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="An independent research lab inside Kenya’s public service."
        lede="AIRLAB is a partnership between Cyberpro Foundation and the Kenya School of Government. The lab works from the Lower Kabete campus in Nairobi."
      />

      <section className="section-pad bg-background">
        <div className="site-container grid-split-about">
          <h2 className="type-section text-primary">The gap between adoption and evidence.</h2>
          <div className="max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Ministries, counties, and regulators are already being offered systems that draft, classify, monitor, and — increasingly — act. The offer arrives faster than the ability to test it.
            </p>
            <p>
              A lab hosted by the institution that trains the public service can do something a private demo cannot: put researchers next to the officers who will carry the risk, and publish the method.
            </p>
            <p>
              The work is deliberately applied. We would rather answer a narrow question about a real workflow than issue a general view of “AI in Africa”.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-muted">
        <div className="site-container">
          <h2 className="type-section-sm max-w-xl text-primary">Four principles that shape every engagement.</h2>
          <div className="mt-12 overflow-hidden rounded-lg bg-border">
            <div className="grid gap-px sm:grid-cols-2">
              {principles.map((principle) => (
                <article key={principle.title} className="bg-background p-6 sm:p-8">
                  <h3 className="font-display text-lg font-bold tracking-tight text-primary">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{principle.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="site-container">
          <h2 className="type-section-sm text-primary">Who does what.</h2>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {structure.map((row) => (
              <div key={row.number} className="grid-structure-row py-7">
                <p className="font-display text-sm font-bold tracking-widest text-accent">{row.number}</p>
                <h3 className="font-display text-lg font-bold tracking-tight text-primary">{row.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{row.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <TextLink to="/team">Team and governance</TextLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
