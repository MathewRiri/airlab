import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, TextLink } from "@/components/site/chrome";
import { formatDate, methods, publications, themes } from "@/lib/content";

const description =
  "Six research themes at AIRLAB, Nairobi: adversarial assurance, African languages, data governance, agents, critical infrastructure, and AI supply chains.";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research | AIRLAB" },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "AI security research Nairobi, adversarial robustness, African language model evaluation, agentic AI security, AI supply chain, public sector AI Kenya, AI assurance Africa",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.airlab.africa/research" }],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research"
        title="Six questions we think matter most for AI in Africa."
        lede="Each theme pairs a technical evaluation with the governance question an institution has to answer before a system reaches a citizen."
      />

      <section className="section-pad bg-background">
        <div className="site-container divide-y divide-border border-y border-border">
          {themes.map((theme) => (
            <article id={theme.id} key={theme.id} className="grid-research-row py-8">
              <p className="font-display text-sm font-bold tracking-widest text-accent">{theme.number}</p>
              <div>
                <h2 className="font-display text-xl font-bold tracking-tight text-primary">{theme.title}</h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{theme.body}</p>
              </div>
              <div>
                <p className="eyebrow text-accent">What we measure</p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {theme.measures.map((measure) => (
                    <li key={measure}>{measure}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad bg-primary text-primary-foreground">
        <div className="site-container">
          <p className="eyebrow text-secondary">Method</p>
          <h2 className="type-section mt-4 max-w-xl text-primary-foreground">How the work gets done.</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {methods.map((method) => (
              <div key={method.title} className="border-t border-primary-foreground/20 pt-5">
                <h3 className="font-display text-base font-bold text-primary-foreground">{method.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">{method.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-muted">
        <div className="site-container">
          <h2 className="type-section-sm text-primary">Publications and frameworks.</h2>
          {publications.length === 0 ? (
            <div className="mt-10 rounded-lg border border-border bg-background p-8">
              <p className="font-display text-lg font-bold text-primary">Nothing is published under this heading yet.</p>
              <p className="mt-2 text-sm text-muted-foreground">Notes in progress are listed with Insights when they are ready to stand on their own.</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {publications.map((item) => (
                <article key={item.title} className="flex flex-col rounded-lg border border-border bg-background p-6">
                  <p className="flex flex-wrap items-center gap-3">
                    <span className="eyebrow text-accent">{item.output_type}</span>
                    <span className="text-xs text-muted-foreground">{formatDate(item.published_date)}</span>
                  </p>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-primary">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                  <p className="mt-4 text-sm text-foreground">{item.authors}</p>
                  <div className="mt-auto pt-6">
                    <TextLink to={item.download_url} external={item.download_url.startsWith("http")}>
                      {item.download_label}
                    </TextLink>
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TextLink to="/insights">Read the insights</TextLink>
            <TextLink to="/contact">Propose a research collaboration</TextLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
