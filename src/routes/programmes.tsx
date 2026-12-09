import { createFileRoute } from "@tanstack/react-router";
import { Calendar, MapPin, Users } from "lucide-react";
import { CtaBand, PageHero, StatusPill, TextLink } from "@/components/site/chrome";
import { sortedProgrammes } from "@/lib/content";

const description =
  "Fellowships, executive courses, and convenings at AIRLAB, hosted at the Kenya School of Government in Nairobi, for public managers and researchers.";

export const Route = createFileRoute("/programmes")({
  head: () => ({
    meta: [
      { title: "Programmes | AIRLAB" },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "AI fellowship Kenya, AI governance course Kenya, executive course AI assurance, public sector AI training Nairobi, Kenya School of Government AI",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.airlab.africa/programmes" }],
  }),
  component: ProgrammesPage,
});

function ProgrammesPage() {
  const programmes = sortedProgrammes();
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        title="Building the people who will hold AI accountable."
        lede="A fellowship, an executive course, and convenings. All of them assume the participant will have to defend a decision about a real system."
      />

      <section className="section-pad bg-background">
        <div className="site-container grid gap-5 md:grid-cols-2">
          {programmes.map((programme) => (
            <article key={programme.title} className="flex flex-col rounded-lg border border-border p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow text-accent">{programme.programme_type}</p>
                <StatusPill status={programme.status} />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold tracking-tight text-primary">{programme.title}</h2>
              <p className="mt-3 text-sm font-medium leading-relaxed text-foreground">{programme.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{programme.description}</p>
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
      </section>

      <section className="section-pad bg-muted">
        <div className="site-container grid-split">
          <h2 className="type-section text-primary">Public managers, researchers, and the people in between.</h2>
          <div className="max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Executive courses are for directors, technical leads, and procurement officers who will sign, refuse, or supervise a system. The material is a file, not a tour of the industry.
            </p>
            <p>
              The fellowship is for early-career African researchers who want time on a question the lab is already testing, with publication under review rather than a certificate for attendance.
            </p>
            <TextLink to="/contact">Ask about a programme</TextLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
