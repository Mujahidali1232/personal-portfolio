import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-6 md:mb-16",
        !centered && action && "md:flex-row md:items-end md:justify-between",
        centered && "items-center text-center",
        className,
      )}
    >
      <Reveal className={cn("max-w-2xl", centered && "mx-auto")}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="display mt-5 text-balance text-[2rem] leading-[1.05] sm:text-4xl md:text-5xl">{title}</h2>
        {description && (
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
        )}
      </Reveal>
      {action && <Reveal delay={0.1}>{action}</Reveal>}
    </div>
  );
}
