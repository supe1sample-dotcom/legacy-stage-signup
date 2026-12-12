import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The one modal for the whole site: a centred panel on desktop; on phones a
 * bottom sheet ("sheet") or a full-screen panel ("full").
 * Radix supplies focus trapping, Escape, scroll locking and focus restore.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  size = "sheet",
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  size?: "sheet" | "full" | "pass";
  children: ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            "legacy-overlay fixed inset-0 z-50 flex justify-center bg-background/80 backdrop-blur-sm sm:items-center sm:p-6",
            size === "pass"
              ? "pass-overlay items-center overflow-clip"
              : size === "sheet"
                ? "items-end overflow-y-auto"
                : "items-start overflow-y-auto",
          )}
        >
          <Dialog.Content
            aria-describedby={undefined}
            className={cn(
              "legacy-panel relative w-full border-gold/40 bg-linear-to-b from-burgundy to-surface text-ivory shadow-(--shadow-cinematic) outline-hidden sm:border",
              size === "pass"
                ? "pass-panel max-w-lg border"
                : size === "sheet"
                  ? "max-h-[90dvh] overflow-y-auto border-t pb-[env(safe-area-inset-bottom)] sm:max-w-lg"
                  : "min-h-dvh pb-[env(safe-area-inset-bottom)] sm:min-h-0 sm:max-w-2xl",
            )}
          >
            <div aria-hidden="true" className="damask" />
            <Dialog.Title className="sr-only">{title}</Dialog.Title>
            <Dialog.Close
              aria-label="Close"
              className="absolute top-3 right-3 z-10 grid size-11 place-items-center text-gold transition-colors duration-200 hover:text-ivory"
            >
              <X className="size-5" strokeWidth={1.5} />
            </Dialog.Close>
            <div
              className={
                size === "pass" ? "relative pass-body" : "relative px-6 py-10 sm:px-10 sm:py-12"
              }
            >
              {children}
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
