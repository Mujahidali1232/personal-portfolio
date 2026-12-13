import { createContext, useContext } from "react";

export type Lang = "en" | "ar";

/**
 * UI strings in English and Arabic. Project descriptions and case studies
 * stay in English; everything that frames them (navigation, headings,
 * buttons, hero, chat) switches with the language toggle.
 */
const DICT = {
  en: {
    "nav.about": "About",
    "nav.work": "Work",
    "nav.projects": "Projects",
    "nav.case-studies": "Case Studies",
    "nav.skills": "Skills",
    "nav.services": "Services",
    "nav.experience": "Experience",
    "nav.process": "Process",
    "nav.faq": "FAQ",
    "nav.home": "Home",
    "nav.contact": "Contact",
    "nav.hire": "Hire Me",
    "nav.menu": "Menu",

    "hero.badge": "Available for freelance & remote projects",
    "hero.role": "Full Stack Developer",
    "hero.typed": ["I Build", "I Design", "I Ship"],
    "hero.title1": "Bilingual Web Apps",
    "hero.title2": "& Websites for Gulf",
    "hero.title3": "and European Businesses.",
    "hero.summary":
      "Full stack developer building multilingual websites and web apps — including Arabic right-to-left layouts — with Next.js and React on the frontend and Laravel on the backend. One developer from database to UI.",
    "hero.cta1": "Explore My Work",
    "hero.cta2": "Let's Discuss a Project",
    "hero.check1": "Replies within one business day",
    "hero.check2": "Overlap with KSA, UAE & EU hours",
    "hero.check3": "English & Arabic (RTL) websites",
    "hero.stat1": "Years Building Web Apps",
    "hero.stat2": "Projects Shipped",
    "hero.stat3": "GitHub Repositories",
    "hero.stat4": "Client Markets",
    "hero.trusted": "Client work for",

    "why.eyebrow": "Why work with me",
    "why.title": "Why Clients Choose Me",
    "why.desc": "What you can expect from the first message to launch day — and after.",
    "build.eyebrow": "What I build",
    "build.title": "Products I Deliver",
    "build.desc": "The kinds of projects I take on, from bilingual company sites to full stack platforms.",
    "stack.eyebrow": "Tech stack",
    "stack.title": "Technologies I Work With",

    "chat.title": "Hi, I'm Mujahid 👋",
    "chat.subtitle": "Usually replies within a few hours",
    "chat.greeting": "Thanks for stopping by! What would you like to know?",
    "chat.q1": "What services do you offer?",
    "chat.a1":
      "I build multilingual (English / Arabic RTL) websites, full stack web apps with Next.js + Laravel, admin dashboards, and redesigns of existing sites.",
    "chat.q2": "Are you available for a project?",
    "chat.a2": "Yes — I'm currently taking on freelance and remote projects. Send me a short brief and I'll reply within one business day.",
    "chat.q3": "Do you build Arabic RTL websites?",
    "chat.a3":
      "Yes. I build proper right-to-left layouts with clean EN/AR language switching — not just mirrored text.",
    "chat.q4": "How do we start?",
    "chat.a4": "Message me on WhatsApp or email with what you need, your timeline and budget. We'll have a short call, then I'll send a clear plan and quote.",
    "chat.whatsapp": "Chat on WhatsApp",
    "chat.email": "Send an email",
    "chat.open": "Open chat",
    "chat.close": "Close chat",
  },
  ar: {
    "nav.about": "نبذة عني",
    "nav.work": "أعمالي",
    "nav.projects": "المشاريع",
    "nav.case-studies": "دراسات الحالة",
    "nav.skills": "المهارات",
    "nav.services": "الخدمات",
    "nav.experience": "الخبرة",
    "nav.process": "طريقة العمل",
    "nav.faq": "الأسئلة الشائعة",
    "nav.home": "الرئيسية",
    "nav.contact": "تواصل",
    "nav.hire": "وظّفني",
    "nav.menu": "القائمة",

    "hero.badge": "متاح لمشاريع العمل الحر والعمل عن بُعد",
    "hero.role": "مطوّر ويب متكامل",
    "hero.typed": ["أبني", "أصمّم", "أُطلق"],
    "hero.title1": "تطبيقات ومواقع ويب",
    "hero.title2": "ثنائية اللغة لشركات",
    "hero.title3": "الخليج وأوروبا.",
    "hero.summary":
      "مطوّر ويب متكامل أبني مواقع وتطبيقات متعددة اللغات — بما في ذلك واجهات عربية من اليمين إلى اليسار — باستخدام Next.js و React للواجهة و Laravel للخادم. مطوّر واحد من قاعدة البيانات حتى الواجهة.",
    "hero.cta1": "استعرض أعمالي",
    "hero.cta2": "لنناقش مشروعك",
    "hero.check1": "أرد خلال يوم عمل واحد",
    "hero.check2": "ساعات عمل متوافقة مع السعودية والإمارات وأوروبا",
    "hero.check3": "مواقع باللغتين العربية والإنجليزية",
    "hero.stat1": "سنوات الخبرة",
    "hero.stat2": "مشاريع منجزة",
    "hero.stat3": "مستودعات GitHub",
    "hero.stat4": "أسواق العملاء",
    "hero.trusted": "أعمال لعملاء مثل",

    "why.eyebrow": "لماذا تعمل معي",
    "why.title": "لماذا يختارني العملاء",
    "why.desc": "ما يمكنك توقعه من أول رسالة حتى يوم الإطلاق — وما بعده.",
    "build.eyebrow": "ما أبنيه",
    "build.title": "المنتجات التي أقدّمها",
    "build.desc": "أنواع المشاريع التي أعمل عليها، من مواقع الشركات ثنائية اللغة إلى المنصات المتكاملة.",
    "stack.eyebrow": "التقنيات",
    "stack.title": "التقنيات التي أعمل بها",

    "chat.title": "مرحباً، أنا مجاهد 👋",
    "chat.subtitle": "عادةً أرد خلال ساعات قليلة",
    "chat.greeting": "شكراً لزيارتك! ماذا تود أن تعرف؟",
    "chat.q1": "ما الخدمات التي تقدمها؟",
    "chat.a1": "أبني مواقع متعددة اللغات (إنجليزي / عربي من اليمين لليسار)، وتطبيقات ويب متكاملة باستخدام Next.js و Laravel، ولوحات تحكم، وإعادة تصميم المواقع الحالية.",
    "chat.q2": "هل أنت متاح لمشروع؟",
    "chat.a2": "نعم — أقبل حالياً مشاريع العمل الحر والعمل عن بُعد. أرسل لي وصفاً قصيراً وسأرد خلال يوم عمل واحد.",
    "chat.q3": "هل تبني مواقع عربية من اليمين لليسار؟",
    "chat.a3": "نعم. أبني واجهات عربية صحيحة مع تبديل سلس بين اللغتين — وليس مجرد نص معكوس. زر العربية في هذا الموقع مثال على ذلك.",
    "chat.q4": "كيف نبدأ؟",
    "chat.a4": "راسلني عبر واتساب أو البريد بما تحتاجه والمدة والميزانية. سنجري مكالمة قصيرة، ثم أرسل لك خطة واضحة وعرض سعر.",
    "chat.whatsapp": "تحدث عبر واتساب",
    "chat.email": "أرسل بريداً",
    "chat.open": "افتح المحادثة",
    "chat.close": "أغلق المحادثة",
  },
} as const;

export const DICT_REF = DICT;
export type Key = keyof (typeof DICT)["en"];

export interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <K extends Key>(key: K) => (typeof DICT)["en"][K];
}

export const LangContext = createContext<LangCtx | null>(null);
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}

/** Pick the English or Arabic variant of a value. */
export function useBi() {
  const { lang } = useLang();
  return <T,>(en: T, ar?: T): T => (lang === "ar" && ar !== undefined ? ar : en);
}
