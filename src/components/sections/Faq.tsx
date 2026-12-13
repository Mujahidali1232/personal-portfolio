import { useLang } from "@/i18n";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { FAQS, PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/common/Reveal";

export function Faq() {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-32">
              <span className="eyebrow">{ar ? "الأسئلة الشائعة" : "FAQ"}</span>
              <h2 className="display mt-5 text-balance text-[2rem] leading-[1.05] sm:text-4xl md:text-5xl">
                {ar ? <>أسئلة <span className="serif-accent">وإجابات</span></> : <>Frequently asked <span className="serif-accent">questions</span></>}
              </h2>
              <p className="mt-5 text-muted-foreground">
                {ar ? "كل ما يسأله العملاء عادةً أولاً. لديك سؤال آخر؟" : "Everything clients and hiring teams usually ask first. Still curious?"}
              </p>
              <a href={`mailto:${PROFILE.email}`} className="link-underline mt-4 text-brand">
                {ar ? "اسألني مباشرة" : "Ask me directly"}
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <Accordion.Root type="single" collapsible defaultValue="item-0" className="border-t border-border">
              {FAQS.map((f, i) => (
                <Accordion.Item key={f.q} value={`item-${i}`} className="border-b border-border">
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left text-base font-medium tracking-tight text-foreground/90 transition-colors hover:text-foreground sm:text-lg">
                      {f.q}
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border transition-all duration-300 group-hover:border-royal/50 group-data-[state=open]:rotate-45 group-data-[state=open]:border-royal/40 group-data-[state=open]:text-brand">
                        <Plus className="h-4 w-4" />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <p className="max-w-2xl pb-6 pr-12 text-pretty leading-relaxed text-muted-foreground">{f.a}</p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
