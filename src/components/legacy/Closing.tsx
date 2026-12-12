import { Instagram } from "lucide-react";
import { showLogoFallback } from "./primitives";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowUp, Plus } from "lucide-react";

import closingImage from "@/assets/closing.webp";
import { eventConfig, NAV_SECTIONS } from "@/config/event";
import { usePass } from "./Pass";
import { Arrow, Ornament, Reveal, Section, SectionHeading } from "./primitives";

export function Announcements() {
  const { announcements } = eventConfig;
  if (announcements.length === 0) return null;
  return (
    <Section id="announcements">
      <SectionHeading title="“From the House of LEGACY.”" />
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {announcements.map((item) => (
          <li key={`${item.date}-${item.title}`}>
            <Reveal>
              <article className="h-full border border-gold/25 bg-surface p-7">
                {item.image !== null ? (
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="mb-6 aspect-video w-full object-cover"
                  />
                ) : null}
                <p className="label-caps">{item.date}</p>
                <h3 className="mt-3 font-display text-3xl text-ivory">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                {item.action !== null ? (
                  <a href={item.action.href} className="btn-legacy mt-6">
                    {item.action.label} <Arrow />
                  </a>
                ) : null}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Community() {
  const { instagram } = eventConfig;
  return (
    <Section id="community" tone="burgundy">
      <div className="text-center">
        <SectionHeading
          align="center"
          label="07 / The Community"
          title="“The Legacy Lives Beyond This Page.”"
        >
          Every reveal, update and announcement arrives first on our Instagram.
        </SectionHeading>
        <Reveal delay={0.1}>
          <img
            src={eventConfig.logo}
            onError={showLogoFallback}
            alt="LEGACY logo"
            width={150}
            height={150}
            loading="lazy"
            className="mx-auto mt-12 size-28 rounded-full border border-gold object-cover p-1"
          />
          <p className="mt-6 font-display text-3xl text-ivory sm:text-4xl">{instagram.handle}</p>
          {instagram.followers !== null ? (
            <p className="label-caps mt-3">{instagram.followers} followers</p>
          ) : null}
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={instagram.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-legacy btn-legacy-solid"
            >
              Follow LEGACY <Arrow />
            </a>
            <a
              href={instagram.messageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-legacy"
            >
              Message the Organizers <Arrow />
            </a>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            Message link not opening?{" "}
            <a
              href={instagram.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline underline-offset-4"
            >
              Visit our profile
            </a>
            .
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="faq">
      <div className="mx-auto max-w-3xl">
        <SectionHeading title="“Before the Final Chapter.”" />
        <Reveal delay={0.1}>
          <Accordion.Root type="single" collapsible className="mt-12 border-t border-border">
            {eventConfig.faqs.map((faq) => (
              <Accordion.Item
                key={faq.question}
                value={faq.question}
                className="border-b border-border"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left font-display text-2xl text-ivory transition-colors duration-200 hover:text-gold">
                    {faq.question}
                    <Plus
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className="size-5 shrink-0 text-gold transition-transform duration-300 group-data-[state=open]:rotate-45"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <p className="pr-10 pb-6 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Reveal>
      </div>
    </Section>
  );
}

export function Closing() {
  const { openPass } = usePass();
  return (
    <section className="relative isolate overflow-hidden px-6 py-32 text-center sm:py-44">
      <img
        src={closingImage}
        alt=""
        width={1792}
        height={1008}
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-background via-background/40 to-background"
      />
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <Ornament className="mx-auto" />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-10 font-display text-4xl text-ivory sm:text-6xl">
            “Not Every Ending Is Goodbye.”
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-3 font-display text-4xl text-gold italic sm:text-6xl">
            “Some Chapters Become Legends.”
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-14 font-cinzel text-5xl tracking-[0.16em] text-ivory sm:text-7xl">
            {eventConfig.name}
          </p>
          <p className="mt-4 font-cinzel text-xs tracking-[0.45em] text-gold uppercase">
            {eventConfig.subtitle}
          </p>
          <p className="mt-4 text-xs tracking-[0.3em] text-ivory uppercase">
            {eventConfig.dateLabel}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" className="btn-legacy btn-legacy-solid" onClick={openPass}>
              Be Part of LEGACY
            </button>
            <a
              href={eventConfig.instagram.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-legacy"
            >
              Follow Our Journey <Arrow />
            </a>
          </div>
          <Ornament className="mx-auto mt-12" />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { instagram } = eventConfig;
  return (
    <footer className="border-t border-border bg-background px-6 pt-16 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:px-10 md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex items-start gap-5">
          <img
            src={eventConfig.logo}
            onError={showLogoFallback}
            alt="LEGACY logo"
            width={64}
            height={64}
            loading="lazy"
            className="size-16 border border-gold/40"
          />
          <div>
            <p className="font-cinzel text-lg tracking-[0.2em] text-ivory">LEGACY 2026</p>
            <p className="mt-1 font-display text-lg text-gold italic">{eventConfig.subtitle}</p>
            <p className="mt-2 text-xs tracking-[0.2em] text-muted-foreground uppercase">
              {eventConfig.school} • Batch {eventConfig.batch}
            </p>
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="label-caps">Explore</p>
          <ul className="mt-4 grid gap-1">
            {NAV_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors duration-200 hover:text-ivory"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label-caps">Contact</p>
          <a
            href={instagram.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={"Instagram " + instagram.handle}
            className="mt-4 inline-flex size-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:border-gold hover:bg-burgundy"
          >
            <Instagram aria-hidden="true" size={23} strokeWidth={1.6} />
          </a>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            For passes and questions, message the organizers on Instagram.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground">
          © 2026 LEGACY Farewell. A privately organised student celebration.
        </p>
        <a href="#home" className="btn-legacy min-h-11 self-start px-4 py-2 sm:self-auto">
          <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.5} /> Back to top
        </a>
      </div>
    </footer>
  );
}
