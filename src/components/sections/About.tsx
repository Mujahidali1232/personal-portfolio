import { useLang } from "@/i18n";
import { Code2, MessagesSquare, Zap } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/common/Reveal";

const VALUES = [
  {
    icon: Code2,
    title: "Clean, maintainable code",
    text: "Typed, structured and readable — easy for your team or the next developer to extend.",
  },
  {
    icon: Zap,
    title: "Performance by default",
    text: "Fast loads, responsive layouts and interfaces that feel quick on every device.",
  },
  {
    icon: MessagesSquare,
    title: "Clear communication",
    text: "Regular updates, honest timelines and early previews so there are no surprises.",
  },
];

const FACTS = [
  { label: "Based in", value: `${PROFILE.location} (${PROFILE.timezone})` },
  { label: "Focus", value: "Full stack web applications" },
  { label: "Work style", value: "Remote · async-friendly" },
  { label: "Open to", value: "Full-time, contract & freelance" },
];

export function About() {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <span className="eyebrow">{ar ? "نبذة عني" : "About me"}</span>
                <h2 className="display mt-5 text-balance text-[2rem] leading-[1.08] sm:text-4xl md:text-[2.75rem]">
                  {ar ? (
                    <>مطوّر يهتم <span className="serif-accent">بكيف يعمل المنتج</span> و<span className="serif-accent">كيف يشعر به المستخدم.</span></>
                  ) : (
                    <>
                      A developer who cares about <span className="serif-accent">how it works</span> and{" "}
                      <span className="serif-accent">how it feels.</span>
                    </>
                  )}
                </h2>
              </Reveal>

              <Reveal delay={0.05}>
                <figure className="glow-card mt-10 overflow-hidden p-2">
                  <div className="relative aspect-[4/4] overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_35%,hsl(184,45%,38%),hsl(200,40%,16%)_60%,hsl(220,30%,7%))]">
                    <img
                      src="/mujahid-cutout.webp"
                      alt={`Portrait of ${PROFILE.name}`}
                      width={800}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[50%_20%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                    <figcaption className="absolute bottom-3 start-4 end-4 flex items-end justify-between">
                      <span>
                        <span className="block font-heading text-base font-bold text-foreground">{PROFILE.name}</span>
                        <span className="text-[13px] text-foreground/70">{PROFILE.role}</span>
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-foreground backdrop-blur">
                        Remote
                      </span>
                    </figcaption>
                  </div>
                </figure>
              </Reveal>

              <Reveal delay={0.1}>
                <dl className="mt-8 divide-y divide-border border-y border-border">
                  {FACTS.map((f) => (
                    <div key={f.label} className="flex items-baseline justify-between gap-6 py-3.5 text-sm">
                      <dt className="text-muted-foreground">{f.label}</dt>
                      <dd className="text-right text-foreground">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-6">
              {PROFILE.about.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p
                    className={
                      i === 0
                        ? "text-pretty text-xl leading-relaxed text-foreground/90 md:text-[1.35rem]"
                        : "text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
                    }
                  >
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {VALUES.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={0.05 * i} className="panel p-5">
                  <Icon className="h-5 w-5 text-brand" strokeWidth={1.6} />
                  <h3 className="mt-4 text-[15px] font-medium text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
