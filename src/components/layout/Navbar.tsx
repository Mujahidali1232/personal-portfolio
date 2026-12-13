import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useLocation } from "wouter";
import { PROFILE } from "@/data/portfolio";
import { useActiveSection, useScrolled } from "@/hooks/use-portfolio";
import { useLang } from "@/i18n";
import { cn } from "@/lib/utils";
import { SectionLink } from "./SectionLink";

const DESKTOP_IDS = ["about", "projects", "case-studies", "services", "experience", "faq"] as const;
const MOBILE_IDS = ["home", "about", "case-studies", "projects", "skills", "services", "experience", "process", "faq", "contact"] as const;
const SECTION_IDS = ["home", ...DESKTOP_IDS, "github", "tech-stack", "why", "what-i-build", "skills", "process", "contact"];
const NO_IDS: string[] = [];

/** "Hire Me" opens a WhatsApp chat with a ready-made first message. */
const HIRE_URL = `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(
  "Hi Mujahid, I found your portfolio and would like to hire you for a project.",
)}`;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const scrolled = useScrolled(24);
  const active = useActiveSection(location === "/" ? SECTION_IDS : NO_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const { t, lang } = useLang();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className={cn(
          "fixed inset-x-0 top-0 z-[70] h-[3px] bg-gradient-to-r from-[hsl(178,60%,78%)] via-royal to-[hsl(192,55%,56%)]",
          lang === "ar" ? "origin-right" : "origin-left",
        )}
      />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || open ? "glass-nav" : "border-b border-transparent bg-transparent",
        )}
      >
        <nav aria-label="Primary" className="container flex h-[68px] items-center justify-between gap-4">
          <SectionLink
            to="home"
            className="font-heading text-[19px] font-bold tracking-tight text-foreground"
            aria-label={`${PROFILE.name} — home`}
            onClick={() => setOpen(false)}
          >
            {lang === "ar" ? "مجاهد علي" : PROFILE.name}
          </SectionLink>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {DESKTOP_IDS.map((id) => (
              <li key={id}>
                <SectionLink
                  to={id}
                  className={cn(
                    "relative px-3 py-2 text-[14px] font-medium transition-colors",
                    active === id ? "text-foreground" : "text-foreground/70 hover:text-foreground",
                  )}
                >
                  {t(`nav.${id}`)}
                  {active === id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-royal"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </SectionLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <a
              href={HIRE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hidden h-10 px-5 text-[14px] sm:inline-flex"
            >
              <SiWhatsapp className="h-4 w-4" /> {t("nav.hire")}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-foreground transition-colors hover:bg-white/5 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ x: lang === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: lang === "ar" ? "-100%" : "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 end-0 z-[45] flex w-[82%] max-w-sm flex-col border-s border-white/10 bg-[hsl(222,26%,6%)] px-6 pb-8 pt-24 lg:hidden"
            >
              <ul className="flex-1 space-y-1 overflow-y-auto">
                {MOBILE_IDS.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: lang === "ar" ? -12 : 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i + 0.1 }}
                  >
                    <SectionLink
                      to={id}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-xl px-3 py-2.5 text-[17px] font-medium transition-colors",
                        active === id ? "bg-white/[0.06] text-foreground" : "text-foreground/75 hover:bg-white/[0.04] hover:text-foreground",
                      )}
                    >
                      {t(`nav.${id}`)}
                    </SectionLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 space-y-4 border-t border-white/10 pt-6">
                <a
                  href={HIRE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  <SiWhatsapp className="h-4 w-4" /> {t("nav.hire")}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
