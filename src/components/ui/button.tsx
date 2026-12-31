import type { ReactNode } from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

export const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap border-1 border-transparent bg-clip-padding font-serif transition-all outline-none cursor-pointer focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 tracking-[0.12em] uppercase",
  {
    variants: {
      variant: {
        default: "border-primary bg-primary text-darker hover:bg-primary-dark hover:border-primary-dark fill-white",
        darker: "border-darker bg-darker text-white hover:bg-dark hover:text-white fill-white",
        light: "border-white bg-white text-darker hover:bg-primary hover:border-primary hover:text-white fill-darker hover:fill-white",
        outline: "border-white text-white hover:bg-white/10 fill-white",
        "outline-dark": "border-dark text-dark hover:bg-darker hover:text-white hover:fill-white fill-dark",
        "outline-primary": "border-primary text-primary hover:bg-primary hover:text-white hover:fill-white fill-primary",
        link: "bg-transparent! border-transparent! px-0! h-auto! min-h-0! shadow-none! hover:bg-transparent! hover:border-transparent! rounded-none! normal-case tracking-normal underline underline-offset-4 font-normal transition-colors text-darker hover:text-primary fill-darker hover:fill-primary decoration-darker hover:decoration-primary",
      },
      size: {
        default: "h-10 lg:h-12 gap-4 px-4 lg:px-5 text-sm font-medium [&>svg]:size-4",
        xs: "h-6 lg:h-7 gap-4 px-3 lg:px-4 text-xs font-medium [&>svg]:size-3",
        sm: "h-8 lg:h-9 gap-4 px-4 lg:px-5 text-sm font-medium [&>svg]:size-4",
        md: "h-9 lg:h-10 gap-4 px-4 lg:px-5 text-sm font-medium [&>svg]:size-4",
        lg: "h-10.5 lg:h-14 gap-4 px-5 lg:px-6 text-base lg:text-lg font-medium [&>svg]:size-5",
        xl: "h-11 lg:h-15 gap-4 px-5 lg:px-6 text-base lg:text-lg font-medium [&>svg]:size-6",
        '2xl': "h-12 lg:h-16 gap-4 px-5 lg:px-6 text-base lg:text-lg font-medium [&>svg]:size-6",
      },
      link: {
        true: "bg-transparent! border-transparent! px-0! h-auto! min-h-0! shadow-none! hover:bg-transparent! hover:border-transparent! rounded-none! normal-case tracking-normal underline underline-offset-4 font-normal transition-colors",
        false: "",
      },
      full: {
        true: "w-full",
      },
      block: {
        true: "w-full",
      },
      pill: {
        true: "rounded-full",
      },
      onlyIcon: {
        true: "px-0!",
      },
      iconPosition: {
        left: "",
        right: "",
      },
      active: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      // Link + Color Variants
      {
        link: true,
        variant: "default",
        className: "text-darker hover:text-primary fill-darker hover:fill-primary decoration-darker hover:decoration-primary",
      },
      {
        link: true,
        variant: "darker",
        className: "text-darker hover:text-primary fill-darker hover:fill-primary decoration-darker hover:decoration-primary",
      },
      {
        link: true,
        variant: "light",
        className: "text-body hover:text-primary fill-body hover:fill-primary decoration-body hover:decoration-primary",
      },
      {
        link: true,
        size: "xs",
        className: "text-xs gap-2 [&>svg]:size-3",
      },
      {
        link: true,
        size: "sm",
        className: "text-xs lg:text-sm gap-2.5 [&>svg]:size-3.5",
      },
      {
        link: true,
        size: "md",
        className: "text-xs lg:text-sm gap-2.5 [&>svg]:size-4",
      },
      {
        link: true,
        size: "default",
        className: "text-xs lg:text-sm gap-3 [&>svg]:size-4",
      },
      {
        link: true,
        size: "lg",
        className: "text-sm lg:text-base gap-3 [&>svg]:size-4.5",
      },
      {
        link: true,
        size: "xl",
        className: "text-base lg:text-lg gap-3.5 [&>svg]:size-5",
      },
      {
        link: true,
        size: "2xl",
        className: "text-lg lg:text-xl gap-4 [&>svg]:size-6",
      },

      // Link + Active Variants
      {
        link: true,
        active: true,
        variant: "default",
        className: "text-darker fill-darker",
      },
      {
        link: true,
        active: true,
        variant: "darker",
        className: "text-primary fill-primary",
      },
      {
        link: true,
        active: true,
        variant: "light",
        className: "text-primary fill-primary",
      },
      {
        link: true,
        active: true,
        variant: "outline",
        className: "text-primary fill-primary",
      },
      {
        link: true,
        active: true,
        variant: "outline-dark",
        className: "text-primary fill-primary",
      },
      {
        link: true,
        active: true,
        variant: "outline-primary",
        className: "text-darker fill-darker",
      },
      {
        link: true,
        active: true,
        variant: "link",
        className: "text-darker fill-darker",
      },

      {
        link: false,
        variant: "default",
        active: true,
        className: "bg-primary-dark border-primary-dark",
      },
      {
        link: false,
        variant: "darker",
        active: true,
        className: "bg-dark text-white",
      },
      {
        link: false,
        variant: "light",
        active: true,
        className: "bg-primary border-primary fill-white",
      },
      {
        link: false,
        variant: "outline",
        active: true,
        className: "bg-white/10",
      },
      {
        link: false,
        variant: "outline-dark",
        active: true,
        className: "bg-dark/10",
      },
      {
        link: false,
        variant: "outline-primary",
        active: true,
        className: "bg-primary text-white fill-white",
      },

      {
        onlyIcon: true,
        size: "default",
        className: "size-10 lg:size-12 [&>svg]:size-4",
      },
      {
        onlyIcon: true,
        size: "md",
        className: "size-9 lg:size-10 [&>svg]:size-5",
      },
      {
        onlyIcon: true,
        size: "sm",
        className: "size-8 lg:size-9 [&>svg]:size-4",
      },
      {
        onlyIcon: true,
        size: "xs",
        className: "size-6 lg:size-7 [&>svg]:size-3",
      },
      {
        onlyIcon: true,
        size: "lg",
        className: "size-12 lg:size-14 [&>svg]:size-5",
      },
      {
        onlyIcon: true,
        size: "xl",
        className: "size-13 lg:size-15 [&>svg]:size-6",
      },
      {
        onlyIcon: true,
        size: "2xl",
        className: "size-14 lg:size-16 [&>svg]:size-6",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      link: false,
      iconPosition: "right",
      active: false,
    },
  }
)

export const buttonIconVariant = cva(
  "inline-flex shrink-0 grow-0 rounded-full items-center justify-center border border-transparent transition-all",
  {
    variants: {
      size: {
        default: "[&>svg]:size-4",
        xs: "[&>svg]:size-3",
        sm: "[&>svg]:size-3.5",
        md: "[&>svg]:size-3.5",
        lg: "[&>svg]:size-4",
        xl: "[&>svg]:size-5",
        '2xl': "[&>svg]:size-6",
      },
      iconPosition: {
        left: "me-auto",
        right: "ms-auto",
      },
    },
    defaultVariants: {
      size: "default",
      iconPosition: "right",
    },
  }
)

export interface ButtonProps
  extends ButtonPrimitive.Props,
  VariantProps<typeof buttonVariants> {
  icon?: ReactNode
  iconPosition?: "left" | "right"
  onlyIcon?: boolean
  link?: boolean
  iconClassName?: string
}

export function Button({
  className,
  iconClassName,
  variant,
  size,
  full,
  block,
  pill,
  link,
  onlyIcon = false,
  active = false,
  icon,
  iconPosition = "right",
  children,
  ...props
}: ButtonProps) {
  const isLink = link || variant === "link";
  const effectiveVariant = variant === "link" ? "link" : variant;

  return (
    <ButtonPrimitive
      data-slot="button"
      data-active={active || undefined}
      className={cn(
        buttonVariants({
          variant: effectiveVariant,
          size,
          full,
          block,
          pill,
          link: isLink,
          onlyIcon,
          iconPosition,
          active,
          className,
        })
      )}
      {...props}
    >
      {!onlyIcon &&
        icon &&
        iconPosition === "left" && (
          <div
            className={cn(
              buttonIconVariant({
                size,
                iconPosition,
              }),
              iconClassName
            )}
          >
            {icon}
          </div>
        )}
      {!onlyIcon && children}
      {!onlyIcon &&
        icon &&
        iconPosition === "right" && (
          <div
            className={cn(
              buttonIconVariant({
                size,
                iconPosition,
              }),
              iconClassName
            )}
          >
            {icon}
          </div>
        )}
      {onlyIcon && icon && icon}
    </ButtonPrimitive>
  );
}