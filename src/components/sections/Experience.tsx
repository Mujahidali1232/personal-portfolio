import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { CalendarDays, Check, MapPin } from "lucide-react";
import { EXPERIENCE, type ExperienceItem, type ExperiencePosition } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { handleSpotlight } from "@/hooks/use-portfolio";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Date helpers                                                        */
/* ------------------------------------------------------------------ */

const monthFmt = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

const toDate = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y!, (m ?? 1) - 1, 1));
};

const fmtMonth = (ym: string) => (ym === "present" ? "Present" : monthFmt.format(toDate(ym)));

/** Inclusive month count, e.g. Jan 2026 – Oct 2026 → 10 months (LinkedIn style). */
function duration(start: string, end: string) {
  const s = toDate(start);
  const e = end === "present" ? new Date() : toDate(end);
  const months = (e.getUTCFullYear() - s.getUTCFullYear()) * 12 + (e.getUTCMonth() - s.getUTCMonth()) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean);
  return parts.join(" ") || "1 mo";
}

const period = (p: Pick<ExperienceItem, "start" | "end">) => `${fmtMonth(p.start)} – ${fmtMonth(p.end)}`;

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          ar={{ eyebrow: "الخبرة", title: <>أين <span className="serif-accent">عملت</span></> }}
          eyebrow="Experience"
          title={
            <>
              Professional <span className="serif-accent">experience</span>
            </>
          }
          description="Full-time roles building responsive, production web applications with React, Next.js and TypeScript — and earlier, PHP and MySQL."
        />

        <ol ref={listRef} className="relative space-y-8 md:space-y-10" aria-label="Professional experience">
          {/* Timeline rail: a quiet base line, with a progress line drawn on scroll */}
          <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-border lg:left-[calc(25%+7px)]" />
          <motion.span
            aria-hidden
            style={reduce ? undefined : { scaleY: progress }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-royal via-royal/70 to-royal/20 lg:left-[calc(25%+7px)]"
          />

          {EXPERIENCE.map((job, i) => (
            <Reveal as="li" key={`${job.company}-${job.start}`} delay={i * 0.05} className="relative">
              <TimelineItem job={job} latest={i === 0} />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Item                                                                */
/* ------------------------------------------------------------------ */

function TimelineItem({ job, latest }: { job: ExperienceItem; latest: boolean }) {
  return (
    <div className="group grid gap-4 pl-9 lg:grid-cols-4 lg:gap-0 lg:pl-0">
      {/* Node on the rail */}
      <span
        aria-hidden
        className="absolute left-0 top-7 grid h-[15px] w-[15px] place-items-center rounded-full border border-royal/40 bg-background transition-transform duration-500 group-hover:scale-110 lg:left-[25%] lg:top-8"
      >
        <span
          className={cn(
            "h-[7px] w-[7px] rounded-full",
            latest ? "bg-royal shadow-[0_0_0_4px_hsl(var(--royal)/0.15)]" : "bg-royal/50",
          )}
        />
      </span>

      {/* Meta column (desktop only — on smaller screens the dates live inside the card) */}
      <div className="hidden lg:block lg:pr-12 lg:pt-6 lg:text-right">
        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-foreground">{period(job)}</p>
        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {duration(job.start, job.end)}
        </p>
      </div>

      {/* Card */}
      <article
        onMouseMove={handleSpotlight}
        className="spotlight panel relative p-6 transition-[border-color,transform,box-shadow] duration-500 ease-out hover:-translate-y-0.5 hover:border-royal/50 hover:shadow-[0_24px_50px_-32px_rgba(38,52,69,0.45)] sm:p-8 lg:col-span-3 lg:ml-12"
      >
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h3 className="display text-2xl sm:text-[1.75rem]">{job.title}</h3>
            <p className="mt-1.5 text-[16px] font-medium text-brand">{job.company}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-1.5 sm:justify-end">
            {job.end === "present" && <Badge tone="success">Currently Working</Badge>}
            <Badge>{job.employmentType}</Badge>
            <Badge tone="royal">{job.workMode}</Badge>
          </div>
        </header>

        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-b border-border pb-5 text-[13.5px] text-muted-foreground">
          {/* On desktop the dates are already shown in the timeline column. */}
          <div className="flex items-center gap-2 lg:hidden">
            <dt className="sr-only">Dates</dt>
            <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <dd>
              {period(job)} · {duration(job.start, job.end)}
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="sr-only">Location</dt>
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <dd>{job.location}</dd>
          </div>
        </dl>

        <ul className="mt-5 space-y-2.5" aria-label="Responsibilities">
          {job.responsibilities.map((r) => (
            <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-foreground/85">
              <Check className="mt-[0.3em] h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2.2} aria-hidden />
              {r}
            </li>
          ))}
        </ul>

        {job.progression?.length ? <Progression company={job.company} positions={job.progression} /> : null}

        <div className="mt-6 border-t border-border pt-5">
          <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">Technologies</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {job.stack.map((t) => (
              <li key={t} className="chip transition-colors duration-300 hover:border-royal/50 hover:text-foreground">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

/** Other positions held at the same company. */
function Progression({ company, positions }: { company: string; positions: ExperiencePosition[] }) {
  return (
    <div className="mt-6 rounded-xl border border-border bg-background/60 p-4 sm:p-5">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">Also at {company}</p>
      <ul className="mt-3 space-y-3">
        {positions.map((p) => (
          <li key={`${p.title}-${p.start}`} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="relative pl-4 text-[14.5px] leading-snug">
              <span aria-hidden className="absolute left-0 top-[0.5em] h-1.5 w-1.5 rounded-full bg-royal/60" />
              <span className="font-medium text-foreground">{p.title}</span>{" "}
              <span className="whitespace-nowrap text-muted-foreground">
                · {p.employmentType} · {p.workMode}
              </span>
            </span>
            <span className="pl-4 font-mono text-[11.5px] text-muted-foreground sm:pl-0">
              {period(p)} · {duration(p.start, p.end)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const BADGE_TONES = {
  neutral: "border-border bg-background text-foreground",
  royal: "border-royal/30 bg-royal/[0.08] text-brand",
  success: "border-emerald-600/25 bg-emerald-500/[0.08] text-emerald-700",
} as const;

function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: keyof typeof BADGE_TONES }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider",
        BADGE_TONES[tone],
      )}
    >
      {tone === "success" && (
        <span aria-hidden className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-emerald-500 opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </span>
      )}
      {children}
    </span>
  );
}
