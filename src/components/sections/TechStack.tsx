import { SKILL_GROUPS } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TechIcon } from "@/components/common/TechIcon";
import { Reveal } from "@/components/common/Reveal";
import { useLang } from "@/i18n";

const TECH = SKILL_GROUPS.flatMap((g) => g.items);

export function TechStack() {
  const { t } = useLang();
  return (
    <section id="tech-stack" className="py-24 md:py-28">
      <div className="container">
        <SectionHeading align="center" eyebrow={t("stack.eyebrow")} title={t("stack.title")} />
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {TECH.map((name, i) => (
            <Reveal as="li" key={name} delay={Math.min(i, 12) * 0.03} className="glow-card group flex flex-col items-center gap-3 px-3 py-5 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-foreground/80 transition-colors group-hover:border-royal/40 group-hover:text-brand">
                <TechIcon name={name} className="h-5 w-5" />
              </span>
              <span className="text-[13px] font-medium text-foreground/85">{name}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
