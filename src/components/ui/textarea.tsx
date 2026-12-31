import * as React from "react";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { textareaVariants } from "@/components/ui/field";

export interface TextareaProps
  extends React.ComponentProps<"textarea">,
    VariantProps<typeof textareaVariants> {}

function Textarea({ className, size, full, ...props }: TextareaProps) {
  return (
    <textarea data-slot="textarea" className={cn(textareaVariants({ size, full }), className)} {...props}/>
  );
}

export { Textarea, textareaVariants };
