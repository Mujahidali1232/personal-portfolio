import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLocation } from "wouter";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { useActiveSection, useScrolled } from "@/hooks/use-portfolio";
import { cn } from "@/lib/utils";
import { SectionLink } from "./SectionLink";

// Also observe sections without a nav item so the highlight clears over them.
const SECTION_IDS = ["home", ...NAV_LINKS.map((l) => l.id), "github", "process", "contact"];
const NO_IDS: string[] = [];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const scrolled = useScrolled(24);
  const active = useActiveSection(location === "/" ? SECTION_IDS : NO_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Lock scroll + close on Escape while the mobile menu is open.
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
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-royal/80"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Primary"
          className={cn(
            "mx-auto flex h-14 max-w-[1200px] items-center justify-between rounded-full border px-3 pl-4 transition-all duration-500 sm:pl-5",
            scrolled || open
              ? "border-border bg-card/85 shadow-[0_10px_30px_-18px_rgba(38,52,69,0.35)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <SectionLink
            to="home"
            className="group flex items-center gap-2.5 text-[15px] font-semibold tracking-tight"
            aria-label={`${PROFILE.name} — home`}
            onClick={() => setOpen(false)}
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-border bg-card font-mono text-[11px] text-foreground transition-colors group-hover:border-royal/50">
              MA
            </span>
            <span>
              Mujahid<span className="text-muted-foreground"> Ali</span>
            </span>
          </SectionLink>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <SectionLink
                  to={link.id}
                  className={cn(
                    "relative isolate rounded-full px-3.5 py-2 text-[13.5px] transition-colors",
                    active === link.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-surface"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </SectionLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <SectionLink to="contact" className="btn-primary hidden h-9 px-4 text-[13px] sm:inline-flex">
              Let's talk <ArrowUpRight className="h-3.5 w-3.5" />
            </SectionLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-surface lg:hidden"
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
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container flex h-full flex-col justify-between pb-10 pt-28">
              <ul className="space-y-1">
                {[{ label: "Home", id: "home" }, ...NAV_LINKS, { label: "Contact", id: "contact" }].map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.35 }}
                  >
                    <SectionLink
                      to={link.id}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 border-b border-border py-3.5 text-2xl font-medium tracking-tight text-foreground/90 hover:text-foreground"
                    >
                      <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                      {link.label}
                    </SectionLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 space-y-2 text-sm text-muted-foreground">
                <a href={`mailto:${PROFILE.email}`} className="block text-foreground">
                  {PROFILE.email}
                </a>
                <p>{PROFILE.availability}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
