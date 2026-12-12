import { eventConfig } from "@/config/event";
import { cn } from "@/lib/utils";
import { ImageReveal, Reveal, Section, SectionHeading } from "./primitives";

export function Experience() {
  const { experiences } = eventConfig;
  return (
    <Section id="experience" tone="surface">
      <SectionHeading label="02 / The Experience" title="“More Than Just a Farewell.”" />

      {experiences.length === 0 ? (
        <Reveal>
          <p className="mt-12 font-display text-2xl text-muted-foreground italic">
            The experiences will be revealed soon.
          </p>
        </Reveal>
      ) : (
        <div className="mt-16 space-y-20">
          {experiences.map((experience, index) => (
            <article
              key={experience.title}
              className="group grid items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-14"
            >
              <ImageReveal
                className={cn(
                  "relative border border-gold/25 transition-colors duration-500 group-hover:border-gold",
                  index % 2 === 1 && "md:order-2",
                )}
              >
                <img
                  src={experience.image}
                  alt={experience.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-background/35 transition-opacity duration-500 group-hover:opacity-40"
                />
              </ImageReveal>
              <Reveal delay={0.1}>
                <p className="label-caps">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-display text-4xl text-ivory sm:text-5xl">
                  {experience.title}
                </h3>
                <p className="mt-5 max-w-md text-base leading-8 text-muted-foreground">
                  {experience.description}
                </p>
                {experience.details !== null ? (
                  <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                    {experience.details}
                  </p>
                ) : null}
                <span
                  aria-hidden="true"
                  className="mt-6 block h-px w-16 origin-left bg-gold transition-transform duration-500 group-hover:scale-x-150"
                />
              </Reveal>
            </article>
          ))}
          <Reveal>
            <p className="text-sm tracking-[0.2em] text-muted-foreground uppercase">
              More will be revealed soon.
            </p>
          </Reveal>
        </div>
      )}
    </Section>
  );
}
