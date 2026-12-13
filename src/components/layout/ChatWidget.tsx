import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MessageCircle, X } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { PROFILE } from "@/data/portfolio";
import { useLang } from "@/i18n";

const QUESTIONS = [
  ["chat.q1", "chat.a1"],
  ["chat.q2", "chat.a2"],
  ["chat.q3", "chat.a3"],
  ["chat.q4", "chat.a4"],
] as const;
type MsgKey = "chat.greeting" | (typeof QUESTIONS)[number][number];
type Msg = { from: "me" | "you"; key: MsgKey };

/**
 * Floating chat button with quick answers to common questions and direct
 * WhatsApp / email links. It answers from a fixed list — no AI backend.
 */
export function ChatWidget() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ from: "me", key: "chat.greeting" }]);
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (q: (typeof QUESTIONS)[number]) => {
    if (typing) return;
    setMessages((m) => [...m, { from: "you", key: q[0] }]);
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "me", key: q[1] }]);
    }, 700);
  };

  const asked = new Set(messages.filter((m) => m.from === "you").map((m) => m.key));
  const remaining = QUESTIONS.filter((q) => !asked.has(q[0]));
  const waText = encodeURIComponent(lang === "ar" ? "مرحباً مجاهد، أود مناقشة مشروع." : "Hi Mujahid, I'd like to discuss a project.");

  return (
    <div className="fixed bottom-5 end-5 z-[35] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t("chat.title")}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[min(540px,calc(100vh-7rem))] w-[min(370px,calc(100vw-2.5rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-white/10 bg-[hsl(222,24%,7%)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] rtl:origin-bottom-left"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] bg-gradient-to-r from-royal/20 to-transparent p-4 rtl:bg-gradient-to-l">
              <div className="relative">
                <img src="/mujahid-cutout.webp" alt="" className="h-10 w-10 rounded-full bg-gradient-to-br from-[hsl(184,45%,40%)] to-[hsl(200,40%,18%)] object-cover object-top" />
                <span className="absolute bottom-0 end-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[hsl(222,24%,7%)]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-heading text-[15px] font-bold text-foreground">{t("chat.title")}</p>
                <p className="text-[12px] text-muted-foreground">{t("chat.subtitle")}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("chat.close")}
                className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-white/10 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={m.from === "me" ? "flex justify-start" : "flex justify-end"}>
                  <p
                    className={
                      m.from === "me"
                        ? "max-w-[85%] rounded-2xl rounded-ss-md bg-white/[0.06] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-foreground/90"
                        : "max-w-[85%] rounded-2xl rounded-se-md bg-royal px-3.5 py-2.5 text-[13.5px] leading-relaxed text-primary-foreground"
                    }
                  >
                    {t(m.key)}
                  </p>
                </div>
              ))}
              {typing && (
                <div className="flex w-fit gap-1 rounded-2xl rounded-ss-md bg-white/[0.06] px-4 py-3" aria-label="typing">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              )}

              {remaining.length > 0 && !typing && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {remaining.map((q) => (
                    <button
                      key={q[0]}
                      type="button"
                      onClick={() => ask(q)}
                      className="rounded-full border border-royal/30 bg-royal/[0.08] px-3 py-1.5 text-start text-[12.5px] font-medium text-brand transition-colors hover:bg-royal/20"
                    >
                      {t(q[0])}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-white/[0.07] p-3">
              <a
                href={`https://wa.me/${PROFILE.whatsapp}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-[13px] font-semibold text-black transition hover:brightness-110"
              >
                <SiWhatsapp className="h-4 w-4" /> {t("chat.whatsapp")}
              </a>
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent("Project inquiry from your portfolio")}`}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] text-[13px] font-semibold text-foreground transition hover:bg-white/[0.08]"
              >
                <Mail className="h-4 w-4" /> {t("chat.email")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? t("chat.close") : t("chat.open")}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[hsl(178,60%,78%)] to-royal text-primary-foreground shadow-[0_0_30px_-4px_hsl(var(--royal)/0.7)] transition-transform hover:scale-105"
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full bg-royal/40 [animation-duration:2.4s]" />}
        {open ? <X className="relative h-5 w-5" /> : <MessageCircle className="relative h-6 w-6" />}
        {!open && <span className="absolute end-0.5 top-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-background" />}
      </button>
    </div>
  );
}
