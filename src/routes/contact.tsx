import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import { EnquiryForm } from "@/components/site/enquiry-form";

const description =
  "Start a conversation with AIRLAB at the Kenya School of Government, Lower Kabete, Nairobi. Research, public-sector work, fellowship, or press.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | AIRLAB" },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "contact AIRLAB, AI research collaboration Kenya, public sector AI partnership, AI fellowship Kenya, Kenya School of Government Lower Kabete",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.airlab.africa/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="hero-pad bg-background">
      <div className="site-container grid-split-about items-start">
        <div>
          <p className="eyebrow text-accent">Contact</p>
          <h1 className="type-page mt-4 text-primary">Start a conversation with the lab.</h1>
          <p className="lead mt-5 text-muted-foreground">
            Tell us what you are working on. We read every message and route it to the right person in the research or programme team.
          </p>
          <div className="mt-8 space-y-5 border-t border-border pt-6">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <p className="text-sm leading-relaxed text-foreground">
                <span className="font-semibold">AIRLAB</span>
                <br />
                Kenya School of Government, Lower Kabete, Nairobi, Kenya
              </p>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <p className="text-sm leading-relaxed text-foreground">
                <span className="font-semibold">Response time</span>
                <br />
                We aim to reply within three working days.
              </p>
            </div>
          </div>
          <aside className="mt-8 rounded-lg bg-muted p-5">
            <p className="font-display text-sm font-bold text-primary">Before you write</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              For an evaluation, tell us which system, who it serves, and what decision you are trying to make. That is enough to start.
            </p>
          </aside>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
