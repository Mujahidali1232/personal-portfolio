import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { CASE_STUDIES, NAV_LINKS, PROFILE } from "@/data/portfolio";
import { SocialLinks } from "./SocialLinks";
import { SectionLink } from "./SectionLink";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border pt-20">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-2xl">{PROFILE.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {PROFILE.role} building modern, scalable web applications with React, Next.js, Laravel and MySQL.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-underline mt-6 text-foreground"
            >
              {PROFILE.email} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          <nav aria-label="Footer — sections" className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Sections</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <SectionLink to={l.id} className="text-foreground/80 transition-colors hover:text-foreground">
                    {l.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer — case studies" className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Case studies</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {CASE_STUDIES.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="text-foreground/80 transition-colors hover:text-foreground">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Available for</p>
            <p className="mt-3 text-sm text-foreground/80">Remote roles · Freelance · Contract</p>
          </nav>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-border py-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {year} {PROFILE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>
              {PROFILE.location} · {PROFILE.timezone}
            </span>
            <SectionLink
              to="home"
              className="inline-flex items-center gap-1.5 text-foreground/80 transition-colors hover:text-foreground"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </SectionLink>
          </div>
        </div>
      </div>

      {/* Oversized signature wordmark */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="display -mb-[0.22em] text-center text-[22vw] leading-none text-foreground/[0.05] md:text-[17vw]">
          Mujahid
        </p>
      </div>
    </footer>
  );
}
