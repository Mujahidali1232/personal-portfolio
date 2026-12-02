import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Link } from "wouter";
import { PROJECTS, type Project } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCover } from "@/components/common/ProjectCover";
import { Reveal } from "@/components/common/Reveal";
import { LanguageBadge } from "@/components/common/LanguageBadge";
import { cn } from "@/lib/utils";

const FEATURED = PROJECTS.filter((p) => p.featured);

const hostOf = (url?: string) => {
  if (!url) return "";
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};

/** Large, alternating showcase of the strongest projects. */
export function FeaturedWork() {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Featured <span className="serif-accent">projects</span>
            </>
          }
          description="Production websites and platforms for clients across energy, healthcare, culture, automotive and mobility — including Arabic / English, English / German and English / French sites."
        />

        <ol className="space-y-6 md:space-y-8">
          {FEATURED.map((p, i) => (
            <Reveal as="li" key={p.slug}>
              <FeaturedCard project={p} index={i} />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  const host = hostOf(project.live) || hostOf(project.github);
  const href = project.live || (project.caseStudy ? undefined : project.github);

  const frame = (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_30px_60px_-36px_rgba(38,52,69,0.45)] transition-[transform,box-shadow] duration-700 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_40px_70px_-36px_rgba(38,52,69,0.5)]">
      {/* Minimal browser chrome */}
      <div className="flex items-center gap-3 border-b border-border bg-background px-3.5 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </span>
        {host && (
          <span className="mx-auto truncate rounded-md border border-border bg-card px-3 py-0.5 font-mono text-[10.5px] text-muted-foreground">
            {host}
          </span>
        )}
        <span aria-hidden className="w-[42px]" />
      </div>
      <ProjectCover
        project={project}
        className="aspect-[16/10]"
        imgClassName="transition-transform [transition-duration:1200ms] ease-out group-hover:scale-[1.03]"
      />
    </div>
  );

  return (
    <article className="panel group grid items-center gap-8 overflow-hidden p-3 sm:p-4 lg:grid-cols-12 lg:gap-12 lg:p-5">
      <div className={cn("lg:col-span-7", flip && "lg:order-2")}>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} tabIndex={-1}>
            {frame}
          </a>
        ) : (
          frame
        )}
      </div>

      <div className={cn("px-2 pb-4 sm:px-3 lg:col-span-5 lg:py-6", flip ? "lg:order-1 lg:pl-6" : "lg:pr-6")}>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <span className="text-foreground">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden className="h-px w-6 bg-border" />
          <span className="truncate">{project.sector ?? project.category}</span>
        </div>

        <h3 className="display mt-5 text-3xl sm:text-[2.5rem] sm:leading-[1.05]">{project.title}</h3>
        {project.client && project.client !== project.title && (
          <p className="mt-2 text-[15px] text-foreground/80">{project.client}</p>
        )}

        <LanguageBadge project={project} className="mt-5" />

        <p className="mt-5 text-pretty text-[15px] leading-relaxed text-muted-foreground">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary h-10 px-4">
              {project.liveLabel ?? "Visit live site"} <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.caseStudy && (
            <Link href={`/work/${project.slug}`} className={cn(project.live ? "btn-ghost" : "btn-primary", "h-10 px-4")}>
              Read case study <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline ml-1 text-[13px] text-muted-foreground hover:text-foreground"
            >
              <SiGithub className="h-3.5 w-3.5" /> Source <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
