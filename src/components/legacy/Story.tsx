import storyOne from "@/assets/story1.webp";
import storyTwo from "@/assets/story2.webp";
import { ImageReveal, Ornament, Reveal, Section } from "./primitives";

export function Story() {
  return (
    <Section id="story">
      <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Reveal>
            <p className="label-caps">01 / The Story</p>
          </Reveal>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] font-medium text-ivory sm:text-6xl lg:text-7xl">
            <Reveal delay={0.08}>
              <span className="block">“We Came as Strangers.</span>
            </Reveal>
            <Reveal delay={0.2}>
              <span className="block text-gold italic">We Leave as a Legacy.”</span>
            </Reveal>
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-xl text-base leading-8 text-muted-foreground">
              Years of classrooms, friendships, laughter and countless memories have brought us to
              this moment. LEGACY is a celebration of everything we have been, everything we have
              shared and everything that awaits us beyond these familiar walls.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Ornament className="mt-10" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 font-display text-3xl text-ivory">This is not just a farewell.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-2 font-display text-3xl text-gold italic">This is our final chapter.</p>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-md pb-16 lg:max-w-none">
          <ImageReveal className="w-4/5 border border-gold/30 shadow-(--shadow-cinematic)">
            <img
              src={storyOne}
              alt="An empty school corridor at dusk, light falling through tall arched windows"
              width={960}
              height={1200}
              loading="lazy"
              className="aspect-4/5 w-full object-cover"
            />
          </ImageReveal>
          <ImageReveal className="absolute right-0 bottom-0 w-1/2 border border-gold/30 shadow-(--shadow-cinematic)">
            <img
              src={storyTwo}
              alt="A leather-bound book, a brass key and a lit candle on a wooden school desk"
              width={960}
              height={1200}
              loading="lazy"
              className="aspect-4/5 w-full object-cover"
            />
          </ImageReveal>
        </div>
      </div>
    </Section>
  );
}
