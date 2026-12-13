import { ArrowUpRight } from "lucide-react";
import { PROCESS } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { SectionLink } from "@/components/layout/SectionLink";

export function Process() {
  return (
    <section id="process" className="border-y border-border py-24 md:py-32">
      <div className="container">
        <SectionHeading
          ar={{ eyebrow: "طريقة العمل", title: <>مسار واضح من <span className="serif-accent">الفكرة إلى الإطلاق</span></> }}
          eyebrow="Process"
          title={
            <>
              A clear path from <span className="serif-accent">idea to launch</span>
            </>
          }
          description="A simple, structured way of working so you always know what's happening and what comes next."
          align="center"
        />

        <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line on large screens */}
          <div aria-hidden className="absolute left-0 right-0 top-[38px] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
          {PROCESS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08} className="relative">
              <div className="panel h-full p-6">
                <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-border bg-background font-mono text-[12px] text-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-lg font-medium tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 flex justify-center">
          <SectionLink to="contact" className="btn-primary">
            Start with a free discovery chat <ArrowUpRight className="h-4 w-4" />
          </SectionLink>
        </Reveal>
      </div>
    </section>
  );
}
