import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { CASE_STUDIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCover } from "@/components/common/ProjectCover";
import { Reveal } from "@/components/common/Reveal";
import { Tilt } from "@/components/common/Tilt";
import { handleSpotlight } from "@/hooks/use-portfolio";
import { useLang } from "@/i18n";

export function CaseStudies() {
  const { lang } = useLang();
  return (
    <section id="case-studies" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          ar={{ eyebrow: "دراسات حالة العملاء", title: <>أعمال <span className="serif-accent">مختارة</span></>, description: "منصات حقيقية بنيتها — التحدي، والنهج، والنتيجة." }}
          eyebrow="Client case studies"
          title={
            <>
              Selected <span className="serif-accent">work</span>
            </>
          }
          description="Production platforms I have built — the challenge, the approach, and the outcome."
        />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.06}>
              <Tilt className="h-full">
              <Link
                href={`/work/${p.slug}`}
                onMouseMove={handleSpotlight}
                className="spotlight glow-card group flex h-full flex-col overflow-hidden"
              >
                <div className="relative overflow-hidden border-b border-white/[0.07]">
                  <ProjectCover
                    project={p}
                    className="aspect-[16/10]"
                    imgClassName="transition-transform [transition-duration:900ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">{p.caseStudy!.type}</p>
                  <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-foreground">{p.title}</h3>
                  <p className="mt-3 line-clamp-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {p.caseStudy!.overview || p.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-foreground transition-colors group-hover:text-brand">
                    {lang === "ar" ? "اقرأ دراسة الحالة" : "Read case study"}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
