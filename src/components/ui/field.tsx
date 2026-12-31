import { cva, type VariantProps } from "class-variance-authority";

export const fieldVariants = cva(
  "bg-white border border-lighter text-darker outline-none shadow-none transition-colors placeholder:text-body focus:outline-none focus:ring-0 focus:border-primary disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        default: "h-10 lg:h-12 px-4 lg:px-5 text-sm",
        md: "h-9 lg:h-10 px-4 lg:px-5 text-sm",
        lg: "h-10.5 lg:h-14 px-5 lg:px-6 text-base lg:text-lg",
        xl: "h-11 lg:h-15 px-5 lg:px-6 text-base lg:text-lg",
        "2xl": "h-12 lg:h-16 px-5 lg:px-6 text-base lg:text-lg",
      },
      full: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      full: true,
    },
  }
);

export const selectVariants = cva(
  "",
  {
    variants: {
      size: {
        default: "pe-10 lg:pe-12",
        md: "pe-9 lg:pe-10",
        lg: "pe-10.5 lg:pe-14",
        xl: "pe-11 lg:pe-15",
        "2xl": "pe-12 lg:pe-16",
      }
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export const textareaVariants = cva(
  "bg-white border border-lighter text-darker outline-none shadow-none transition-colors placeholder:text-body focus:outline-none focus:ring-0 focus:border-primary disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 resize-y",
  {
    variants: {
      size: {
        default: "min-h-24 px-4 lg:px-5 py-3 text-sm",
        md: "min-h-20 px-4 lg:px-5 py-2.5 text-sm",
        lg: "min-h-28 px-5 lg:px-6 py-3.5 text-base lg:text-lg",
        xl: "min-h-32 px-5 lg:px-6 py-4 text-base lg:text-lg",
        "2xl": "min-h-36 px-5 lg:px-6 py-4 text-base lg:text-lg",
      },
      full: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      full: true,
    },
  }
);

export const selectIconVariants = cva(
  "pointer-events-none absolute top-1/2 -translate-y-1/2 fill-darker",
  {
    variants: {
      size: {
        default: "right-3 size-4",
        md: "right-3 size-3.5",
        lg: "right-4 size-4",
        xl: "right-4 size-5",
        "2xl": "right-4 size-6",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export type FieldVariantProps = VariantProps<typeof fieldVariants>;
