import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { partnerSlides } from "@/lib/content";
import { TextLink } from "@/components/site/chrome";

export function PartnerSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const count = partnerSlides.length;
  const slide = partnerSlides[index];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, count]);

  function go(next: number) {
    setIndex((next + count) % count);
  }

  return (
    <section
      id="partners"
      className="section-pad bg-primary text-primary-foreground"
      aria-roledescription="carousel"
      aria-label="Partner achievements"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow text-secondary">Partners</p>
            <h2 className="type-section mt-4 text-primary-foreground">What the partnership has already built.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/65">
            Host institution, founding partner, and the agreements around them. Each slide is a fact we can point to.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-lg border border-primary-foreground/15">
          <div
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {partnerSlides.map((item) => (
              <article key={item.id} className="w-full shrink-0 bg-primary px-6 py-8 sm:px-10 sm:py-12" aria-hidden={item.id !== slide.id}>
                <p className="eyebrow text-secondary">{item.role}</p>
                <p className="mt-4 font-display text-sm font-semibold tracking-wide text-primary-foreground/80">{item.institution}</p>
                <h3 className="mt-3 max-w-3xl font-display text-2xl font-bold tracking-tight text-primary-foreground sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-primary-foreground/70 sm:text-base">{item.body}</p>
                <div className="mt-8 border-t border-primary-foreground/15 pt-5">
                  <p className="eyebrow text-secondary">{item.factLabel}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/80">{item.fact}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-6 h-px bg-primary-foreground/15" aria-hidden>
          <div className="h-px bg-secondary transition-all duration-500 motion-reduce:transition-none" style={{ width: `${((index + 1) / count) * 100}%` }} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose an achievement">
            {partnerSlides.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={`${item.institution}, achievement ${itemIndex + 1} of ${count}`}
                className={`h-2.5 rounded-full transition-all ${itemIndex === index ? "w-8 bg-secondary" : "w-2.5 bg-primary-foreground/30"}`}
                onClick={() => go(itemIndex)}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10"
              aria-label={paused ? "Play achievements" : "Pause achievements"}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            </button>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10"
              aria-label="Previous achievement"
              onClick={() => go(index - 1)}
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10"
              aria-label="Next achievement"
              onClick={() => go(index + 1)}
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>

        <div className="mt-8">
          <TextLink to="https://www.airlab.africa/wp-content/uploads/2026/02/AIRLAB-IN-TERMS-OF-INTERNAL-RESPONSIBILITY-MATRIX.pdf" tone="cyan" external>
            Read the responsibility matrix
          </TextLink>
        </div>
      </div>
    </section>
  );
}
