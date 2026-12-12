import { smoothWheel } from "./components/legacy/wheel";
import { useEffect } from "react";
import { MotionConfig } from "motion/react";

import { Announcements, Closing, Community, Faq, Footer } from "@/components/legacy/Closing";
import { Countdown } from "@/components/legacy/Countdown";
import { Events } from "@/components/legacy/Events";
import { Experience } from "@/components/legacy/Experience";
import { Gallery } from "@/components/legacy/Gallery";
import { Hero, Intro } from "@/components/legacy/Hero";
import { FloatingPass, Nav, ScrollProgress } from "@/components/legacy/Nav";
import { PassProvider } from "@/components/legacy/Pass";
import { Schedule } from "@/components/legacy/Schedule";
import { Story } from "@/components/legacy/Story";
import { Venue } from "@/components/legacy/Venue";

export default function App() {
  useEffect(() => {
    const query = window.matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let dispose: (() => void) | undefined;
    let stopWheel: (() => void) | undefined;
    let mounted = true;
    function refresh() {
      dispose?.();
      dispose = undefined;
      stopWheel?.();
      stopWheel = query.matches ? smoothWheel() : undefined;
      if (query.matches)
        import("./components/legacy/pointer")
          .then(({ followPointer }) => {
            if (mounted && query.matches && !dispose) dispose = followPointer();
          })
          .catch(() => {
            /* Native pointer stays available. */
          });
    }
    refresh();
    query.addEventListener("change", refresh);
    return () => {
      mounted = false;
      stopWheel?.();
      query.removeEventListener("change", refresh);
      dispose?.();
    };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <PassProvider>
        <Intro />
        <ScrollProgress />
        <Nav />
        <main>
          <Hero />
          <Countdown />
          <Story />
          <Experience />
          <Events />
          <Schedule />
          <Venue />
          <Gallery />
          <Announcements />
          <Community />
          <Faq />
          <Closing />
        </main>
        <Footer />
        <FloatingPass />
      </PassProvider>
    </MotionConfig>
  );
}
