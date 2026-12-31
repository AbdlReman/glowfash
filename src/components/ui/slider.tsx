"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import { cn } from "@/lib/utils";

export type RangeValue = readonly [number, number];

function formatCurrency(value: number) {
  return `${value.toFixed(2)}$`;
}

export interface RangeSliderProps
  extends Omit<SliderPrimitive.Root.Props<RangeValue>, "children"> {
  formatValue?: (value: number) => string;
  showRangeLabel?: boolean;
}

function RangeSlider({
  className,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  formatValue = formatCurrency,
  showRangeLabel = true,
  ...props
}: RangeSliderProps) {
  const displayValue = value ?? defaultValue ?? ([min, max] as RangeValue);

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn("flex w-full flex-col gap-3.5", className)}
      min={min}
      max={max}
      step={step}
      value={value}
      defaultValue={defaultValue}
      minStepsBetweenValues={1}
      thumbCollisionBehavior="none"
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control
        data-slot="slider-control"
        className="relative flex h-2.5 w-full cursor-pointer touch-none items-center select-none"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative h-1 w-full grow rounded-full bg-primary-light/20 select-none"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-indicator"
            className="rounded-full bg-primary select-none"
          />
          <SliderPrimitive.Thumb
            index={0}
            data-slot="slider-thumb"
            getAriaLabel={() => "Minimum price"}
            className="relative z-10 size-2.5 cursor-pointer rounded-full border border-white bg-primary outline-none select-none after:absolute after:-inset-2 focus-visible:ring-2 focus-visible:ring-primary/40"
          />
          <SliderPrimitive.Thumb
            index={1}
            data-slot="slider-thumb"
            getAriaLabel={() => "Maximum price"}
            className="relative z-10 size-2.5 cursor-pointer rounded-full border border-white bg-primary outline-none select-none after:absolute after:-inset-2 focus-visible:ring-2 focus-visible:ring-primary/40"
          />
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
      {showRangeLabel && (
        <p className="text-base text-darker">
          Range :{" "}
          <span className="font-semibold text-body">
            {formatValue(displayValue[0])}
          </span>
          {" - "}
          <span className="font-semibold text-body">
            {formatValue(displayValue[1])}
          </span>
        </p>
      )}
    </SliderPrimitive.Root>
  );
}

export { RangeSlider, formatCurrency };
