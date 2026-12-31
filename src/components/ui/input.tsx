import * as React from "react";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { fieldVariants } from "@/components/ui/field";

export interface InputProps
  extends Omit<React.ComponentProps<"input">, "size">,
    VariantProps<typeof fieldVariants> {}

function Input({ className, type, size, full, ref, ...props }: InputProps & { ref?: React.Ref<HTMLInputElement> }) {
  return (
    <input ref={ref} type={type} data-slot="input" className={cn(fieldVariants({ size, full }), className)} {...props}/>
  );
}

export { Input, fieldVariants as inputVariants };
