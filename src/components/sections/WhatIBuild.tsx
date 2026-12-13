import { Building2, CalendarCheck, LayoutDashboard, Languages, RefreshCw, ShoppingBag } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { Tilt } from "@/components/common/Tilt";
import { useBi, useLang } from "@/i18n";

const ITEMS = [
  { icon: Languages, en: ["Bilingual company websites", "English / Arabic or English / German corporate sites with SEO for both languages."], ar: ["مواقع شركات ثنائية اللغة", "مواقع شركات إنجليزي/عربي أو إنجليزي/ألماني مع تحسين محركات البحث للغتين."] },
  { icon: LayoutDashboard, en: ["Admin dashboards & portals", "Role-based panels, reports and data tables for running a business day to day."], ar: ["لوحات تحكم وبوابات", "لوحات بصلاحيات وتقارير وجداول بيانات لإدارة العمل اليومي."] },
  { icon: CalendarCheck, en: ["Booking & rental platforms", "Reservations, availability calendars and customer accounts — like car rental and hotel booking."], ar: ["منصات حجز وتأجير", "حجوزات وتقويمات توفر وحسابات عملاء — مثل تأجير السيارات وحجز الفنادق."] },
  { icon: ShoppingBag, en: ["Online stores & catalogues", "Product catalogues, carts and checkout flows with multi-currency pricing."], ar: ["متاجر وكتالوجات إلكترونية", "كتالوجات منتجات وسلال شراء ودفع مع أسعار بعدة عملات."] },
  { icon: Building2, en: ["Full stack web apps", "Laravel APIs with MySQL and a React / Next.js frontend, built as one system."], ar: ["تطبيقات ويب متكاملة", "واجهات Laravel البرمجية مع MySQL وواجهة React / Next.js كنظام واحد."] },
  { icon: RefreshCw, en: ["Redesigns & speed fixes", "Modernising dated sites: new design, mobile layouts and faster load times."], ar: ["إعادة تصميم وتسريع", "تحديث المواقع القديمة: تصميم جديد وتجاوب مع الجوال وتحميل أسرع."] },
] as const;

export function WhatIBuild() {
  const { t } = useLang();
  const bi = useBi();
  return (
    <section id="what-i-build" className="py-24 md:py-28">
      <div className="container">
        <SectionHeading eyebrow={t("build.eyebrow")} title={t("build.title")} description={t("build.desc")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ icon: Icon, en, ar }, i) => {
            const [title, text] = bi<readonly string[]>(en, ar);
            return (
              <Reveal key={en[0]} delay={i * 0.04} className="h-full">
                <Tilt className="h-full">
                <div className="glow-card group p-7 h-full">
                <Icon className="h-6 w-6 text-brand transition-transform duration-500 group-hover:scale-110" strokeWidth={1.6} />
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
