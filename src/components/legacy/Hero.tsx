import { showLogoFallback } from "./primitives";
import { motion, useReducedMotion, useInView, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import heroImage from "@/assets/hero.webp";
import { eventConfig } from "@/config/event";
import { usePass } from "./Pass";
import { Arrow, Ornament } from "./primitives";

const DUST = [
  { left: "8%", top: "62%", size: 2, duration: 13, delay: 0 },
  { left: "17%", top: "34%", size: 3, duration: 17, delay: 4 },
  { left: "26%", top: "78%", size: 2, duration: 15, delay: 7 },
  { left: "38%", top: "22%", size: 2, duration: 19, delay: 2 },
  { left: "47%", top: "70%", size: 3, duration: 14, delay: 9 },
  { left: "58%", top: "30%", size: 2, duration: 18, delay: 5 },
  { left: "66%", top: "84%", size: 2, duration: 16, delay: 1 },
  { left: "74%", top: "46%", size: 3, duration: 20, delay: 8 },
  { left: "83%", top: "66%", size: 2, duration: 15, delay: 3 },
  { left: "91%", top: "28%", size: 2, duration: 17, delay: 6 },
];

/** Opening sequence. CSS drives it and always ends hidden; this only removes it afterwards. */
export function Intro() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 1700);
    return () => window.clearTimeout(timer);
  }, []);
  if (done) return null;

  return (
    <div className="intro pointer-events-none" aria-hidden="true">
      <div className="damask intro-texture" /> <div className="glint" />
      <div className="relative flex flex-col items-center gap-6">
        <Ornament className="intro-ornament" />
        <img
          src={eventConfig.logo}
          onError={showLogoFallback}
          alt=""
          width={150}
          height={150}
          className="intro-logo size-36 border border-gold/40"
        />
        <p className="intro-sub font-cinzel text-xs tracking-[0.45em] text-gold uppercase">
          {eventConfig.subtitle}
        </p>
        <Ornament className="intro-ornament" />
      </div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const reduced = useReducedMotion();
  const visible = useInView(ref);
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const { openPass } = usePass();

  return (
    <section
      id="home"
      data-visible={visible}
      ref={ref}
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-28 text-center"
    >
      <motion.div
        aria-hidden="true"
        className="absolute -inset-y-12 inset-x-0 -z-10"
        style={{ y: reduced ? 0 : backgroundY }}
      >
        <img
          src={heroImage}
          alt=""
          width={1792}
          height={1008}
          fetchPriority="high"
          className="hero-photo size-full object-cover"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="hero-light absolute inset-x-0 top-0 -z-10 h-2/3 bg-radial-[ellipse_at_top] from-gold/15 via-transparent to-transparent"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {DUST.map((mote) => (
          <span
            key={mote.left}
            className="hero-dust"
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              animationDuration: `${mote.duration}s`,
              animationDelay: `${mote.delay}s`,
            }}
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-radial-[ellipse_at_center] from-transparent via-background/40 to-background"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-b from-transparent to-background"
      />

      <p className="label-caps">
        {eventConfig.school} • Batch {eventConfig.batch}
      </p>
      <img
        src={eventConfig.logo}
        onError={showLogoFallback}
        alt="Official LEGACY logo: LEGACY, The Final Chapter, 2026"
        width={150}
        height={150}
        className="mt-8 size-28 border border-gold/50 shadow-(--shadow-cinematic) sm:size-32"
      />
      <h1
        aria-label={eventConfig.name}
        className="mt-8 font-cinzel text-[clamp(2.75rem,13vw,9rem)] leading-none font-medium tracking-[0.12em] text-ivory"
      >
        {Array.from(eventConfig.name, (letter, i) => (
          <span
            aria-hidden="true"
            key={i}
            style={{ animationDelay: "calc(var(--opening) + " + (120 + i * 55) + "ms)" }}
          >
            {letter}
          </span>
        ))}
      </h1>
      <p className="mt-5 font-cinzel text-sm tracking-[0.5em] text-gold uppercase sm:text-base">
        {eventConfig.subtitle}
      </p>
      <p className="mt-2 font-display text-3xl text-ivory">{eventConfig.edition}</p>
      <Ornament className="mt-6" />
      <p className="mt-6 max-w-xl font-display text-2xl leading-snug text-ivory italic sm:text-3xl">
        “{eventConfig.tagline}”
      </p>
      <p className="mt-7 text-xs leading-7 tracking-[0.3em] text-ivory/90 uppercase">
        {eventConfig.dayLabel} • {eventConfig.timeLabel}
        <br />
        <span className="text-gold">{eventConfig.venue.name}</span>
      </p>
      <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <a href="#experience" className="btn-legacy">
          Discover the Experience <Arrow />
        </a>
        <button type="button" className="btn-legacy btn-legacy-solid" onClick={openPass}>
          Get Your Pass
        </button>
      </div>

      <a
        href="#countdown"
        aria-label="Scroll to the countdown"
        className="absolute bottom-6 left-1/2 flex h-14 w-11 -translate-x-1/2 flex-col items-center justify-end"
      >
        <span className="relative block h-10 w-px overflow-hidden bg-gold/25">
          <span className="scroll-cue absolute inset-x-0 top-0 block h-4 bg-gold" />
        </span>
      </a>
    </section>
  );
}
