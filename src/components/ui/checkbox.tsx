"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Check } from "@/components/icons";

const checkboxControlVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-sm border border-lighter bg-white transition-colors data-checked:border-primary data-checked:bg-primary data-unchecked:hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      size: {
        default: "size-5",
        sm: "size-3.5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

const checkboxLabelVariants = cva(
  "text-darker transition-colors group-hover/checkbox:text-darker",
  {
    variants: {
      size: {
        default: "text-base",
        sm: "text-xs font-medium text-dark/70",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

const checkboxCheckVariants = cva("fill-white", {
  variants: {
    size: {
      default: "size-3",
      sm: "size-2.5",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

const checkboxGroupVariants = cva("flex min-w-0 items-center", {
  variants: {
    size: {
      default: "gap-3",
      sm: "gap-2",
    },
    indicatorPosition: {
      left: "flex-row",
      right: "flex-row-reverse w-full",
    },
  },
  defaultVariants: {
    size: "default",
    indicatorPosition: "left",
  },
});

export interface CheckboxProps
  extends CheckboxPrimitive.Root.Props,
  VariantProps<typeof checkboxControlVariants>,
  VariantProps<typeof checkboxGroupVariants> {
  count?: number | string;
  indicatorPosition?: "left" | "right";
  reverse?: boolean;
}

function Checkbox({
  className,
  count,
  children,
  disabled,
  size = "default",
  indicatorPosition = "left",
  reverse = false,
  ...props
}: CheckboxProps) {
  const effectivePosition = reverse ? "right" : indicatorPosition;

  const control = (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      disabled={disabled}
      className={cn(
        checkboxControlVariants({ size }),
        !children && count === undefined && className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-white"
      >
        <Check className={checkboxCheckVariants({ size })} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );

  if (!children && count === undefined) {
    return control;
  }

  return (
    <label className={cn("group/checkbox flex w-full cursor-pointer items-center justify-between gap-3", disabled && "pointer-events-none opacity-50", className)}>
      <span className={checkboxGroupVariants({ size, indicatorPosition: effectivePosition })}>
        {control}
        {children != null && (
          <span className={checkboxLabelVariants({ size })}>{children}</span>
        )}
      </span>
      {count !== undefined && (
        <span className="shrink-0 text-sm tabular-nums text-darker">
          {count}
        </span>
      )}
    </label>
  );
}

export {
  Checkbox,
  checkboxControlVariants,
  checkboxLabelVariants,
  checkboxCheckVariants,
  checkboxGroupVariants,
};
