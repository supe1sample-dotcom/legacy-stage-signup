import { motion, useReducedMotion } from "motion/react";
import { Fragment, memo, useEffect, useState } from "react";

import { eventConfig } from "@/config/event";
import { getCountdownParts, getEventPhase } from "@/lib/countdown";
import { Ornament, Reveal } from "./primitives";

const START_MS = Date.parse(eventConfig.startsAt);
const UNITS = ["days", "hours", "minutes", "seconds"] as const;

const Heading = memo(function Heading() {
  return (
    <>
      <Reveal>
        <h2 className="font-display text-4xl font-medium text-ivory sm:text-6xl">
          “Every Chapter Has an Ending.”
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <p className="mt-4 text-sm tracking-[0.2em] text-muted-foreground uppercase">
          The countdown to ours has begun.
        </p>
      </Reveal>
    </>
  );
});
export function Countdown() {
  // The clock is read after mount so the server and the browser render the same first frame.
  const reduced = useReducedMotion();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    function tick() {
      const time = Date.now();
      setNow(time);
      if (time >= START_MS || eventConfig.concluded) window.clearInterval(timer);
    }
    const timer = window.setInterval(tick, 1000);
    tick();
    return () => window.clearInterval(timer);
  }, []);

  const phase = now === null ? "before" : getEventPhase(now, START_MS, eventConfig.concluded);
  const parts = now === null ? null : getCountdownParts(now, START_MS);

  return (
    <section
      id="countdown"
      className="relative isolate overflow-hidden bg-linear-to-b from-background via-burgundy/70 to-background px-6 py-24 text-center sm:py-32"
    >
      <div aria-hidden="true" className="damask" />
      <div className="relative mx-auto max-w-5xl">
        {phase === "before" ? (
          <>
            <Heading />
            <Reveal delay={0.16}>
              <div
                role="timer"
                aria-label="Time until LEGACY begins"
                className="mt-14 grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-start"
              >
                {UNITS.map((unit, index) => {
                  const value = parts === null ? "--" : String(parts[unit]).padStart(2, "0");
                  return (
                    <Fragment key={unit}>
                      {index > 0 ? (
                        <span aria-hidden="true" className="mt-2 h-16 w-px bg-gold/30 sm:h-28" />
                      ) : null}
                      <motion.div
                        initial={reduced ? false : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.065 }}
                        className="px-1"
                      >
                        <p className="font-display text-[clamp(2.5rem,11vw,7.5rem)] leading-none text-ivory tabular-nums">
                          <span key={value} className="count-tick" data-testid={`count-${unit}`}>
                            {value}
                          </span>
                        </p>
                        <p className="label-caps mt-3 text-[0.55rem] sm:text-[0.6875rem]">{unit}</p>
                      </motion.div>
                    </Fragment>
                  );
                })}
              </div>
            </Reveal>
          </>
        ) : (
          <Reveal>
            <Ornament className="mx-auto" />
            <h2 className="mt-8 font-cinzel text-3xl leading-tight tracking-[0.14em] text-ivory sm:text-5xl">
              {phase === "live"
                ? "THE FINAL CHAPTER IS HERE."
                : "THE CHAPTER ENDS. THE LEGACY REMAINS."}
            </h2>
            <Ornament className="mx-auto mt-8" />
          </Reveal>
        )}
      </div>
    </section>
  );
}
