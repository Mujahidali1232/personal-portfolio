import { Languages } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** Highlights a project's language support, e.g. "Arabic / English · RTL". */
export function LanguageBadge({ project, className }: { project: Project; className?: string }) {
  if (!project.languages?.length) return null;

  const extras = [project.rtl && "RTL", project.multiCurrency && "Multi-currency"].filter(Boolean) as string[];

  return (
    <p
      className={cn(
        "inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-royal/30 bg-royal/[0.08] px-3 py-1.5 text-[12.5px] font-medium text-foreground",
        className,
      )}
    >
      <Languages className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />
      <span>{project.languages.join(" / ")}</span>
      {extras.map((e) => (
        <span key={e} className="inline-flex items-center gap-2 text-brand">
          <span aria-hidden className="h-1 w-1 rounded-full bg-royal/60" />
          {e}
        </span>
      ))}
    </p>
  );
}
