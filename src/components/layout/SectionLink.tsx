import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useLocation } from "wouter";

/** Scrolls to a section on the home page, navigating there first if needed. */
function useGoToSection() {
  const [location, navigate] = useLocation();

  return (id: string) => {
    if (location === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", id === "home" ? "/" : `/#${id}`);
      }
    } else {
      navigate(id === "home" ? "/" : `/#${id}`);
    }
  };
}

type SectionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** An accessible <a href="/#id"> that smooth-scrolls within the SPA. */
export function SectionLink({ to, onClick, children, ...rest }: SectionLinkProps) {
  const go = useGoToSection();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(to);
    onClick?.(e);
  };
  return (
    <a href={to === "home" ? "/" : `/#${to}`} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
