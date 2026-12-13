import { SKILL_GROUPS } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { TechIcon } from "@/components/common/TechIcon";
import { handleSpotlight } from "@/hooks/use-portfolio";

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          ar={{ eyebrow: "المهارات التقنية", title: <>تقنيات حديثة <span className="serif-accent">من البداية للنهاية</span></> }}
          eyebrow="Technical skills"
          title={
            <>
              A modern stack, <span className="serif-accent">front to back</span>
            </>
          }
          description="The languages, frameworks and tools I use day to day to design, build and ship web applications."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {SKILL_GROUPS.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.06}>
              <div
                onMouseMove={handleSpotlight}
                className="spotlight panel h-full p-6 transition-colors duration-500 hover:border-royal/50 sm:p-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium tracking-tight">{group.title}</h3>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{group.description}</p>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-[13.5px] text-foreground/90 transition-colors duration-300 hover:border-royal/50 hover:bg-surface"
                    >
                      <TechIcon name={item} className="text-muted-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
