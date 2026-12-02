import { useState } from "react";
import { ArrowUpRight, ExternalLink, GitFork, Star } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { GITHUB_PROFILE, LANGUAGE_COLORS, type Repo } from "@/data/github";
import { useGithubRepos } from "@/hooks/use-github-repos";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { handleSpotlight } from "@/hooks/use-portfolio";

const INITIAL = 6;

const dateFmt = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" });

export function GithubRepos() {
  const { repos, source, syncedAt } = useGithubRepos();
  const [expanded, setExpanded] = useState(false);

  if (repos.length === 0) return null;
  const visible = expanded ? repos : repos.slice(0, INITIAL);

  return (
    <section id="github" className="border-b border-border bg-surface pb-24 md:pb-32">
      <div className="container">
        <SectionHeading
          eyebrow="Open source"
          title={
            <>
              More on <span className="serif-accent">GitHub</span>
            </>
          }
          description="Other public repositories — client websites, experiments and earlier projects — pulled directly from my GitHub."
          action={
            <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <SiGithub className="h-4 w-4" /> View GitHub profile
            </a>
          }
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((repo, i) => (
            <Reveal as="li" key={repo.name} delay={(i % 3) * 0.05}>
              <RepoCard repo={repo} />
            </Reveal>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span className={source === "live" ? "h-1.5 w-1.5 rounded-full bg-royal" : "h-1.5 w-1.5 rounded-full bg-border"} />
            {source === "live"
              ? `Live from the GitHub API · ${repos.length} repositories`
              : `Synced ${dateFmt.format(new Date(syncedAt))} · ${repos.length} repositories`}
          </p>
          {repos.length > INITIAL && (
            <button type="button" onClick={() => setExpanded((v) => !v)} className="btn-ghost h-10">
              {expanded ? "Show fewer" : `Show all ${repos.length}`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function RepoCard({ repo }: { repo: Repo }) {
  const demo = repo.homepageVerified ? repo.homepage : null;

  return (
    <article
      onMouseMove={handleSpotlight}
      className="spotlight panel group relative flex h-full flex-col p-5 transition-colors duration-500 hover:border-royal/50 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 break-words font-mono text-[15px] font-medium text-foreground">
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
            aria-label={`${repo.name} on GitHub`}
          >
            {repo.name}
          </a>
        </h3>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>

      {(repo.fork || repo.archived) && (
      <div className="mt-2 flex flex-wrap gap-1.5">
        {repo.fork && (
          <span className="chip gap-1">
            <GitFork className="h-3 w-3" /> Fork
          </span>
        )}
        {repo.archived && <span className="chip">Archived</span>}
      </div>
      )}

      <p className={repo.description ? "mt-2 line-clamp-4 text-sm leading-relaxed text-muted-foreground" : "mt-2 text-sm italic text-muted-foreground"}>
        {repo.description?.trim() || "No description provided on GitHub."}
      </p>

      <dl className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-[12.5px] text-muted-foreground">
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Language</dt>
            <span
              aria-hidden
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: LANGUAGE_COLORS[repo.language] ?? "#8b8b93" }}
            />
            <dd>{repo.language}</dd>
          </div>
        )}
        <div className="flex items-center gap-1">
          <dt className="sr-only">Stars</dt>
          <Star className="h-3.5 w-3.5" aria-hidden />
          <dd>{repo.stars}</dd>
        </div>
        <div className="flex items-center gap-1">
          <dt className="sr-only">Last updated</dt>
          <dd>Updated {dateFmt.format(new Date(repo.pushedAt))}</dd>
        </div>
      </dl>

      <div className="relative z-10 mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4 text-[13px]">
        <a href={repo.url} target="_blank" rel="noopener noreferrer" className="link-underline text-[13px] text-muted-foreground hover:text-foreground">
          <SiGithub className="h-3.5 w-3.5" /> Source
        </a>
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer" className="link-underline text-[13px] text-brand">
            Live demo <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </article>
  );
}
