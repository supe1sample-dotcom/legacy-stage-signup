export type EventPhase = "before" | "live" | "ended";

export function getEventPhase(nowMs: number, startMs: number, concluded: boolean): EventPhase {
  if (concluded) return "ended";
  return nowMs >= startMs ? "live" : "before";
}

/** Time left until the start. Never negative. */
export function getCountdownParts(nowMs: number, startMs: number) {
  const totalSeconds = Math.max(0, Math.floor((startMs - nowMs) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}
