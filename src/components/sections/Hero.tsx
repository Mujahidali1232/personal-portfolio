import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";
import { SectionLink } from "@/components/layout/SectionLink";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { TechIcon } from "@/components/common/TechIcon";

const EASE = [0.22, 1, 0.36, 1] as const;

// Reads: "Bilingual web apps & websites for Gulf and European businesses — built with Next.js & Laravel."
const HEADLINE: { text: string; serif?: boolean; small?: boolean }[] = [
  { text: "Bilingual web apps" },
  { text: "& websites for" },
  { text: "Gulf and European", serif: true },
  { text: "businesses" },
  { text: "— built with Next.js & Laravel.", small: true },
];

const STATS = [
  { value: PROFILE.experienceYears, label: "Years of hands-on development" },
  { value: String(PROJECTS.length), label: "Projects built & shipped" },
  { value: "Full stack", label: "React · Next.js · Laravel · MySQL" },
  { value: "UTC+5", label: "Remote, overlapping UK / EU / Gulf hours" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  const marquee = SKILL_GROUPS.flatMap((g) => g.items);

  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* Background: fine grid fading out + one soft light source */}
      <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-280px] -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),transparent)]"
      />

      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.div {...fade(0)} className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card py-1.5 shadow-[0_1px_2px_rgba(38,52,69,0.05)] pl-2.5 pr-3.5 text-[12.5px] text-foreground/90">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-royal opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-royal" />
              </span>
              {PROFILE.availability}
            </motion.div>

            <motion.p {...fade(0.08)} className="mt-7 font-mono text-[12px] uppercase tracking-[0.18em] text-muted-foreground">
              {PROFILE.name} — {PROFILE.role}
            </motion.p>

            <h1 className="display mt-5 text-[2.4rem] leading-[1.04] sm:text-[3.4rem] lg:text-[3.4rem] xl:text-[3.85rem]">
              {HEADLINE.map((line, i) => (
                <span
                  key={line.text}
                  className={line.small ? "mt-3 block overflow-hidden pb-[0.06em] text-[0.5em] leading-snug text-muted-foreground" : "block overflow-hidden pb-[0.06em]"}
                >
                  <motion.span
                    className={line.serif ? "serif-accent inline-block pr-2 text-[1.08em]" : "inline-block"}
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: EASE }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p {...fade(0.5)} className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {PROFILE.summary}
            </motion.p>

            <motion.div {...fade(0.6)} className="mt-9 flex flex-wrap items-center gap-3">
              <SectionLink to="contact" className="btn-primary">
                Start a project <ArrowUpRight className="h-4 w-4" />
              </SectionLink>
              <SectionLink to="work" className="btn-ghost">
                View my work <ArrowDownRight className="h-4 w-4" />
              </SectionLink>
            </motion.div>

            <motion.div {...fade(0.7)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <SocialLinks />
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> {PROFILE.location} · {PROFILE.timezone}
              </span>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: EASE }}
            className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:ml-auto lg:mr-0"
          >
            <figure className="group relative">
              <div className="relative overflow-hidden rounded-[28px] border border-border bg-card p-2 shadow-[0_24px_60px_-30px_rgba(38,52,69,0.35)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[21px] bg-surface">
                  <img
                    src="/mujahid.webp"
                    alt={`Portrait of ${PROFILE.name}`}
                    width={800}
                    height={800}
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_20%] transition-transform [transition-duration:1200ms] ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-3 pb-2 pt-4">
                  <div>
                    <p className="text-[15px] font-semibold text-foreground">{PROFILE.name}</p>
                    <p className="text-[13px] text-muted-foreground">{PROFILE.role}</p>
                  </div>
                  <span className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-foreground">
                    Remote
                  </span>
                </figcaption>
              </div>
            </figure>
          </motion.div>
        </div>

        {/* Quick facts */}
        <motion.dl
          {...fade(0.85)}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-card p-5 sm:p-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="display text-2xl sm:text-3xl">{s.value}</dd>
              <dd className="mt-1.5 text-[13px] leading-snug text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Tech marquee */}
      <div className="mask-fade-x group relative mt-14 overflow-hidden border-y border-border py-5" aria-label="Technologies I use">
        <ul className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= marquee.length}
              className="flex items-center gap-2.5 whitespace-nowrap text-sm text-muted-foreground"
            >
              <TechIcon name={t} className="h-[18px] w-[18px] opacity-80" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
