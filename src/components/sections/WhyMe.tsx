import { Clock, Globe2, Layers, MessageSquare, ShieldCheck, Zap } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { Tilt } from "@/components/common/Tilt";
import { useBi, useLang } from "@/i18n";

const REASONS = [
  {
    icon: Globe2,
    en: ["Real Arabic RTL, not mirrored text", "Layouts, typography and components built for right-to-left from the start, with clean EN/AR switching."],
    ar: ["عربي حقيقي من اليمين لليسار", "تخطيطات وخطوط ومكونات مبنية للعربية من البداية، مع تبديل سلس بين اللغتين."],
  },
  {
    icon: Layers,
    en: ["One developer, full stack", "Database, Laravel API and Next.js frontend handled by one person — fewer handoffs, faster fixes."],
    ar: ["مطوّر واحد للنظام كاملاً", "قاعدة البيانات وواجهة Laravel البرمجية وواجهة Next.js بيد شخص واحد — تسليم أسرع وإصلاحات أسرع."],
  },
  {
    icon: Clock,
    en: ["Working hours that overlap yours", "Based in UTC+5 — same-day replies for clients in Saudi Arabia, the UAE and Europe."],
    ar: ["ساعات عمل متوافقة معك", "توقيت UTC+5 — ردود في نفس اليوم لعملاء السعودية والإمارات وأوروبا."],
  },
  {
    icon: MessageSquare,
    en: ["Clear, regular updates", "A staging link early and progress you can click through — no surprises at the end."],
    ar: ["تحديثات واضحة ومنتظمة", "رابط تجريبي مبكر وتقدّم يمكنك تجربته بنفسك — بلا مفاجآت في النهاية."],
  },
  {
    icon: Zap,
    en: ["Fast by default", "Optimised images, lean bundles and responsive layouts that feel quick on every device."],
    ar: ["سرعة افتراضية", "صور محسّنة وحزم خفيفة وتصاميم متجاوبة سريعة على كل الأجهزة."],
  },
  {
    icon: ShieldCheck,
    en: ["Code you can hand over", "Typed, structured and documented — easy for your team or the next developer to extend."],
    ar: ["كود قابل للتسليم", "كود منظم وموثّق — سهل التطوير لفريقك أو لأي مطوّر لاحق."],
  },
] as const;

export function WhyMe() {
  const { t } = useLang();
  const bi = useBi();
  return (
    <section id="why" className="border-t border-white/[0.06] py-24 md:py-28">
      <div className="container">
        <SectionHeading eyebrow={t("why.eyebrow")} title={t("why.title")} description={t("why.desc")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ icon: Icon, en, ar }, i) => {
            const [title, text] = bi<readonly string[]>(en, ar);
            return (
              <Reveal key={en[0]} delay={i * 0.05} className="h-full">
                <Tilt className="h-full">
                <div className="glow-card p-6 h-full">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal/10 text-brand ring-1 ring-royal/25">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
              </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
