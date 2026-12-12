import { createFileRoute } from "@tanstack/react-router";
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

const TITLE = "LEGACY 2026 | The Final Chapter";
const DESCRIPTION =
  "Celebrate the final chapter of MGM School's batch 2026–27 at LEGACY 2026. Join us on 21 December at Empyrean for a farewell worth remembering.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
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
