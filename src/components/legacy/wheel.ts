function locked() {
  return (
    document.body.hasAttribute("data-scroll-locked") ||
    document.querySelector('[role="dialog"][data-state="open"]') !== null
  );
}

/** Ease discrete wheel steps. Fine pixel deltas already carry their own momentum. */
export function smoothWheel() {
  let frame = 0;
  let target = 0;
  let lastY = 0;
  let startTime = 0;
  let startY = 0;
  let fineUntil = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function update(now: number) {
    frame = 0;
    // Yield immediately to anchor jumps, scrollbar drags and focus changes.
    if (Math.abs(window.scrollY - lastY) > 1 || locked()) return;
    const remaining = (target - startY) * Math.exp(-Math.max(0, now - startTime) / 58);
    const next = Math.abs(remaining) < 1.5 ? target : target - remaining;
    window.scrollTo({ top: next, behavior: "instant" });
    lastY = window.scrollY;
    if (next !== target && lastY !== target) frame = requestAnimationFrame(update);
  }

  function wheel(event: WheelEvent) {
    const now = performance.now();
    const mode = event.deltaMode;
    const delta = event.deltaY;
    if (mode === WheelEvent.DOM_DELTA_PIXEL && (Math.abs(delta) < 64 || !Number.isInteger(delta))) {
      fineUntil = now + 180;
    }
    if (
      !event.cancelable ||
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      event.deltaX ||
      !delta ||
      now < fineUntil ||
      mode === WheelEvent.DOM_DELTA_PAGE ||
      locked() ||
      (event.target instanceof Element &&
        event.target.closest("textarea,select,input,[contenteditable],[role=dialog]"))
    ) {
      stop();
      return;
    }
    const y = window.scrollY;
    const distance = mode === WheelEvent.DOM_DELTA_LINE ? delta * 32 : delta;
    const limit = document.documentElement.scrollHeight - window.innerHeight;
    // Reverse immediately, without first spending the previous step's momentum.
    const continuing = frame && Math.abs(y - lastY) <= 1 && (target - y) * distance > 0;
    target = Math.max(0, Math.min(limit, (continuing ? target : y) + distance));
    if (Math.abs(target - y) <= 1) {
      stop();
      return;
    }
    event.preventDefault();
    startY = y;
    startTime = now - 12;
    if (!frame) {
      lastY = y;
      frame = requestAnimationFrame(update);
    }
  }

  window.addEventListener("wheel", wheel, { passive: false });
  window.addEventListener("pointerdown", stop, true);
  window.addEventListener("keydown", stop, true);
  window.addEventListener("blur", stop);
  return () => {
    stop();
    window.removeEventListener("wheel", wheel);
    window.removeEventListener("pointerdown", stop, true);
    window.removeEventListener("keydown", stop, true);
    window.removeEventListener("blur", stop);
  };
}
