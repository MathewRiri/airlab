import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, TextLink } from "@/components/site/chrome";
import { formatDate, latestInsights } from "@/lib/content";

const description =
  "Policy briefs, field notes, and analysis from AIRLAB at the Kenya School of Government, Nairobi, written for people deciding about an AI system.";

export const Route = createFileRoute("/insights/")({
  head: () => ({
    meta: [
      { title: "Insights | AIRLAB" },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "AI policy research Kenya, AI safety Africa, explainability, agentic AI, responsible AI Kenya, public sector AI research",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.airlab.africa/insights" }],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const items = latestInsights(20);
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Evidence, published openly."
        lede="Policy briefs, field notes, and analysis from the lab, written for people who have to make a decision about an AI system."
      />
      <section className="section-pad bg-background">
        <div className="site-container">
          {items.length === 0 ? (
            <div className="rounded-lg border border-border p-8">
              <p className="font-display text-lg font-bold text-primary">Nothing is published yet.</p>
              <p className="mt-2 text-sm text-muted-foreground">Notes appear here when they have been through review.</p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-lg bg-border">
              <div className="grid gap-px md:grid-cols-2">
                {items.map((insight) => (
                  <article key={insight.slug} className="flex flex-col bg-background p-6 sm:p-8">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="eyebrow text-accent">{insight.category}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(insight.published_date)} · {insight.read_time}
                      </span>
                    </p>
                    <h2 className="mt-4 font-display text-lg font-bold leading-snug tracking-tight text-primary">{insight.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{insight.excerpt}</p>
                    <div className="mt-auto pt-6">
                      <TextLink to={`/insights/${insight.slug}`}>Read the {insight.category.toLowerCase()}</TextLink>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
