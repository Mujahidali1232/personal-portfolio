import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { CASE_STUDIES, PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/common/Reveal";
import { ProjectCover } from "@/components/common/ProjectCover";
import { SectionLink } from "@/components/layout/SectionLink";
import { scrollToTopInstant, useDocumentMeta } from "@/hooks/use-portfolio";
import NotFound from "./not-found";

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = CASE_STUDIES.findIndex((p) => p.slug === slug);
  const project = CASE_STUDIES[index];

  useEffect(() => {
    scrollToTopInstant();
  }, [slug]);

  useDocumentMeta({
    title: project ? `${project.title} — Case Study | ${PROFILE.name}` : `Not found | ${PROFILE.name}`,
    description: project?.summary ?? "Page not found.",
    path: `/work/${slug}`,
  });

  if (!project || !project.caseStudy) return <NotFound />;

  const cs = project.caseStudy;
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  const meta = [
    { label: "Role", value: cs.role },
    { label: "Type", value: cs.type },
    { label: "Category", value: project.category },
  ];

  return (
    <article className="pb-8 pt-32 sm:pt-40">
      <div className="container">
        <Reveal>
          <SectionLink
            to="case-studies"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> All case studies
          </SectionLink>
        </Reveal>

        <header className="mt-10 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <span className="eyebrow">Case study · {String(index + 1).padStart(2, "0")}</span>
            <h1 className="display mt-5 text-balance text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 lg:pt-12">
            <dl className="divide-y divide-border border-y border-border">
              {meta.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between gap-6 py-3.5 text-sm">
                  <dt className="text-muted-foreground">{m.label}</dt>
                  <dd className="text-right">{m.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary h-10">
                  Live demo <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost h-10">
                  <SiGithub className="h-4 w-4" /> Source code
                </a>
              )}
            </div>
          </Reveal>
        </header>

        <Reveal delay={0.15} className="mt-14">
          <div className="panel overflow-hidden p-2">
            <ProjectCover project={project} eager className="aspect-[16/9] rounded-[12px]" />
          </div>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Tech stack</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="chip text-[12px]">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="space-y-16 lg:col-span-8">
            <Block title="Overview">
              <p>{cs.overview}</p>
            </Block>
            <Block title="The challenge">
              <p>{cs.challenge}</p>
            </Block>
            <Block title="Approach">
              <ol className="space-y-4">
                {cs.approach.map((a, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="mt-0.5 font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ol>
            </Block>
            <Block title="Key features">
              <ul className="grid gap-3 sm:grid-cols-2">
                {cs.features.map((f) => (
                  <li key={f} className="panel flex items-center gap-3 px-4 py-3 text-[15px] text-foreground/90">
                    <Check className="h-4 w-4 shrink-0 text-brand" /> {f}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="Outcome">
              <p>{cs.outcome}</p>
            </Block>
          </div>
        </div>

        {/* Next + CTA */}
        <div className="mt-24 grid gap-4 md:grid-cols-2">
          <Link
            href={`/work/${next.slug}`}
            className="panel group flex flex-col justify-between gap-10 p-7 transition-colors hover:border-royal/50"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Next case study</span>
            <span className="flex items-end justify-between gap-4">
              <span className="display text-2xl sm:text-3xl">{next.title}</span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <SectionLink
            to="contact"
            className="group flex flex-col justify-between gap-10 rounded-2xl bg-primary p-7 text-primary-foreground transition-colors hover:bg-brand"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-60">Work together</span>
            <span className="flex items-end justify-between gap-4">
              <span className="display text-2xl text-primary-foreground sm:text-3xl">Have a similar project?</span>
              <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </SectionLink>
        </div>
      </div>
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section">
      <h2 className="display text-2xl sm:text-3xl">{title}</h2>
      <div className="mt-5 text-pretty text-[17px] leading-relaxed text-muted-foreground">{children}</div>
    </Reveal>
  );
}
