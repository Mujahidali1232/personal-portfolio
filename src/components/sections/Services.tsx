import { Check, Figma, Gauge, Layers, Layout, LayoutDashboard, ServerCog, type LucideIcon } from "lucide-react";
import { SERVICES, type Service } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { SectionLink } from "@/components/layout/SectionLink";
import { handleSpotlight } from "@/hooks/use-portfolio";

const ICONS: Record<Service["icon"], LucideIcon> = {
  layers: Layers,
  layout: Layout,
  server: ServerCog,
  dashboard: LayoutDashboard,
  figma: Figma,
  gauge: Gauge,
};

export function Services() {
  return (
    <section id="services" className="border-y border-border bg-surface py-24 md:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              How I can <span className="serif-accent">help</span>
            </>
          }
          description="Whether you need a complete product, a polished frontend, or a reliable backend — here's what I deliver."
          action={
            <SectionLink to="contact" className="btn-ghost">
              Discuss your project
            </SectionLink>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.06}>
                <article
                  onMouseMove={handleSpotlight}
                  className="spotlight panel group flex h-full flex-col p-6 transition-colors duration-500 hover:border-royal/50 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-background text-foreground transition-colors duration-300 group-hover:border-royal/50 group-hover:text-brand">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-medium tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <ul className="mt-6 space-y-2 border-t border-border pt-5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2.5 text-[13.5px] text-foreground/85">
                        <Check className="h-3.5 w-3.5 text-brand" strokeWidth={2.2} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
