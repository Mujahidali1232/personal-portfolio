import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  project: Project;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

const initials = (title: string) =>
  title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z0-9]/.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

/**
 * Shows the project's real screenshot, or a clean generated cover when no
 * screenshot exists (never a stand-in image from a different project).
 *
 * The generated cover deliberately shows a monogram instead of the project
 * title: every card already renders the title as its heading right below the
 * cover, so printing it here too made the title appear twice.
 */
export function ProjectCover({ project, className, imgClassName, eager }: ProjectCoverProps) {
  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden bg-surface", className)}>
        <img
          src={project.image}
          alt={`${project.title} — screenshot`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={cn("h-full w-full object-cover object-top", imgClassName)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-surface",
        className,
      )}
      role="img"
      aria-label={`${project.title} cover`}
    >
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />
      <div className={cn("relative px-8 text-center transition-transform duration-700", imgClassName)}>
        <span
          aria-hidden
          className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-border bg-card font-serif text-2xl italic text-foreground shadow-[0_10px_30px_-18px_rgba(38,52,69,0.45)] sm:h-20 sm:w-20 sm:text-3xl"
        >
          {initials(project.title)}
        </span>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-brand">{project.category}</p>
        <p className="mt-2 font-mono text-[11px] text-muted-foreground">{project.tech.slice(0, 4).join("  ·  ")}</p>
      </div>
    </div>
  );
}
