import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { CASE_STUDIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCover } from "@/components/common/ProjectCover";
import { Reveal } from "@/components/common/Reveal";

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Case studies"
          title={
            <>
              The thinking <span className="serif-accent">behind the build</span>
            </>
          }
          description="A closer look at selected projects — the problem, the approach, the key features and what was delivered."
        />

        <ol className="border-t border-border">
          {CASE_STUDIES.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.05}>
              <Link
                href={`/work/${p.slug}`}
                className="group grid gap-6 border-b border-border py-8 transition-colors md:grid-cols-12 md:items-center md:gap-8 md:py-10"
              >
                <span className="font-mono text-xs text-muted-foreground md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="md:col-span-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {p.caseStudy!.type}
                  </p>
                  <h3 className="display mt-3 text-2xl transition-colors sm:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {p.caseStudy!.challenge.split(". ")[0]}.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-1.5">
                    {p.tech.slice(0, 4).map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                    Read case study
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>

                <div className="md:col-span-5">
                  <div className="overflow-hidden rounded-xl border border-border p-1.5 transition-colors duration-500 group-hover:border-royal/50">
                    <ProjectCover
                      project={p}
                      className="aspect-[16/10] rounded-lg"
                      imgClassName="transition-transform [transition-duration:900ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
