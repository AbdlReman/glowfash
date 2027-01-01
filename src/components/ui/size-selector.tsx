"use client";

import { cn } from "@/lib/utils";

export interface SizeSelectorProps {
  sizes: string[];
  value: string;
  onChange: (size: string) => void;
  /** Size values that cannot be selected (shown struck through). */
  unavailable?: Iterable<string>;
  className?: string;
  optionClassName?: string;
  label?: string;
}

export function SizeSelector({
  sizes,
  value,
  onChange,
  unavailable,
  className,
  optionClassName,
  label = "Size",
}: SizeSelectorProps) {
  const unavailableSet = new Set(unavailable);

  return (
    <div role="radiogroup" aria-label={label} className={cn("flex flex-wrap items-center gap-2", className)}>
      {sizes.map((size) => {
        const isUnavailable = unavailableSet.has(size);
        const selected = value === size;

        return (
          <button key={size} type="button" role="radio" aria-checked={selected} aria-disabled={isUnavailable} disabled={isUnavailable} onClick={() => onChange(size)}
            className={cn(
              "min-h-8 min-w-8 px-2 border text-xs font-semibold flex items-center justify-center transition-all",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              isUnavailable &&
                "text-dark/30 border-darker/10 line-through cursor-not-allowed",
              !isUnavailable &&
                selected &&
                "border-darker text-darker cursor-pointer",
              !isUnavailable &&
                !selected &&
                "border-darker/20 text-darker hover:border-darker cursor-pointer",
              optionClassName
            )}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
