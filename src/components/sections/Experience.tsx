import { EXPERIENCE } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Where I've been <span className="serif-accent">building</span>
            </>
          }
          description="Hands-on work across full stack platforms, client websites and React applications."
        />

        <ol className="relative border-t border-border">
          {EXPERIENCE.map((job, i) => (
            <Reveal as="li" key={`${job.role}-${i}`} delay={i * 0.06}>
              <div className="grid gap-6 border-b border-border py-10 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={
                        i === 0
                          ? "h-2 w-2 rounded-full bg-royal shadow-[0_0_0_4px_hsl(var(--royal)/0.15)]"
                          : "h-2 w-2 rounded-full bg-border"
                      }
                    />
                    <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {job.org} · {job.location}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="display text-2xl sm:text-[1.75rem]">{job.role}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{job.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-foreground/85">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-royal/50" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {job.stack.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
