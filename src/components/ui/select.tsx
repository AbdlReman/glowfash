import * as React from "react";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { ChevronDown } from "@/components/icons";
import { fieldVariants, selectIconVariants, selectVariants } from "@/components/ui/field";

export interface SelectProps
  extends Omit<React.ComponentProps<"select">, "size">,
  VariantProps<typeof fieldVariants> { }

function Select({ className, size, full, children, ...props }: SelectProps) {
  return (
    <div className={cn("relative", full && "w-full")}>
      <select data-slot="select" className={cn( fieldVariants({ size, full }), selectVariants({ size }), "cursor-pointer appearance-none", className )} {...props}>
        {children}
      </select>
      <ChevronDown className={selectIconVariants({ size })} aria-hidden="true" />
    </div>
  );
}

export { Select };
