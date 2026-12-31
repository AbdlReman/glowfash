"use client";

import { cn } from "@/lib/utils";
import { Minus, Plus } from "@/components/icons";

export interface QuantityInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
  /** Accessible name for the control group. */
  "aria-label"?: string;
}

export function QuantityInput({
  value,
  onChange,
  min = 1,
  max,
  className,
  "aria-label": ariaLabel = "Quantity",
}: QuantityInputProps) {
  const atMin = value <= min;
  const atMax = max !== undefined && value >= max;

  const decrease = () => {
    if (atMin) return;
    onChange(Math.max(min, value - 1));
  };

  const increase = () => {
    if (atMax) return;
    onChange(max !== undefined ? Math.min(max, value + 1) : value + 1);
  };

  return (
    <div role="group" aria-label={ariaLabel} className={cn( "inline-flex items-center border border-darker/20 text-xs font-semibold", className )}>
      <button type="button" onClick={decrease} disabled={atMin} aria-label="Decrease quantity" className={cn( "px-2 py-2 text-darker transition-colors cursor-pointer inline-flex items-center justify-center", "hover:bg-darker/5 disabled:opacity-40 disabled:pointer-events-none", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40" )}>
        <Minus className="size-3 fill-current" />
      </button>
      <span aria-live="polite" className="px-3 py-1.5 text-darker tabular-nums min-w-8 text-center border-x border-darker/20">
        {value}
      </span>
      <button type="button" onClick={increase} disabled={atMax} aria-label="Increase quantity" className={cn( "px-2 py-2 text-darker transition-colors cursor-pointer inline-flex items-center justify-center", "hover:bg-darker/5 disabled:opacity-40 disabled:pointer-events-none", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40" )}>
        <Plus className="size-3 fill-current" />
      </button>
    </div>
  );
}
