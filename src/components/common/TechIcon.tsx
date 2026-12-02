import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiClaude,
  SiCss,
  SiCursor,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbApi, TbBrandOpenai, TbDeviceDesktop } from "react-icons/tb";
import { cn } from "@/lib/utils";

const ICONS: Record<string, IconType> = {
  "React.js": SiReact,
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss,
  PHP: SiPhp,
  Laravel: SiLaravel,
  MySQL: SiMysql,
  "REST APIs": TbApi,
  "Tailwind CSS": SiTailwindcss,
  "Material UI": SiMui,
  Bootstrap: SiBootstrap,
  "Responsive Design": TbDeviceDesktop,
  Git: SiGit,
  GitHub: SiGithub,
  Figma: SiFigma,
  Cursor: SiCursor,
  Claude: SiClaude,
  ChatGPT: TbBrandOpenai,
  "GitHub Copilot": SiGithubcopilot,
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name];
  if (!Icon) return null;
  return <Icon aria-hidden className={cn("h-4 w-4 shrink-0", className)} />;
}
