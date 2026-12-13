import { SHOW_TESTIMONIALS, TESTIMONIALS } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

/**
 * "What clients say" — hidden by default.
 *
 * Renders only when `SHOW_TESTIMONIALS` is true AND `TESTIMONIALS` contains
 * genuine, attributable reviews (e.g. from Upwork, LinkedIn or a client email
 * you have permission to quote). Both live in src/data/portfolio.ts.
 */
export function Testimonials() {
  if (!SHOW_TESTIMONIALS || TESTIMONIALS.length === 0) return null;

  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          ar={{ eyebrow: "آراء العملاء", title: <>ماذا يقول <span className="serif-accent">العملاء</span></> }}
          eyebrow="Testimonials"
          title={
            <>
              What clients <span className="serif-accent">say</span>
            </>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 0.06}>
              <figure className="panel flex h-full flex-col p-7">
                <blockquote className="flex-1 text-pretty text-[15px] leading-relaxed text-foreground/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 border-t border-border pt-5">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-[13px] text-muted-foreground">{t.title}</p>
                  {t.source &&
                    (t.sourceUrl ? (
                      <a
                        href={t.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block font-mono text-[11px] text-brand"
                      >
                        {t.source}
                      </a>
                    ) : (
                      <p className="mt-2 font-mono text-[11px] text-brand">{t.source}</p>
                    ))}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
