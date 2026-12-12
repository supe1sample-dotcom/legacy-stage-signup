import { showLogoFallback } from "./primitives";
import * as Dialog from "@radix-ui/react-dialog";
function MenuIcon() {
  return (
    <span aria-hidden="true" className="menu-icon">
      <i />
      <i />
      <i />
    </span>
  );
}
import { motion, useScroll } from "motion/react";
import { useState } from "react";

import { eventConfig, NAV_SECTIONS } from "@/config/event";
import { cn } from "@/lib/utils";
import { useActiveSection, usePastHero } from "./hooks";
import { usePass } from "./Pass";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-60 h-px origin-left bg-gold"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

export function Nav() {
  const scrolled = usePastHero();
  const active = useActiveSection();
  const { openPass } = usePass();
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (id: string) => {
    setMenuOpen(false);
    // Wait for the menu to release the page scroll before moving.
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
    }, 60);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled ? "border-gold/30 bg-background/80 backdrop-blur-md" : "border-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center px-5 sm:px-10 md:grid-cols-[1fr_auto_1fr]"
      >
        <a href="#home" aria-label="LEGACY, back to top" className="flex items-center gap-3">
          <img
            src={eventConfig.logo}
            onError={showLogoFallback}
            alt="LEGACY logo"
            width={40}
            height={40}
            className="size-10 rounded-full border border-gold/40 object-cover"
          />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV_SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active === section.id ? "true" : undefined}
                className={cn(
                  "relative py-2 text-[0.7rem] tracking-[0.26em] uppercase transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300",
                  active === section.id
                    ? "text-gold after:scale-x-100"
                    : "text-ivory/80 after:scale-x-0 hover:after:scale-x-100 hover:text-ivory",
                )}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={openPass}
            className="btn-legacy hidden min-h-11 px-5 py-2 md:inline-flex"
          >
            Get Your Pass
          </button>
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger
              aria-label="Open menu"
              className="grid size-11 place-items-center text-gold md:hidden"
            >
              <MenuIcon />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="legacy-overlay fixed inset-0 z-50 flex flex-col overflow-y-auto bg-linear-to-b from-burgundy to-background px-6 pt-[env(safe-area-inset-top)] pb-[calc(2rem+env(safe-area-inset-bottom))] outline-hidden md:hidden"
              >
                <div aria-hidden="true" className="damask" />
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="relative flex h-16 items-center justify-between">
                  <img
                    src={eventConfig.logo}
                    onError={showLogoFallback}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full border border-gold/40 object-cover"
                  />
                  <Dialog.Close
                    aria-label="Close menu"
                    className="grid size-11 place-items-center text-gold"
                  >
                    <MenuIcon />
                  </Dialog.Close>
                </div>
                <ul className="relative mt-10 flex flex-1 flex-col gap-5">
                  {NAV_SECTIONS.map((section, index) => (
                    <li
                      key={section.id}
                      className="legacy-menu-link"
                      style={{ animationDelay: `${55 + index * 45}ms` }}
                    >
                      <a
                        href={`#${section.id}`}
                        onClick={(event) => {
                          event.preventDefault();
                          goTo(section.id);
                        }}
                        className={cn(
                          "block py-1 font-display text-5xl",
                          active === section.id ? "text-gold" : "text-ivory",
                        )}
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn-legacy relative mt-10 w-full"
                  onClick={() => {
                    setMenuOpen(false);
                    openPass();
                  }}
                >
                  Get Your Pass
                </button>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}

export function FloatingPass() {
  const past = usePastHero();
  const { openPass } = usePass();
  return (
    <button
      type="button"
      onClick={openPass}
      tabIndex={past ? 0 : -1}
      aria-hidden={!past}
      className={cn(
        "btn-legacy floating-pass fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 min-h-11 bg-background/90 px-4 py-2 text-[0.65rem] backdrop-blur-sm transition-opacity duration-300 md:hidden",
        past ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      Get Your Pass
    </button>
  );
}
