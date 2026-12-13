import { Check, Figma, Gauge, Languages, Layers, Layout, LayoutDashboard, ServerCog, type LucideIcon } from "lucide-react";
import { PRICING_LINE, SERVICES, type Service } from "@/data/portfolio";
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
  languages: Languages,
};

/** Specialty services render as a wide card above the regular grid. */
const HIGHLIGHTED = SERVICES.filter((s) => s.highlight);
const REGULAR = SERVICES.filter((s) => !s.highlight);

export function Services() {
  return (
    <section id="services" className="border-y border-border py-24 md:py-32">
      <div className="container">
        <SectionHeading
          ar={{ eyebrow: "الخدمات", title: <>كيف يمكنني <span className="serif-accent">مساعدتك</span></> }}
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
          {HIGHLIGHTED.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} className="sm:col-span-2 lg:col-span-3">
                <article
                  onMouseMove={handleSpotlight}
                  className="spotlight panel group grid gap-6 border-royal/40 p-6 transition-colors duration-500 hover:border-royal/60 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10"
                >
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-xl border border-royal/40 bg-royal/[0.08] text-brand">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">Specialty</span>
                    </div>
                    <h3 className="display mt-5 text-2xl sm:text-[1.75rem]">{s.title}</h3>
                    <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">{s.description}</p>
                  </div>
                  <Deliverables
                    items={s.deliverables}
                    className="grid gap-2.5 border-t border-border pt-5 text-[14px] sm:grid-cols-2 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
                  />
                </article>
              </Reveal>
            );
          })}

          {REGULAR.map((s, i) => {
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
                  <Deliverables items={s.deliverables} className="mt-6 space-y-2 border-t border-border pt-5 text-[13.5px]" />
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-center text-[15px] text-muted-foreground">
          <span className="text-foreground">{PRICING_LINE}</span> You get a written scope and quote before any work
          starts.
        </p>
      </div>
    </section>
  );
}

function Deliverables({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((d) => (
        <li key={d} className="flex items-center gap-2.5 text-foreground/85">
          <Check className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2.2} />
          {d}
        </li>
      ))}
    </ul>
  );
}
