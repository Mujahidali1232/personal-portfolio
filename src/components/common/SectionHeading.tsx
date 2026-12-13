import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n";
import { Reveal } from "./Reveal";

interface HeadingText {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}

interface SectionHeadingProps extends HeadingText {
  /** Arabic versions, shown when the language toggle is set to عربي. */
  ar?: Partial<HeadingText>;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({ ar, align = "left", action, className, ...en }: SectionHeadingProps) {
  const { lang } = useLang();
  const { eyebrow, title, description } = lang === "ar" && ar ? { ...en, ...ar } : en;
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
        <h2 className="display mt-5 text-balance text-[2rem] font-bold leading-[1.08] sm:text-4xl md:text-5xl">{title}</h2>
        {description && (
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
        )}
      </Reveal>
      {action && <Reveal delay={0.1}>{action}</Reveal>}
    </div>
  );
}
