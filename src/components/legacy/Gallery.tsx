import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

import { eventConfig } from "@/config/event";
import { ImageReveal, Ornament, Reveal, Section, SectionHeading } from "./primitives";

export function Gallery() {
  const items = eventConfig.gallery;
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef<number | null>(null);

  const step = (delta: number) => {
    if (items.length === 0) return;
    setIndex((prev) => (prev + delta + items.length) % items.length);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const currentItem = items[index];

  return (
    <Section id="gallery" tone="surface">
      <SectionHeading label="06 / The Archive" title="“Moments Become Memories.”" />

      {items.length === 0 ? (
        <Reveal>
          <div className="mt-14 border border-gold/25 px-6 py-20 text-center">
            <Ornament className="mx-auto" />
            <p className="mt-8 font-display text-3xl text-ivory italic sm:text-4xl">
              The archive is yet to be written.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Official posters, teasers and photographs will appear here.
            </p>
          </div>
        </Reveal>
      ) : (
        <ul className="mt-14 columns-2 gap-4 lg:columns-3">
          {items.map((item, itemIndex) => (
            <li key={item.src} className="mb-4 break-inside-avoid">
              <ImageReveal className="border border-gold/20">
                <button
                  type="button"
                  aria-label={`Open photograph ${itemIndex + 1} of ${items.length}: ${item.alt}`}
                  className="block w-full"
                  onClick={(event) => {
                    opener.current = event.currentTarget;
                    setIndex(itemIndex);
                    setOpen(true);
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="h-auto w-full transition-transform duration-700 hover:scale-[1.03]"
                  />
                </button>
              </ImageReveal>
            </li>
          ))}
        </ul>
      )}

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              opener.current?.focus({ preventScroll: true });
            }}
            onKeyDown={onKeyDown}
            onTouchStart={(event) => {
              touchStart.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const end = event.changedTouches[0]?.clientX;
              if (touchStart.current === null || end === undefined) return;
              const distance = end - touchStart.current;
              if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1);
              touchStart.current = null;
            }}
            className="legacy-overlay fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4 outline-hidden"
          >
            <Dialog.Title className="sr-only">Photograph</Dialog.Title>
            {currentItem ? (
              <img
                key={currentItem.src}
                onLoad={(event) => event.currentTarget.classList.add("ready")}
                src={currentItem.src}
                alt={currentItem.alt}
                className="archive-photo max-h-[82dvh] max-w-full object-contain"
              />
            ) : null}
            <p aria-live="polite" className="label-caps absolute top-5 left-5">
              {index + 1} / {items.length}
            </p>
            <Dialog.Close
              aria-label="Close photograph"
              className="absolute top-2 right-2 grid size-11 place-items-center text-gold"
            >
              <X className="size-6" strokeWidth={1.25} />
            </Dialog.Close>
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={() => step(-1)}
              className="absolute bottom-4 left-4 grid size-12 place-items-center border border-gold/40 text-gold sm:top-1/2 sm:bottom-auto"
            >
              <ChevronLeft className="size-6" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              aria-label="Next photograph"
              onClick={() => step(1)}
              className="absolute right-4 bottom-4 grid size-12 place-items-center border border-gold/40 text-gold sm:top-1/2 sm:bottom-auto"
            >
              <ChevronRight className="size-6" strokeWidth={1.25} />
            </button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </Section>
  );
}
