export function followPointer() {
  const hero = document.querySelector<HTMLElement>(".hero-photo");
  let frame = 0,
    previous: HTMLElement | null = null;
  function reset() {
    previous?.style.removeProperty("--lift");
    previous?.style.removeProperty("--tilt");
    previous = null;
  }
  function hide() {
    cancelAnimationFrame(frame);
    reset();
  }
  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") {
      hide();
      return;
    }
    const { clientX: x, clientY: y, target } = event;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (!(target instanceof Element)) return;
      const card = target.closest<HTMLElement>("#events article");
      const item =
        target.closest<HTMLElement>("#home .btn-legacy-solid,#events article .btn-legacy-solid") ??
        card;
      if (item !== previous) reset();
      if (item) {
        const rect = item.getBoundingClientRect();
        const dx = (x - rect.left) / rect.width - 0.5;
        const dy = (y - rect.top) / rect.height - 0.5;
        item.style.setProperty("--spot", (dx + 0.5) * 100 + "% " + (dy + 0.5) * 100 + "%");
        if (item === card)
          item.style.setProperty(
            "--tilt",
            "perspective(1100px) rotateX(" + -dy * 4 + "deg) rotateY(" + dx * 4 + "deg)",
          );
        else item.style.setProperty("--lift", dx * 8 + "px " + dy * 6 + "px");
        previous = item;
      }
      if (hero && target.closest("#home"))
        hero.style.translate =
          (x / window.innerWidth - 0.5) * 12 + "px " + (y / window.innerHeight - 0.5) * 10 + "px";
    });
  }
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerleave", hide);
  window.addEventListener("scroll", hide, { passive: true });
  return () => {
    hide();
    hero?.style.removeProperty("translate");
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", hide);
    window.removeEventListener("scroll", hide);
  };
}
