import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export interface CustomScrollbarProps extends ComponentPropsWithoutRef<"div"> {}

export const CustomScrollbar = forwardRef<HTMLDivElement, CustomScrollbarProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "[scrollbar-width:thin] [scrollbar-color:rgba(0,0,0,0.3)_transparent] dark:[scrollbar-color:rgba(255,255,255,0.25)_transparent]",
          "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:bg-transparent",
          "[&::-webkit-scrollbar-thumb]:bg-black/30 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-clip-padding",
          "hover:[&::-webkit-scrollbar-thumb]:bg-black/50",
          "dark:[&::-webkit-scrollbar-thumb]:bg-white/25 dark:hover:[&::-webkit-scrollbar-thumb]:bg-white/45",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CustomScrollbar.displayName = "CustomScrollbar";

export default CustomScrollbar;
