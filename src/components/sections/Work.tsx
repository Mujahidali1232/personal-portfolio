import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Link } from "wouter";
import { PROJECTS, type Project } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCover } from "@/components/common/ProjectCover";
import { LanguageBadge } from "@/components/common/LanguageBadge";
import { handleSpotlight } from "@/hooks/use-portfolio";
import { cn } from "@/lib/utils";
import { Tilt } from "@/components/common/Tilt";
import { useLang } from "@/i18n";

const FILTER_AR: Record<string, string> = {
  All: "الكل",
  "Client Work": "أعمال العملاء",
  "Full Stack": "متكامل",
  Frontend: "واجهات أمامية",
  Dashboard: "لوحات تحكم",
};

const FILTERS = ["All", "Client Work", "Full Stack", "Frontend", "Dashboard"] as const;
type Filter = (typeof FILTERS)[number];

// Client work first, then the remaining categories in filter order (stable within each group).
const ORDERED = [...PROJECTS].sort(
  (a, b) => FILTERS.indexOf(a.category) - FILTERS.indexOf(b.category),
);

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const { lang } = useLang();

  const visible = useMemo(() => {
    if (filter === "All") return ORDERED;
    return ORDERED.filter((p) => p.category === filter);
  }, [filter]);

  // Counts are derived from the same list, so they always match what's shown.
  const count = (f: Filter) => (f === "All" ? ORDERED.length : ORDERED.filter((p) => p.category === f).length);

  return (
    <section id="projects" className="border-t border-white/[0.06] pb-16 pt-24 md:pt-32">
      <div className="container">
        <SectionHeading
          ar={{ eyebrow: "المحفظة الكاملة", title: <>المشاريع <span className="serif-accent">المنشورة</span></>, description: "كل ما بنيته — مواقع عملاء ومنصات متكاملة ولوحات تحكم، مع روابط مباشرة والكود المصدري." }}
          eyebrow="Complete portfolio"
          title={
            <>
              Live <span className="serif-accent">projects</span>
            </>
          }
          description="Everything I've built — client websites, full stack platforms, dashboards and frontends, with live demos and source code where available."
        />

        <div role="tablist" aria-label="Filter projects" className="-mx-1 mb-10 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              type="button"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "relative isolate rounded-full px-4 py-2 text-[13px] transition-colors",
                filter === f ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="work-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              {lang === "ar" ? FILTER_AR[f] : f}
              <span className={cn("ml-1.5 font-mono text-[10.5px]", filter === f ? "opacity-60" : "opacity-50")}>
                {count(f)}
              </span>
            </button>
          ))}
        </div>

        <motion.ul layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <motion.li
                layout
                key={p.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.18 } }}
                transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <Tilt className="h-full" max={6}>
                  <ProjectCard project={p} />
                </Tilt>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const primaryHref = project.caseStudy ? `/work/${project.slug}` : project.live || project.github;

  return (
    <article
      onMouseMove={handleSpotlight}
      className="spotlight glow-card group flex h-full flex-col overflow-hidden p-2"
    >
      <div className="relative overflow-hidden rounded-[12px] border border-border">
        <ProjectCover
          project={project}
          className="aspect-[16/10]"
          imgClassName="transition-transform [transition-duration:900ms] ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute start-3 top-3 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-foreground shadow-sm backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-medium tracking-tight text-foreground sm:text-xl">
            {project.caseStudy ? (
              <Link href={primaryHref!} className="after:absolute after:inset-0 focus-visible:outline-none">
                {project.title}
              </Link>
            ) : (
              project.title
            )}
          </h3>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        </div>
        <LanguageBadge project={project} className="mt-3 self-start px-2.5 py-1 text-[12px]" />
        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-[13px]">
          {project.caseStudy && (
            <Link href={`/work/${project.slug}`} className="link-underline text-[13px] text-brand">
              Read case study
            </Link>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="link-underline text-[13px]">
              {project.liveLabel ?? "Live demo"} <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-underline text-[13px] text-muted-foreground hover:text-foreground">
              <SiGithub className="h-3.5 w-3.5" /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
