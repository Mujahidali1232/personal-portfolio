import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { SNAPSHOT } from "@/data/github";
import { SectionLink } from "@/components/layout/SectionLink";
import { useLang } from "@/i18n";
import { cn } from "@/lib/utils";
import { ProfileCard3D } from "@/components/common/ProfileCard3D";
import { Tilt } from "@/components/common/Tilt";

const EASE = [0.22, 1, 0.36, 1] as const;

const CLIENTS = PROJECTS.filter((p) => p.category === "Client Work").map((p) => p.title);

/** Types each word, pauses, deletes it, and moves on to the next one. */
function useTypewriter(words: readonly string[], reduce: boolean | null) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(reduce ? words[0] : "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let delay = deleting ? 55 : 110;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === "") delay = 300;

    const id = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => window.clearTimeout(id);
  }, [text, deleting, index, words, reduce]);

  return text;
}

function Typed({ words }: { words: readonly string[] }) {
  const reduce = useReducedMotion();
  const text = useTypewriter(words, reduce);
  return (
    <>
      <span className="serif-accent">{text}</span>
      <span aria-hidden className="ms-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] animate-blink bg-royal align-baseline" />
    </>
  );
}

function Counter({ to, suffix = "+" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const { t, lang } = useLang();

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  const years = parseInt(PROFILE.experienceYears, 10) || 1;
  const stats = [
    { node: <Counter to={years} />, label: t("hero.stat1") },
    { node: <Counter to={PROJECTS.length} />, label: t("hero.stat2") },
    { node: <Counter to={SNAPSHOT.repos.length} />, label: t("hero.stat3") },
    { node: <span>{lang === "ar" ? "الخليج · أوروبا" : "KSA · EU"}</span>, label: t("hero.stat4") },
  ];

  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* Background: drifting glows + faint grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial absolute inset-0" />
        {/* 3D grid floor */}
        <div className="absolute inset-x-0 bottom-0 h-[420px] overflow-hidden [perspective:600px]">
          <div className="grid-floor absolute -inset-x-1/2 bottom-[-40%] h-[200%] [transform:rotateX(68deg)]" />
        </div>
        <div className="absolute -top-40 end-[-10%] h-[620px] w-[620px] animate-float rounded-full bg-royal/20 blur-[140px]" />
        <div className="absolute start-[-15%] top-[35%] h-[480px] w-[480px] animate-float rounded-full bg-[hsl(190,60%,35%)]/10 blur-[140px] [animation-delay:-7s]" />
      </div>

      <div className="container">
        <div className="grid items-center gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div className="max-w-3xl">
          <motion.div
            {...fade(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pe-3.5 ps-2.5 text-[12.5px] font-medium text-foreground/90 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t("hero.badge")}
          </motion.div>

          <motion.p {...fade(0.08)} className="mt-7 text-[15px] font-medium text-muted-foreground">
            {lang === "ar" ? "مجاهد علي" : PROFILE.name} · <span className="text-foreground/80">{t("hero.role")}</span>
          </motion.p>

          <motion.h1
            {...fade(0.15)}
            className="display mt-4 text-[2.5rem] font-bold leading-[1.08] sm:text-[3.4rem] lg:text-[3.1rem] xl:text-[3.6rem]"
          >
            <Typed key={lang} words={t("hero.typed")} />{" "}
            {t("hero.title1")}{" "}
            {t("hero.title2")}{" "}
            {t("hero.title3")}
          </motion.h1>

          <motion.p {...fade(0.3)} className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("hero.summary")}
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-9 flex flex-wrap items-center gap-3">
            <SectionLink to="case-studies" className="btn-primary h-12 px-6">
              {t("hero.cta1")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </SectionLink>
            <SectionLink to="contact" className="btn-ghost h-12 px-6">
              {t("hero.cta2")}
            </SectionLink>
          </motion.div>

          <motion.ul {...fade(0.5)} className="mt-8 space-y-2.5">
            {(["hero.check1", "hero.check2", "hero.check3"] as const).map((k) => (
              <li key={k} className="flex items-center gap-2.5 text-[14px] text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                {t(k)}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
          className="px-6 sm:px-10"
        >
          <ProfileCard3D />
        </motion.div>
        </div>

        {/* Animated counters */}
        <motion.dl {...fade(0.6)} className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <Tilt key={s.label} className="h-full" max={12}>
            <div className="glow-card h-full p-5 sm:p-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{s.node}</dd>
              <dd className="mt-1.5 text-[13px] text-muted-foreground">{s.label}</dd>
            </div>
            </Tilt>
          ))}
        </motion.dl>
      </div>

      {/* Client marquee */}
      <div className="mt-16 border-y border-white/[0.06] bg-white/[0.015] py-7">
        <p className="container mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {t("hero.trusted")}
        </p>
        <div className="mask-fade-x group relative overflow-hidden" dir="ltr">
          <ul className="flex w-max animate-marquee items-center gap-16 group-hover:[animation-play-state:paused]">
            {[...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS].map((c, i) => (
              <li
                key={`${c}-${i}`}
                aria-hidden={i >= CLIENTS.length}
                className={cn(
                  "whitespace-nowrap font-heading text-2xl font-bold tracking-tight text-foreground/30 transition-colors hover:text-foreground/80",
                )}
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
