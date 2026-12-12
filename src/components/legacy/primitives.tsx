import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Unmasks an image from the bottom edge upward. The outer box is what gets watched:
 * a fully clipped element never counts as in view, so the mask sits on the inner one.
 */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={cn("overflow-hidden", className)}
      initial={reduced ? false : "masked"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        variants={{
          masked: { clipPath: "inset(100% 0% 0% 0%)" },
          shown: { clipPath: "inset(0% 0% 0% 0%)" },
        }}
        transition={{ duration: 0.85, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Ornament({ className }: { className?: string }) {
  return (
    <motion.svg
      initial={{ scaleX: 0.25 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE }}
      aria-hidden="true"
      viewBox="0 0 240 24"
      className={cn("h-5 w-48 text-gold", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M0 12h86M154 12h86" opacity="0.6" />
      <path d="M120 3l9 9-9 9-9-9z" />
      <path d="M120 8l4 4-4 4-4-4z" fill="currentColor" stroke="none" />
      <path d="M98 12c4-6 9-6 13 0-4 6-9 6-13 0zM142 12c-4-6-9-6-13 0 4 6 9 6 13 0z" />
      <circle cx="90" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="150" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </motion.svg>
  );
}

export function Arrow() {
  return (
    <span aria-hidden="true" className="arrow">
      →
    </span>
  );
}

export function SectionHeading({
  label,
  title,
  children,
  align = "left",
}: {
  label?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {label ? (
        <Reveal>
          <p className="label-caps">{label}</p>
        </Reveal>
      ) : null}
      <Reveal delay={0.08}>
        <h2 className="mt-5 font-display text-4xl leading-[1.08] font-medium text-balance text-ivory sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>
      {children ? (
        <Reveal delay={0.16}>
          <div className="mt-6 text-base leading-relaxed text-muted-foreground">{children}</div>
        </Reveal>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  tone = "base",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "base" | "surface" | "burgundy";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-hidden px-6 py-24 sm:px-10 sm:py-32",
        tone === "base" && "bg-background",
        tone === "surface" && "bg-surface",
        tone === "burgundy" && "bg-linear-to-b from-background via-burgundy/60 to-background",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function showLogoFallback(event: React.SyntheticEvent<HTMLImageElement>) {
  const logo = event.currentTarget;
  if (logo.getAttribute("src") !== "/favicon.png") logo.src = "/favicon.png";
}
