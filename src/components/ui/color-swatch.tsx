"use client";

import { cn } from "@/lib/utils";

export interface ColorSwatchProps {
  colors: string[];
  value: string;
  onChange: (color: string) => void;
  className?: string;
  swatchClassName?: string;
}

export function ColorSwatch({
  colors,
  value,
  onChange,
  className,
  swatchClassName,
}: ColorSwatchProps) {
  return (
    <div role="radiogroup" aria-label="Color" className={cn("flex items-center gap-2", className)}>
      {colors.map((color, index) => {
        const selected = value === color;
        return (
          <button key={color} type="button" role="radio" aria-checked={selected} aria-label={`Color option ${index + 1}`} onClick={() => onChange(color)}
            style={{
              backgroundColor: color,
              ...(selected ? { "--tw-ring-color": color } : {}),
            }}
            className={cn(
              "size-4 rounded-full border border-black/10 cursor-pointer transition-all",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary/40",
              selected && "ring-2 ring-offset-2",
              swatchClassName
            )}
          />
        );
      })}
    </div>
  );
}
