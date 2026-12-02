import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "emailjs-com";
import { ArrowUpRight, Check, Copy, Loader2, Mail, MapPin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/common/Reveal";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const TOPICS = ["Full stack app", "Frontend", "Backend / API", "Dashboard", "Full-time role", "Other"] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email"),
  topic: z.enum(TOPICS),
  message: z.string().trim().min(10, "Tell me a little more (at least 10 characters)"),
  company: z.string().max(0).optional(), // honeypot
});
type FormValues = z.infer<typeof schema>;

const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined,
  user: import.meta.env.VITE_EMAILJS_USER_ID as string | undefined,
};
const emailJsReady = Boolean(EMAILJS.service && EMAILJS.template && EMAILJS.user);

export function Contact() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", topic: "Full stack app", message: "", company: "" },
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
    if (values.company) return; // bot

    // Without EmailJS keys, fall back to the visitor's email client.
    if (!emailJsReady) {
      const subject = encodeURIComponent(`${values.topic} — enquiry from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
      window.location.assign(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`);
      return;
    }

    try {
      await emailjs.send(
        EMAILJS.service!,
        EMAILJS.template!,
        {
          from_name: values.name,
          from_email: values.email,
          reply_to: values.email,
          topic: values.topic,
          message: `[${values.topic}]\n\n${values.message}`,
        },
        EMAILJS.user!,
      );
      setSent(true);
      reset();
      toast({ title: "Message sent", description: "Thanks for reaching out — I'll reply as soon as I can." });
    } catch {
      toast({
        title: "Couldn't send your message",
        description: `Please try again, or email me directly at ${PROFILE.email}.`,
        variant: "destructive",
      });
    }
  };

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
                Tell me about your product, your timeline and what you need. I'm open to freelance projects, contract work
                and full-time remote roles.
              </p>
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
                <MapPin className="h-4 w-4" />
                {PROFILE.location} · {PROFILE.timezone} · Working remotely worldwide
              </div>
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="panel relative space-y-6 p-6 sm:p-8"
              aria-label="Contact form"
            >
              {sent && (
                <div role="status" className="flex items-center gap-2 rounded-xl border border-royal/30 bg-royal/[0.08] px-4 py-3 text-sm text-foreground">
                  <Check className="h-4 w-4 text-brand" /> Thanks! Your message has been sent.
                </div>
              )}

              <fieldset>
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

              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Your name" error={errors.name?.message} id="name">
                  <input id="name" autoComplete="name" placeholder="Jane Smith" {...register("name")} className={inputCls(!!errors.name)} />
                </Field>
                <Field label="Email" error={errors.email?.message} id="email">
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    {...register("email")}
                    className={inputCls(!!errors.email)}
                  />
                </Field>
              </div>

              <Field label="Project details" error={errors.message?.message} id="message">
                <textarea
                  id="message"
                  rows={5}
                  placeholder="A short description of what you're building, your timeline and any links…"
                  {...register("message")}
                  className={cn(inputCls(!!errors.message), "h-auto resize-none py-3")}
                />
              </Field>

              {/* Honeypot — hidden from humans */}
              <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...register("company")} />

              <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs text-muted-foreground">
                  {emailJsReady ? "Your message goes straight to my inbox." : "Opens your email app with the message ready to send."}
                </p>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
                  {isSubmitting ? (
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const inputCls = (invalid: boolean) =>
  cn(
    "h-12 w-full rounded-xl border bg-background px-4 text-[15px] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/30",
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
