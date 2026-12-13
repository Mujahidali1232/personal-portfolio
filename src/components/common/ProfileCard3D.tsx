import { motion, useReducedMotion } from "framer-motion";
import { SiLaravel, SiNextdotjs, SiReact, SiTypescript } from "react-icons/si";
import { Languages } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Tilt } from "./Tilt";

/**
 * Portrait settings. `cutout: true` means the image has a transparent
 * background and sits straight on the teal backdrop; otherwise the white
 * studio background is blended into the backdrop with `multiply`.
 */
const PORTRAIT = { src: "/mujahid-cutout.webp", cutout: true };

const CHIPS = [
  { label: "Next.js", Icon: SiNextdotjs, pos: "-start-6 top-10", z: 90, delay: 0 },
  { label: "React", Icon: SiReact, pos: "-end-8 top-24", z: 120, delay: 1.2 },
  { label: "Laravel", Icon: SiLaravel, pos: "-start-10 bottom-36", z: 110, delay: 0.6 },
  { label: "TypeScript", Icon: SiTypescript, pos: "-end-6 bottom-24", z: 80, delay: 1.8 },
  { label: "Arabic RTL", Icon: Languages, pos: "start-1/2 -top-5 -translate-x-1/2", z: 70, delay: 2.4 },
];

/** Portrait on a backdrop, inside a card that tilts in 3D, with floating stack badges. */
export function ProfileCard3D() {
  const reduce = useReducedMotion();
  return (
    <Tilt max={10} glare={false} className="mx-auto w-full max-w-[380px]">
      <div className="relative [transform-style:preserve-3d]">
        {/* Glow + orbit ring behind the card */}
        <div aria-hidden className="absolute -inset-10 rounded-full bg-royal/25 blur-3xl [transform:translateZ(-80px)]" />
        <div
          aria-hidden
          className="absolute -inset-6 rounded-[40px] border border-royal/20 [transform:translateZ(-40px)_rotate(-4deg)]"
        />

        {/* The card */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-[hsl(220,22%,9%)] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),0_0_60px_-20px_hsl(var(--royal)/0.5)] [transform:translateZ(0)]">
          <div
            className={
              PORTRAIT.cutout
                ? "relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_50%_35%,hsl(184,45%,38%),hsl(200,40%,16%)_60%,hsl(220,30%,7%))]"
                : "relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_50%_32%,#f1fbfb,#c9ecee_38%,#86cfd5_70%,#4fa9b2)]"
            }
          >
            {/* Subtle studio lines */}
            <div aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_22px,rgba(255,255,255,0.08)_22px_23px)]" />
            <img
              src={PORTRAIT.src}
              alt={`Portrait of ${PROFILE.name}`}
              width={600}
              height={600}
              decoding="async"
              className={
                PORTRAIT.cutout
                  ? "absolute inset-x-0 bottom-0 h-[92%] w-full object-cover object-top"
                  : "absolute inset-x-0 bottom-0 h-full w-full object-cover object-[50%_25%] mix-blend-multiply"
              }
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[hsl(220,22%,9%)] via-[hsl(220,22%,9%)]/60 to-transparent" />
          </div>

          {/* Name plate */}
          <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-md [transform:translateZ(40px)]">
            <div>
              <p className="font-heading text-[15px] font-bold text-white">{PROFILE.name}</p>
              <p className="text-[12.5px] text-white/70">{PROFILE.role}</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Available
            </span>
          </div>
        </div>

        {/* Floating stack badges at different depths */}
        {CHIPS.map(({ label, Icon, pos, z, delay }) => (
          <div key={label} className={`absolute hidden sm:block ${pos}`} style={{ transform: `translateZ(${z}px)` }}>
            <motion.div
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay }}
              className="flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-[hsl(220,22%,11%)]/85 px-3 py-2 text-[12.5px] font-semibold text-foreground shadow-[0_16px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md"
            >
              <Icon className="h-4 w-4 text-brand" />
              {label}
            </motion.div>
          </div>
        ))}
      </div>
    </Tilt>
  );
}
