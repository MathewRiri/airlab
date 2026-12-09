import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/chrome";
import { Markdown } from "@/components/site/markdown";
import { formatDate, getInsight } from "@/lib/content";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const insight = getInsight(params.slug);
    if (!insight) throw notFound();
    return { insight };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | AIRLAB" }] };
    const { insight } = loaderData;
    return {
      meta: [
        { title: `${insight.title} | AIRLAB` },
        { name: "description", content: insight.excerpt },
        { name: "keywords", content: insight.tags.join(", ") },
      ],
      links: [{ rel: "canonical", href: `https://www.airlab.africa/insights/${insight.slug}` }],
    };
  },
  component: InsightArticle,
  notFoundComponent: MissingInsight,
});

function InsightArticle() {
  const { insight } = Route.useLoaderData();
  return (
    <>
      <article className="hero-pad bg-background">
        <div className="site-container">
          <div className="mx-auto max-w-3xl">
          <Link to="/insights" className="text-xs font-semibold uppercase tracking-widest text-accent hover:underline">
            ← All insights
          </Link>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="eyebrow text-accent">{insight.category}</span>
            <span className="text-xs text-muted-foreground">
              {formatDate(insight.published_date)} · {insight.read_time}
            </span>
          </p>
          <h1 className="type-article mt-4 text-primary">{insight.title}</h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{insight.excerpt}</p>
          <div className="mt-8 flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-primary">{insight.author}</p>
            <ul className="flex flex-wrap gap-2">
              {insight.tags.map((tag) => (
                <li key={tag} className="text-tag rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <Markdown source={insight.body} />
          <aside className="mt-12 rounded-lg bg-muted p-6">
            <p className="font-display text-lg font-bold tracking-tight text-primary">Working on a related question?</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Tell us the system, who it serves, and the decision in front of you.
            </p>
            <Link to="/contact" className="mt-4 inline-flex text-sm font-semibold text-accent hover:underline">
              Start a conversation
            </Link>
          </aside>
          </div>
        </div>
      </article>
      <CtaBand />
    </>
  );
}

function MissingInsight() {
  return (
    <section className="hero-pad">
      <div className="site-container">
        <div className="max-w-3xl">
        <p className="eyebrow text-accent">Insights</p>
        <h1 className="type-page mt-4 text-primary">We have not published that note.</h1>
        <p className="lead mt-5 text-muted-foreground">The link may be old, or the slug does not match a piece that has cleared review.</p>
        <Link to="/insights" className="mt-6 inline-flex text-sm font-semibold text-accent hover:underline">
          ← All insights
        </Link>
        </div>
      </div>
    </section>
  );
}
