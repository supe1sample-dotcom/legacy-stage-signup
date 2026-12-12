import { eventConfig } from "@/config/event";
import { Arrow, ImageReveal, Ornament, Reveal, Section, SectionHeading } from "./primitives";

export function Venue() {
  const { venue } = eventConfig;
  return (
    <Section id="venue">
      <SectionHeading
        label="05 / The Destination"
        title="“An Extraordinary Setting for Our Final Chapter.”"
      />

      <Reveal>
        <div className="relative mt-14 overflow-hidden border border-gold/30 bg-linear-to-br from-burgundy via-surface to-background px-6 py-16 text-center shadow-(--shadow-cinematic) sm:py-24">
          <div aria-hidden="true" className="damask" />
          <div className="relative">
            <Ornament className="mx-auto" />
            <p className="mt-8 font-cinzel text-[clamp(2.25rem,10vw,6.5rem)] leading-none tracking-[0.14em] text-ivory uppercase">
              {venue.name}
            </p>
            <p className="mt-8 text-xs leading-7 tracking-[0.3em] text-ivory uppercase">
              {eventConfig.dateLabel}
              <br />
              <span className="text-gold">{eventConfig.timeLabel}</span>
            </p>
            {venue.address !== null ? (
              <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-muted-foreground">
                {venue.address}
              </p>
            ) : (
              <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-muted-foreground">
                The exact location will be shared by the organizers.
              </p>
            )}
            {venue.facilities.length > 0 ? (
              <ul className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-x-6 gap-y-2 text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {venue.facilities.map((facility) => (
                  <li key={facility}>{facility}</li>
                ))}
              </ul>
            ) : null}
            {venue.mapsUrl !== null ? (
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-legacy mt-10"
              >
                Get Directions <Arrow />
              </a>
            ) : null}
            <Ornament className="mx-auto mt-10" />
          </div>
        </div>
      </Reveal>

      {venue.photos.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {venue.photos.map((photo) => (
            <ImageReveal key={photo.src} className="border border-gold/25">
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
              />
            </ImageReveal>
          ))}
        </div>
      ) : null}
    </Section>
  );
}
