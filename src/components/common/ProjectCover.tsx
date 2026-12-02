import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  project: Project;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

/**
 * Shows the project's real screenshot, or a clean generated cover when no
 * screenshot exists (never a stand-in image from a different project).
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
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand">{project.category}</p>
        <p className="mt-3 font-serif text-3xl italic text-foreground sm:text-4xl">{project.title}</p>
        <p className="mt-4 font-mono text-[11px] text-muted-foreground">{project.tech.slice(0, 4).join("  ·  ")}</p>
      </div>
    </div>
  );
}
