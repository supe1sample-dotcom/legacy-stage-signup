import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { eventConfig } from "@/config/event";
import { Modal } from "./Modal";
import { Arrow, Ornament } from "./primitives";

const PassContext = createContext<{ openPass: () => void }>({ openPass: () => {} });

export function usePass() {
  return useContext(PassContext);
}

export function PassProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openPass = useCallback(() => setOpen(true), []);
  const value = useMemo(() => ({ openPass }), [openPass]);

  return (
    <PassContext.Provider value={value}>
      {children}
      <PassPanel open={open} onOpenChange={setOpen} />
    </PassContext.Provider>
  );
}

function PassPanel({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [copyFailed, setCopyFailed] = useState(false);
  const { instagram, pass } = eventConfig;

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(instagram.handle);
      setCopyFailed(false);
      toast("Instagram username copied.", { duration: 2500 });
    } catch {
      setCopyFailed(true);
    }
  };

  return (
    <Modal size="pass" open={open} onOpenChange={onOpenChange} title="Your pass to LEGACY">
      <div className="pass-ticket border border-gold/40 px-5 py-8 text-center sm:px-8">
        <p className="label-caps">
          {eventConfig.school} • Batch {eventConfig.batch}
        </p>
        <p className="mt-5 font-cinzel text-4xl tracking-[0.18em] text-ivory sm:text-5xl">
          {eventConfig.name}
        </p>
        <p className="mt-2 font-cinzel text-xs tracking-[0.4em] text-gold uppercase">
          {eventConfig.subtitle}
        </p>
        <p className="mt-1 font-display text-2xl text-ivory">{eventConfig.edition}</p>
        <Ornament className="mx-auto mt-5" />
        <p className="mt-5 text-xs leading-7 tracking-[0.28em] text-ivory uppercase">
          {eventConfig.dayLabel}
          <br /> {eventConfig.timeLabel}
          <br /> {eventConfig.venue.name}
        </p>
      </div>

      <p className="mt-7 text-center font-display text-xl leading-snug text-ivory italic">
        “Your invitation to the final chapter. Connect with the organizers to secure your entry
        pass.”
      </p>

      {pass.price !== null || pass.inclusions.length > 0 || pass.availability !== null ? (
        <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
          {pass.price !== null ? (
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Pass</dt>
              <dd className="text-ivory">{pass.price}</dd>
            </div>
          ) : null}
          {pass.availability !== null ? (
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Availability</dt>
              <dd className="text-ivory">{pass.availability}</dd>
            </div>
          ) : null}
          {pass.inclusions.length > 0 ? (
            <div>
              <dt className="text-muted-foreground">Includes</dt>
              <dd className="mt-1 text-ivory">{pass.inclusions.join(" · ")}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}

      <div className="pass-actions mt-8 grid gap-3">
        <a
          href={instagram.messageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-legacy btn-legacy-solid"
        >
          Message Us on Instagram <Arrow />
        </a>
        <button type="button" className="btn-legacy" onClick={copyHandle}>
          Copy Instagram Username
        </button>
      </div>

      {copyFailed ? (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Copy this username: <span className="text-ivory select-all">{instagram.handle}</span>
        </p>
      ) : null}

      <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
        Passes are handed out personally. Your entry is confirmed only by the organizers.{" "}
        <a
          href={instagram.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold underline underline-offset-4"
        >
          Open our Instagram profile
        </a>{" "}
        if the message link does not work.
      </p>
    </Modal>
  );
}
