import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AlertCircle, ArrowUpRight, CalendarClock, Check, Copy, Loader2, Mail, MapPin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { FREELANCE, PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

const TOPICS = ["Bilingual / RTL website", "Full stack app", "Website", "Dashboard", "Backend / API", "Other"] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "That name is a little long"),
  email: z.string().trim().email("Please enter a valid email"),
  topic: z.enum(TOPICS),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more (at least 20 characters)")
    .max(5000, "Please keep it under 5,000 characters"),
  company: z.string().max(0).optional(), // honeypot
});
type FormValues = z.infer<typeof schema>;

/**
 * Delivery: enquiries are emailed to FORM_RECIPIENT.
 *
 * - Default: FormSubmit (https://formsubmit.co) — no key needed. The very first
 *   submission sends a one-time activation email to the recipient; after that
 *   link is clicked, every enquiry is delivered. FormSubmit then also gives you a
 *   random alias you can put in VITE_FORM_EMAIL to keep the address out of the code.
 * - Optional: set VITE_FORM_KEY to a Web3Forms access key to use Web3Forms instead.
 */
const FORM_KEY = (import.meta.env.VITE_FORM_KEY as string | undefined)?.trim() || "";
const FORM_RECIPIENT = (import.meta.env.VITE_FORM_EMAIL as string | undefined)?.trim() || PROFILE.email;

interface Enquiry {
  name: string;
  email: string;
  topic: string;
  message: string;
}

async function sendEnquiry(v: Enquiry) {
  const subject = `New enquiry: ${v.topic} — ${v.name}`;

  const res = FORM_KEY
    ? await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject,
          from_name: "Portfolio contact form",
          name: v.name,
          email: v.email,
          topic: v.topic,
          message: v.message,
          botcheck: "",
        }),
      })
    : await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(FORM_RECIPIENT)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: v.name,
          email: v.email, // FormSubmit uses this as the reply-to address
          topic: v.topic,
          message: v.message,
          _subject: subject,
          _template: "table",
          _captcha: "false",
        }),
      });

  const data = (await res.json().catch(() => null)) as { success?: boolean | string; message?: string } | null;
  const ok = res.ok && (data?.success === true || data?.success === "true");
  if (!ok) throw new Error(data?.message || `Request failed (${res.status})`);
}

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", topic: "Bilingual / RTL website", message: "", company: "" },
  });
  const topic = useWatch({ control, name: "topic" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.assign(`mailto:${PROFILE.email}`);
    }
  };

  const onSubmit = async (values: FormValues) => {
    if (values.company) return; // bot filled the honeypot

    setStatus("submitting");
    setErrorMsg("");
    try {
      await sendEnquiry({ name: values.name, email: values.email, topic: values.topic, message: values.message });
      setStatus("success");
      reset();
    } catch {
      setErrorMsg("Something went wrong while sending your message. Please try again, or email me directly.");
      setStatus("error");
    }
  };

  const submitting = status === "submitting";

  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-24 md:py-32">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000,transparent)]" />

      <div className="container">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left — pitch & direct contact */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">Contact</span>
              <h2 className="display mt-5 text-balance text-[2.4rem] leading-[1.02] sm:text-5xl md:text-6xl">
                Have a project in mind? <span className="serif-accent">Let's talk.</span>
              </h2>
              <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
                Tell me about your business, your timeline and what you need — a new bilingual website, a web app, or
                help with an existing one. I reply to every enquiry.
              </p>
              {FREELANCE.calendlyUrl && (
                <a
                  href={FREELANCE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-8"
                >
                  <CalendarClock className="h-4 w-4" /> Book a 15-min call
                </a>
              )}
            </Reveal>

            <Reveal delay={0.1} className="mt-10 space-y-3">
              <div className="panel flex items-center justify-between gap-4 p-4 pl-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <a href={`mailto:${PROFILE.email}`} className="truncate text-[15px] hover:text-brand">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-royal/50 hover:text-foreground"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-brand" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <a
                href={`https://wa.me/${PROFILE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="panel group flex items-center justify-between gap-4 p-4 pl-5 transition-colors hover:border-royal/50"
              >
                <span className="flex items-center gap-3.5 text-[15px]">
                  <SiWhatsapp className="h-4 w-4 text-muted-foreground" /> WhatsApp · {PROFILE.phone}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>

              <div className="flex items-center gap-3.5 px-5 pt-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                {PROFILE.location} · {PROFILE.timezone} · Working remotely worldwide
              </div>
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            {status === "success" ? (
              <div role="status" aria-live="polite" className="panel flex flex-col items-start p-6 sm:p-8">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-royal/40 bg-royal/[0.08]">
                  <Check className="h-5 w-5 text-brand" />
                </span>
                <h3 className="display mt-5 text-2xl">Thanks — your message is on its way.</h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  I'll get back to you by email soon. If it's urgent, you can also reach me on WhatsApp.
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-6 h-10">
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                aria-busy={submitting}
                className="panel relative space-y-6 p-6 sm:p-8"
                aria-label="Contact form"
              >
                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/[0.06] px-4 py-3 text-sm text-foreground"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>
                      {errorMsg}{" "}
                      <a href={`mailto:${PROFILE.email}`} className="font-medium underline underline-offset-2">
                        {PROFILE.email}
                      </a>
                    </span>
                  </div>
                )}

                <fieldset disabled={submitting}>
                  <legend className="mb-3 text-[13px] text-muted-foreground">What can I help with?</legend>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={topic === t}
                        onClick={() => setValue("topic", t, { shouldValidate: true })}
                        className={cn(
                          "rounded-full border px-3.5 py-1.5 text-[13px] transition-all duration-200",
                          topic === t
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border text-muted-foreground hover:border-royal/50 hover:text-foreground",
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset disabled={submitting} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field label="Your name" error={errors.name?.message} id="name">
                      <input
                        id="name"
                        autoComplete="name"
                        placeholder="Your full name"
                        aria-invalid={!!errors.name}
                        {...register("name")}
                        className={inputCls(!!errors.name)}
                      />
                    </Field>
                    <Field label="Email" error={errors.email?.message} id="email">
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        aria-invalid={!!errors.email}
                        {...register("email")}
                        className={inputCls(!!errors.email)}
                      />
                    </Field>
                  </div>

                  <Field label="Project details" error={errors.message?.message} id="message">
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="What are you building, which languages do you need, your timeline and any links…"
                      aria-invalid={!!errors.message}
                      {...register("message")}
                      className={cn(inputCls(!!errors.message), "h-auto resize-none py-3")}
                    />
                  </Field>
                </fieldset>

                {/* Honeypot — hidden from humans */}
                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...register("company")} />

                <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-xs text-muted-foreground">Your message goes straight to my inbox.</p>
                  <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-70 sm:w-auto">
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const inputCls = (invalid: boolean) =>
  cn(
    "h-12 w-full rounded-xl border bg-background px-4 text-[15px] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:opacity-60",
    invalid ? "border-destructive/60 focus:border-destructive" : "border-border hover:border-royal/50 focus:border-royal/60",
  );

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px] text-muted-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
