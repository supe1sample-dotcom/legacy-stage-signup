import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";

import { eventConfig } from "@/config/event";
import { EASE, Reveal, Section, SectionHeading } from "./primitives";

export function Schedule() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const { schedule } = eventConfig;

  return (
    <Section id="schedule" tone="burgundy">
      <SectionHeading label="04 / The Day Unfolds" title="“A Day Worth Remembering.”" />

      <ol ref={ref} className="relative mt-14 max-w-2xl pl-10">
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-2 w-px bg-gold/20" />
        <motion.span
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-2 w-px origin-top bg-gold"
          style={{ scaleY: reduced ? 1 : scrollYProgress }}
        />
        {schedule.map((entry) => (
          <motion.li
            key={`${entry.time}-${entry.title}`}
            className="relative pb-12"
            initial={reduced ? false : { opacity: 0.35, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span
              aria-hidden="true"
              className="absolute top-2 -left-10 ml-[0.1875rem] size-2.5 rotate-45 border border-gold bg-background"
            />
            <p className="label-caps">{entry.time}</p>
            <p className="mt-2 font-display text-3xl text-ivory sm:text-4xl">{entry.title}</p>
          </motion.li>
        ))}
        <li className="relative">
          <span
            aria-hidden="true"
            className="absolute top-2 -left-10 ml-[0.1875rem] size-2.5 rotate-45 border border-gold/40 bg-background"
          />
          <Reveal>
            <p className="font-display text-2xl text-muted-foreground italic">
              Full itinerary will be revealed soon.
            </p>
          </Reveal>
        </li>
      </ol>
    </Section>
  );
}
