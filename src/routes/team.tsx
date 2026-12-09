import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, TextLink } from "@/components/site/chrome";
import { SiteIcon } from "@/components/site/icons";
import { teamGroups } from "@/lib/content";

const description =
  "How AIRLAB is staffed and governed: research, fellows, and a secretariat, with a written responsibility matrix. Nairobi, Kenya School of Government.";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team and governance | AIRLAB" },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "AIRLAB governance, AI research team Kenya, AI fellowship Kenya, responsibility matrix, Kenya School of Government, Cyberpro Foundation",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.airlab.africa/team" }],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team and governance"
        title="A small lab with a wide network."
        lede="Names change. The structure does not: a research team, fellows on fixed questions, and a secretariat that keeps ethics, data, and replies in order."
      />

      <section className="section-pad bg-background">
        <div className="site-container grid gap-5 lg:grid-cols-3">
          {teamGroups.map((group) => (
            <article key={group.title} className="flex flex-col rounded-lg border border-border p-6">
              <SiteIcon name={group.icon} className="size-5 text-accent" />
              <h2 className="mt-5 font-display text-lg font-bold tracking-tight text-primary">{group.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
              <ul className="mt-6 space-y-2 border-t border-border pt-4">
                {group.focus.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-secondary" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad bg-muted">
        <div className="site-container grid-split">
          <h2 className="type-section text-primary">Responsibility is written down.</h2>
          <div className="max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              The internal responsibility matrix assigns ethics review, data handling, and pre-publication sharing. A finding that concerns an institution is shown to that institution before it is public.
            </p>
            <p>
              We do not publish individual staff as a substitute for that document. If you want to work on a question, the fellowship is the door.
            </p>
            <TextLink to="/programmes">Join the fellowship</TextLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
