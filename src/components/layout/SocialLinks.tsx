import { SiGithub, SiWhatsapp, SiX } from "react-icons/si";
import { Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "GitHub", href: PROFILE.social.github, Icon: SiGithub },
  { label: "LinkedIn", href: PROFILE.social.linkedin, Icon: Linkedin },
  { label: "X (Twitter)", href: PROFILE.social.twitter, Icon: SiX },
  { label: "WhatsApp", href: PROFILE.whatsapp ? `https://wa.me/${PROFILE.whatsapp}` : "", Icon: SiWhatsapp },
  { label: "Email", href: `mailto:${PROFILE.email}`, Icon: Mail },
].filter((l) => Boolean(l.href));

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {LINKS.map(({ label, href, Icon }) => {
        const external = href.startsWith("http");
        return (
          <li key={label}>
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
              title={label}
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/50 hover:text-foreground"
            >
              <Icon className="h-4 w-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
