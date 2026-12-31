"use client";

import { useState } from "react";

import { Eye, EyeOff } from "@/components/icons";
import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface PasswordInputProps extends Omit<InputProps, "type"> {}

export function PasswordInput({
  className,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative w-full">
      <Input type={visible ? "text" : "password"} className={cn("pr-11", className)} {...props}/>
      <button type="button" onClick={() => setVisible((current) => !current)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-dark/40 transition-colors hover:text-darker cursor-pointer"
      >
        {visible ? (
          <EyeOff className="size-4 fill-current" />
        ) : (
          <Eye className="size-4 fill-current" />
        )}
      </button>
    </div>
  );
}
