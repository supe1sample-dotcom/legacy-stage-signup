import { useEffect, useState } from "react";

/** True once the visitor has scrolled past most of the first screen. */
export function usePastHero() {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const update = () => setPast(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return past;
}

/** The id of the section crossing the middle of the screen. */
export function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    let timer = 0;
    function settle() {
      document.documentElement.classList.remove("is-scrolling");
    }
    function scrolling() {
      document.documentElement.classList.add("is-scrolling");
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 160);
    }
    window.addEventListener("scroll", scrolling, { passive: true });
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scrolling);
      window.clearTimeout(timer);
      settle();
    };
  }, []);
  return active;
}
