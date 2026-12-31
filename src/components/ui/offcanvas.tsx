"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Overlay } from "@/components/ui/overlay";
import { Cross } from "@/components/icons";

const panelVariants = cva(
  "fixed top-0 z-[71] flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-xl transition-transform duration-300 ease-in-out",
  {
    variants: {
      side: {
        start: "start-0",
        end: "end-0",
      },
      open: {
        true: "translate-x-0",
        false: "pointer-events-none",
      },
    },
    compoundVariants: [
      { side: "start", open: false, className: "-translate-x-full" },
      { side: "end", open: false, className: "translate-x-full" },
    ],
    defaultVariants: {
      side: "start",
      open: false,
    },
  }
);

export type OffcanvasProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  side?: VariantProps<typeof panelVariants>["side"];
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
  overlayClassName?: string;
  id?: string;
};

export function Offcanvas({
  open,
  onClose,
  title,
  side = "start",
  children,
  footer,
  className,
  overlayClassName,
  id,
}: OffcanvasProps) {
  const titleId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <>
      <Overlay open={open} onClose={onClose} className={cn("z-[70]", overlayClassName)} />
      <div id={id} role="dialog" aria-modal="true" aria-labelledby={title ? titleId : undefined} aria-hidden={!open} inert={!open} className={cn(panelVariants({ side, open }), className)}>
        {title ? (
          <div className="flex items-center justify-between gap-4 border-b border-darker/10 px-5 py-4">
            <h2 id={titleId} className="font-serif text-xl font-bold text-darker uppercase">
              {title}
            </h2>
            <button type="button" onClick={onClose} aria-label="Close" className="inline-flex size-9 shrink-0 items-center justify-center border border-darker/15 text-darker transition-colors hover:border-primary hover:bg-primary cursor-pointer">
              <Cross className="size-4 fill-current" />
            </button>
          </div>
        ) : null}
        <div className="flex-1 overflow-y-auto px-5 py-6">{children}</div>
        {footer ? (
          <div className="border-t border-darker/10 px-5 py-4">{footer}</div>
        ) : null}
      </div>
    </>,
    document.body
  );
}
